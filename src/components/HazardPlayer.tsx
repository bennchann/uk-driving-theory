import { useEffect, useRef, useState } from 'react';
import { clsx } from 'clsx';
import type { HazardScenario } from '../lib/types';
import { HAZARD_RENDERERS } from '../data/hazard';
import { maxScoreForWindows, scoreClip, type ClipScore } from '../lib/hazardScoring';
import { useProgress } from '../store/progress';
import { Icon } from '../components/Icon';

const CW = 640;
const CH = 360;

function makeId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID();
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

type Phase = 'ready' | 'playing' | 'done';

export function HazardPlayer({ scenario }: { scenario: HazardScenario }) {
  const recordHazard = useProgress((s) => s.recordHazard);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const clicksRef = useRef<number[]>([]);
  const startRef = useRef(0);
  const rafRef = useRef(0);
  const phaseRef = useRef<Phase>('ready');

  const [phase, setPhase] = useState<Phase>('ready');
  const [clickCount, setClickCount] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [result, setResult] = useState<ClipScore | null>(null);

  const setPhaseBoth = (p: Phase) => {
    phaseRef.current = p;
    setPhase(p);
  };

  const getElapsed = () => {
    if (scenario.kind === 'video' && videoRef.current) return videoRef.current.currentTime * 1000;
    return performance.now() - startRef.current;
  };

  const finish = () => {
    if (phaseRef.current === 'done') return;
    cancelAnimationFrame(rafRef.current);
    const r = scoreClip(scenario.windows, clicksRef.current);
    setResult(r);
    setPhaseBoth('done');
    recordHazard({
      id: makeId(),
      scenarioId: scenario.id,
      date: Date.now(),
      score: r.score,
      maxScore: maxScoreForWindows(scenario.windows),
    });
  };

  const loop = () => {
    const t = getElapsed();
    setElapsed(t);
    if (scenario.kind === 'canvas') {
      const ctx = canvasRef.current?.getContext('2d');
      const render = scenario.canvasId ? HAZARD_RENDERERS[scenario.canvasId] : undefined;
      if (ctx && render) {
        ctx.clearRect(0, 0, CW, CH);
        render(ctx, t, scenario.durationMs, CW, CH);
      }
    }
    if (t >= scenario.durationMs) {
      finish();
      return;
    }
    rafRef.current = requestAnimationFrame(loop);
  };

  const start = () => {
    clicksRef.current = [];
    setClickCount(0);
    setResult(null);
    setElapsed(0);
    setPhaseBoth('playing');
    startRef.current = performance.now();
    if (scenario.kind === 'video' && videoRef.current) {
      videoRef.current.currentTime = 0;
      void videoRef.current.play();
    }
    rafRef.current = requestAnimationFrame(loop);
  };

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  const handleClick = () => {
    if (phaseRef.current !== 'playing') return;
    clicksRef.current.push(getElapsed());
    setClickCount(clicksRef.current.length);
  };

  const maxScore = maxScoreForWindows(scenario.windows);

  return (
    <div>
      <div
        className="relative mx-auto aspect-video w-full max-w-2xl cursor-pointer overflow-hidden rounded-2xl bg-slate-900 shadow"
        onClick={phase === 'playing' ? handleClick : undefined}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (phase === 'playing' && (e.key === ' ' || e.key === 'Enter')) {
            e.preventDefault();
            handleClick();
          }
        }}
        aria-label="Hazard clip — click or press space when you spot a developing hazard"
      >
        {scenario.kind === 'canvas' ? (
          <canvas ref={canvasRef} width={CW} height={CH} className="h-full w-full" />
        ) : (
          <video ref={videoRef} src={scenario.src} className="h-full w-full" playsInline muted onEnded={finish} />
        )}

        {/* Click flags */}
        {phase === 'playing' && (
          <div className="pointer-events-none absolute bottom-2 left-2 flex gap-1">
            {Array.from({ length: Math.min(clickCount, 12) }).map((_, i) => (
              <Icon key={i} name="flag" className="h-4 w-4 text-red-500 drop-shadow" />
            ))}
          </div>
        )}

        {/* Ready / done overlays */}
        {phase !== 'playing' && (
          <div className="absolute inset-0 grid place-items-center bg-slate-900/70 p-4 text-center text-white">
            {phase === 'ready' ? (
              <div>
                <p className="mb-3 max-w-sm text-sm text-slate-200">{scenario.description}</p>
                <button type="button" className="btn-primary" onClick={start}>
                  <Icon name="play" /> Start clip
                </button>
              </div>
            ) : (
              <div>
                <p className="text-sm uppercase tracking-wide text-slate-300">Your score</p>
                <p className="text-4xl font-extrabold">
                  {result?.score ?? 0}
                  <span className="text-xl font-semibold text-slate-300"> / {maxScore}</span>
                </p>
                {result?.flaggedSpam && (
                  <p className="mt-1 text-sm font-semibold text-red-300">
                    Scored 0 — too many clicks (flagged for clicking in a pattern)
                  </p>
                )}
                <button type="button" className="btn-primary mt-3" onClick={start}>
                  <Icon name="refresh" /> Try again
                </button>
              </div>
            )}
          </div>
        )}

        {/* Progress bar */}
        {phase === 'playing' && (
          <div className="absolute inset-x-0 top-0 h-1.5 bg-white/20">
            <div className="h-full bg-brand-400" style={{ width: `${Math.min(100, (elapsed / scenario.durationMs) * 100)}%` }} />
          </div>
        )}
      </div>

      {/* Reveal the scoring window after finishing — a learning aid the real test doesn't give you */}
      {phase === 'done' && (
        <div className="mx-auto mt-4 max-w-2xl space-y-2">
          <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">Where the hazard developed</p>
          <div className="relative h-7 w-full overflow-hidden rounded-lg bg-slate-200 dark:bg-slate-800">
            {scenario.windows.map((w, i) => (
              <div
                key={i}
                className="absolute top-0 h-full bg-green-400/70"
                style={{
                  left: `${(w.startMs / scenario.durationMs) * 100}%`,
                  width: `${((w.endMs - w.startMs) / scenario.durationMs) * 100}%`,
                }}
                title={w.label}
              />
            ))}
            {clicksRef.current.map((t, i) => (
              <div
                key={`c-${i}`}
                className="absolute top-0 h-full w-0.5 bg-red-600"
                style={{ left: `${Math.min(100, (t / scenario.durationMs) * 100)}%` }}
              />
            ))}
          </div>
          <ul className="text-sm text-slate-600 dark:text-slate-300">
            {scenario.windows.map((w, i) => (
              <li key={i} className="flex items-center gap-2">
                <span className={clsx('h-2.5 w-2.5 rounded-full', (result?.perWindow[i] ?? 0) > 0 ? 'bg-green-500' : 'bg-slate-400')} />
                {w.label} — scored {result?.perWindow[i] ?? 0}/5
              </li>
            ))}
          </ul>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Click as soon as a hazard <em>starts to develop</em> to score the full 5 points. Clicking too often
            is flagged as cheating, just like the real test.
          </p>
        </div>
      )}
    </div>
  );
}
