import type { HazardScenario, HazardWindow } from '../../lib/types';
import { BUILTIN_SCENARIOS } from './scenarios';

export { BUILTIN_SCENARIOS };
export { HAZARD_RENDERERS } from './canvasRenderers';

interface UserClipManifestEntry {
  id: string;
  title: string;
  description?: string;
  src: string; // relative to /clips, e.g. "my-clip.mp4"
  durationMs: number;
  windows: HazardWindow[];
}

/**
 * Optional user-supplied video clips. Drop .mp4 files into public/clips/ and
 * list them in public/clips/clips.json to have them appear in the app. Real
 * DVSA clips are copyrighted, so only add footage you are legally allowed to use.
 */
export async function loadUserClips(): Promise<HazardScenario[]> {
  try {
    const res = await fetch(`${import.meta.env.BASE_URL}clips/clips.json`, { cache: 'no-cache' });
    if (!res.ok) return [];
    const data = (await res.json()) as UserClipManifestEntry[];
    if (!Array.isArray(data)) return [];
    return data.map((c) => ({
      id: c.id,
      title: c.title,
      description: c.description ?? '',
      kind: 'video' as const,
      src: `${import.meta.env.BASE_URL}clips/${c.src}`,
      durationMs: c.durationMs,
      windows: c.windows,
    }));
  } catch {
    return [];
  }
}

export async function loadAllScenarios(): Promise<HazardScenario[]> {
  const user = await loadUserClips();
  return [...BUILTIN_SCENARIOS, ...user];
}
