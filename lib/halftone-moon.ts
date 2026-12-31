/**
 * High-contrast pixel-snapped procedural halftone Moon renderer modeled on
 * blood-lang.org's small stippled moon-phase exhibits (halftone.blood /
 * Halftone.ts), calibrated to the Moon Haze (03/20) palette.
 */

export interface HalftoneMoonOptions {
  /** CSS pixel width/height of the square canvas. */
  size: number;
  /** Horizontal light azimuth in radians (0 = front-lit, negative = left-lit). */
  lightAzimuth: number;
  /** Vertical light elevation in radians (negative = upper-lit). */
  lightElevation: number;
  /** Optional subtle highlight boost during hover (0..1). */
  hoverIntensity?: number;
}

interface LunarCrater {
  readonly cx: number;
  readonly cy: number;
  readonly radius: number;
  readonly depth: number;
  readonly rimBoost: number;
}

interface MicroStar {
  readonly x: number;
  readonly y: number;
  readonly alpha: number;
}

const NOISE_GRID_SIZE = 16;
const NOISE_TABLE: readonly number[] = (() => {
  const table: number[] = [];
  let state = 0x51a7_302d;
  for (let i = 0; i < NOISE_GRID_SIZE * NOISE_GRID_SIZE; i += 1) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    table.push(state / 0xffff_ffff);
  }
  return table;
})();

const BAYER_4X4: readonly number[] = [
  0 / 16, 8 / 16, 2 / 16, 10 / 16,
  12 / 16, 4 / 16, 14 / 16, 6 / 16,
  3 / 16, 11 / 16, 1 / 16, 9 / 16,
  15 / 16, 7 / 16, 13 / 16, 5 / 16,
];

const LUNAR_CRATERS: readonly LunarCrater[] = [
  { cx: -0.28, cy: -0.22, radius: 0.27, depth: 0.72, rimBoost: 0.45 },
  { cx: 0.16, cy: 0.24, radius: 0.2, depth: 0.58, rimBoost: 0.34 },
  { cx: -0.44, cy: 0.32, radius: 0.15, depth: 0.48, rimBoost: 0.28 },
  { cx: 0.08, cy: -0.48, radius: 0.14, depth: 0.44, rimBoost: 0.25 },
];

const MICRO_STARS: readonly MicroStar[] = [
  { x: 0.12, y: 0.16, alpha: 0.85 },
  { x: 0.87, y: 0.18, alpha: 0.72 },
  { x: 0.89, y: 0.8, alpha: 0.8 },
  { x: 0.13, y: 0.84, alpha: 0.68 },
  { x: 0.76, y: 0.08, alpha: 0.55 },
  { x: 0.08, y: 0.5, alpha: 0.58 },
];

export const RESTING_MOON_LIGHT = {
  azimuth: -0.82,
  elevation: -0.32,
} as const;

function clamp(value: number, min: number, max: number): number {
  return value < min ? min : value > max ? max : value;
}

function smoothstep(t: number): number {
  return t * t * (3 - 2 * t);
}

function sampleLattice(ix: number, iy: number): number {
  const x = ((ix % NOISE_GRID_SIZE) + NOISE_GRID_SIZE) % NOISE_GRID_SIZE;
  const y = ((iy % NOISE_GRID_SIZE) + NOISE_GRID_SIZE) % NOISE_GRID_SIZE;
  return NOISE_TABLE[y * NOISE_GRID_SIZE + x] ?? 0.5;
}

function sampleValueNoise(x: number, y: number): number {
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const fx = smoothstep(x - x0);
  const fy = smoothstep(y - y0);

  const v00 = sampleLattice(x0, y0);
  const v10 = sampleLattice(x0 + 1, y0);
  const v01 = sampleLattice(x0, y0 + 1);
  const v11 = sampleLattice(x0 + 1, y0 + 1);

  const top = v00 + (v10 - v00) * fx;
  const bottom = v01 + (v11 - v01) * fx;
  return top + (bottom - top) * fy;
}

function sampleLunarMaria(nx: number, ny: number): number {
  const sx = (nx + 1.4) * 2.25;
  const sy = (ny + 1.4) * 2.25;
  const oct1 = sampleValueNoise(sx, sy);
  const oct2 = sampleValueNoise(sx * 2.15 + 3.7, sy * 2.15 + 1.9);
  const oct3 = sampleValueNoise(sx * 4.4 + 7.1, sy * 4.4 + 5.3);
  return oct1 * 0.54 + oct2 * 0.31 + oct3 * 0.15;
}

export function renderHalftoneMoon(
  ctx: CanvasRenderingContext2D,
  options: HalftoneMoonOptions
): void {
  const { size, lightAzimuth, lightElevation, hoverIntensity = 0 } = options;
  const center = size * 0.5;
  const moonRadius = size * 0.415;

  ctx.clearRect(0, 0, size, size);

  // Crisp 1px pixel-snapped micro-stars in the surrounding dark space
  for (const star of MICRO_STARS) {
    const sx = Math.round(star.x * size);
    const sy = Math.round(star.y * size);
    ctx.fillStyle = `rgba(247, 243, 236, ${clamp(star.alpha + hoverIntensity * 0.15, 0, 1).toFixed(3)})`;
    ctx.fillRect(sx, sy, 1, 1);
  }

  // Deep pitch-ink moon silhouette for stark chiaroscuro contrast
  ctx.beginPath();
  ctx.arc(center, center, moonRadius + 0.5, 0, Math.PI * 2);
  ctx.fillStyle = "#0B0E16";
  ctx.fill();

  // Normalized 3D directional light vector
  const cosElev = Math.cos(lightElevation);
  const lx = Math.sin(lightAzimuth) * cosElev;
  const ly = Math.sin(lightElevation);
  const lz = Math.cos(lightAzimuth) * cosElev;

  // Pixel-snapped 1px Bayer-ordered halftone dither across the lunar sphere
  const pixelCount = Math.floor(size);
  const minBound = Math.max(0, Math.floor(center - moonRadius - 1));
  const maxBound = Math.min(pixelCount - 1, Math.ceil(center + moonRadius + 1));

  for (let py = minBound; py <= maxBound; py += 1) {
    const dy = (py + 0.5 - center) / moonRadius;
    if (Math.abs(dy) > 1.0) {
      continue;
    }

    for (let px = minBound; px <= maxBound; px += 1) {
      const dx = (px + 0.5 - center) / moonRadius;
      const distSq = dx * dx + dy * dy;
      if (distSq > 0.995) {
        continue;
      }

      const nz = Math.sqrt(Math.max(0, 1 - distSq));
      let nx = dx;
      let ny = dy;
      let craterAlbedoDelta = 0;

      for (const crater of LUNAR_CRATERS) {
        const cdx = dx - crater.cx;
        const cdy = dy - crater.cy;
        const cdist = Math.hypot(cdx, cdy);
        if (cdist < crater.radius * 1.25) {
          const u = cdist / crater.radius;
          if (u < 1) {
            const slope = u * crater.depth;
            const inv = cdist > 1e-4 ? 1 / cdist : 0;
            nx -= cdx * inv * slope;
            ny -= cdy * inv * slope;
            craterAlbedoDelta -= (1 - u * u) * 0.24;
          } else {
            const rimT = 1 - (u - 1) / 0.25;
            craterAlbedoDelta += rimT * crater.rimBoost * 0.58;
          }
        }
      }

      const nLen = Math.hypot(nx, ny, nz) || 1;
      nx /= nLen;
      ny /= nLen;
      const nnz = nz / nLen;

      const maria = sampleLunarMaria(dx, dy);
      const albedo = clamp(0.76 + (maria - 0.5) * 0.68 + craterAlbedoDelta, 0.2, 1.25);

      // Sharp directional terminator with crisp sunlit crescent/gibbous edge
      const rawDot = nx * lx + ny * ly + nnz * lz;
      const ndotl = clamp((rawDot + 0.04) / 1.04, 0, 1);
      const litCurve = Math.pow(ndotl, 0.72);
      const rimHighlight =
        Math.pow(1 - nnz, 2.2) * (ndotl > 0.06 ? 0.42 + ndotl * 0.45 : 0.04);

      const luminance = clamp(
        litCurve * albedo * (1.08 + hoverIntensity * 0.1) + rimHighlight,
        0,
        1
      );

      // Crisp 4x4 Bayer ordered dither with minimal noise jitter
      const bayer = BAYER_4X4[(py & 3) * 4 + (px & 3)] ?? 0.5;
      const microJitter = (sampleLattice(px + 3, py + 7) - 0.5) * 0.09;
      const dither = clamp(bayer + microJitter, 0.02, 0.98);

      if (luminance <= dither * 0.76) {
        continue;
      }

      // High-contrast 3-stop Moon Haze ink ramp (no muddy low-alpha gray)
      const intensity = luminance - dither * 0.42;
      if (intensity > 0.58) {
        ctx.fillStyle = "#FFFDF9";
      } else if (intensity > 0.3) {
        ctx.fillStyle = "#E8DFCF";
      } else {
        ctx.fillStyle = "#A9A59D";
      }

      ctx.fillRect(px, py, 1, 1);
    }
  }

  // Subtle crisp sunlit outer limb arc + faint dark-side silhouette ring
  ctx.beginPath();
  ctx.arc(center, center, moonRadius + 0.35, 0, Math.PI * 2);
  ctx.strokeStyle = `rgba(226, 216, 199, ${(0.22 + hoverIntensity * 0.22).toFixed(3)})`;
  ctx.lineWidth = 0.85;
  ctx.stroke();
}
