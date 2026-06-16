/**
 * Built-in hazard scenes drawn entirely in code on a <canvas>. No video assets,
 * so they are tiny, fully offline and free of any licensing concerns. Each
 * renderer is a pure function of the elapsed time, so playback is deterministic
 * and scoring lines up exactly with the scene.
 */
export type HazardRenderer = (
  ctx: CanvasRenderingContext2D,
  tMs: number,
  durationMs: number,
  w: number,
  h: number,
) => void;

const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function drawSky(ctx: CanvasRenderingContext2D, w: number, h: number, horizon: number, top: string, bottom: string) {
  const g = ctx.createLinearGradient(0, 0, 0, horizon);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, horizon);
}

function drawRoad(ctx: CanvasRenderingContext2D, w: number, h: number, horizon: number) {
  const cx = w / 2;
  // Tarmac trapezoid
  ctx.fillStyle = '#4b5563';
  ctx.beginPath();
  ctx.moveTo(cx - 8, horizon);
  ctx.lineTo(cx + 8, horizon);
  ctx.lineTo(w * 0.92, h);
  ctx.lineTo(w * 0.08, h);
  ctx.closePath();
  ctx.fill();

  // Centre dashes
  ctx.strokeStyle = '#e5e7eb';
  ctx.lineWidth = 2;
  ctx.setLineDash([10, 14]);
  ctx.beginPath();
  ctx.moveTo(cx, horizon + 4);
  ctx.lineTo(cx, h);
  ctx.stroke();
  ctx.setLineDash([]);
}

function drawCar(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number, colour: string) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = colour;
  ctx.fillRect(-26, -16, 52, 26);
  ctx.fillRect(-20, -30, 40, 16);
  ctx.fillStyle = '#1f2937';
  ctx.fillRect(-22, 8, 12, 8);
  ctx.fillRect(10, 8, 12, 8);
  ctx.fillStyle = '#fde68a';
  ctx.fillRect(-24, -12, 6, 6);
  ctx.fillRect(18, -12, 6, 6);
  ctx.restore();
}

function drawPerson(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number, colour: string) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.strokeStyle = colour;
  ctx.fillStyle = colour;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(0, -22, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(0, -16);
  ctx.lineTo(0, 0); // body
  ctx.moveTo(0, -12);
  ctx.lineTo(-7, -4); // arm
  ctx.moveTo(0, -12);
  ctx.lineTo(7, -4);
  ctx.moveTo(0, 0);
  ctx.lineTo(-6, 14); // legs
  ctx.moveTo(0, 0);
  ctx.lineTo(6, 14);
  ctx.stroke();
  ctx.restore();
}

/** Residential street: a child steps out from between parked cars. */
export const residentialChild: HazardRenderer = (ctx, t, _dur, w, h) => {
  const horizon = h * 0.34;
  drawSky(ctx, w, h, horizon, '#bfdbfe', '#e0f2fe');
  // Pavement / ground
  ctx.fillStyle = '#9ca3af';
  ctx.fillRect(0, horizon, w, h - horizon);
  drawRoad(ctx, w, h, horizon);

  // Houses strip
  ctx.fillStyle = '#cbb';
  ctx.fillRect(0, horizon - 18, w, 18);

  // Parked cars on the left kerb
  drawCar(ctx, w * 0.24, h * 0.62, 0.7, '#2563eb');
  drawCar(ctx, w * 0.2, h * 0.82, 1.0, '#16a34a');

  // Child emerges from between the parked cars (the developing hazard)
  const appear = clamp((t - 2600) / 3200, 0, 1); // peeks out, then walks into road
  if (appear > 0) {
    const startX = w * 0.26;
    const endX = w * 0.46;
    const x = lerp(startX, endX, appear);
    const y = h * 0.8;
    drawPerson(ctx, x, y, 1.1, '#b91c1c');
  }
};

/** Country road: a cyclist pulls out to pass a parked car. */
export const countryCyclist: HazardRenderer = (ctx, t, _dur, w, h) => {
  const horizon = h * 0.36;
  drawSky(ctx, w, h, horizon, '#93c5fd', '#dbeafe');
  // Green verges
  ctx.fillStyle = '#4d7c0f';
  ctx.fillRect(0, horizon, w, h - horizon);
  drawRoad(ctx, w, h, horizon);

  // A parked car on the left, partway down the road
  drawCar(ctx, w * 0.32, h * 0.66, 0.7, '#6b7280');

  // Cyclist ahead, getting closer; swerves right during the window to pass the car
  const approach = clamp((t - 500) / 7000, 0, 1);
  const swerve = clamp((t - 4000) / 2600, 0, 1); // moves towards centre
  const y = lerp(h * 0.48, h * 0.8, approach);
  const baseX = w * 0.4;
  const x = lerp(baseX, w * 0.52, swerve);
  const scale = lerp(0.5, 1.1, approach);
  // bike
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.strokeStyle = '#111827';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(-8, 8, 7, 0, Math.PI * 2);
  ctx.arc(10, 8, 7, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
  drawPerson(ctx, x + 2, y - 2, scale, '#f59e0b');
};

export const HAZARD_RENDERERS: Record<string, HazardRenderer> = {
  'residential-child': residentialChild,
  'country-cyclist': countryCyclist,
};
