/**
 * Procedural stippled halftone Moon renderer modeled on blood-lang.org's
 * value-noise halftone exhibits (halftone.blood / Halftone.ts), calibrated
 * to the Moon Haze (03/20) palette.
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
  readonly radius: number;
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
  { cx: -0.26, cy: -0.22, radius: 0.24, depth: 0.52, rimBoost: 0.36 },
  { cx: 0.2, cy: 0.24, radius: 0.17, depth: 0.4, rimBoost: 0.24 },
  { cx: -0.42, cy: 0.3, radius: 0.13, depth: 0.34, rimBoost: 0.2 },
  { cx: 0.08, cy: -0.46, radius: 0.12, depth: 0.3, rimBoost: 0.18 },
];

const MICRO_STARS: readonly MicroStar[] = [
  { x: 0.14, y: 0.18, radius: 0.72, alpha: 0.65 },
  { x: 0.86, y: 0.2, radius: 0.62, alpha: 0.55 },
  { x: 0.89, y: 0.76, radius: 0.78, alpha: 0.6 },
  { x: 0.15, y: 0.82, radius: 0.58, alpha: 0.5 },
  { x: 0.78, y: 0.1, radius: 0.5, alpha: 0.4 },
  { x: 0.1, y: 0.52, radius: 0.52, alpha: 0.42 },
];

export const RESTING_MOON_LIGHT = {
  azimuth: -0.68,
  elevation: -0.34,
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
  const sx = (nx + 1.4) * 2.1;
  const sy = (ny + 1.4) * 2.1;
  const oct1 = sampleValueNoise(sx, sy);
  const oct2 = sampleValueNoise(sx * 2.1 + 3.7, sy * 2.1 + 1.9);
  const oct3 = sampleValueNoise(sx * 4.3 + 7.1, sy * 4.3 + 5.3);
  return oct1 * 0.56 + oct2 * 0.3 + oct3 * 0.14;
}

function dotColorForLuminance(luminance: number, hoverBoost: number): string {
  const l = clamp(luminance + hoverBoost * 0.06, 0, 1);
  if (l > 0.8) {
    return `rgba(247, 243, 236, ${clamp(0.86 + l * 0.14, 0, 1).toFixed(3)})`;
  }
  if (l > 0.48) {
    return `rgba(226, 216, 199, ${clamp(0.72 + l * 0.28, 0, 1).toFixed(3)})`;
  }
  if (l > 0.24) {
    return `rgba(161, 158, 153, ${clamp(0.54 + l * 0.4, 0, 1).toFixed(3)})`;
  }
  return `rgba(116, 120, 131, ${clamp(0.32 + l * 0.55, 0, 1).toFixed(3)})`;
}

export function renderHalftoneMoon(
  ctx: CanvasRenderingContext2D,
  options: HalftoneMoonOptions
): void {
  const { size, lightAzimuth, lightElevation, hoverIntensity = 0 } = options;
  const center = size * 0.5;
  const moonRadius = size * 0.39;

  ctx.clearRect(0, 0, size, size);

  // Subtle deterministic starfield specks in the dark surround
  for (const star of MICRO_STARS) {
    ctx.beginPath();
    ctx.arc(star.x * size, star.y * size, star.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(226, 216, 199, ${(star.alpha + hoverIntensity * 0.18).toFixed(3)})`;
    ctx.fill();
  }

  // Soft lunar silhouette base so the shadow hemisphere reads cleanly
  ctx.beginPath();
  ctx.arc(center, center, moonRadius, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(18, 22, 32, 0.88)";
  ctx.fill();

  ctx.beginPath();
  ctx.arc(center, center, moonRadius + 0.4, 0, Math.PI * 2);
  ctx.strokeStyle = `rgba(226, 216, 199, ${(0.14 + hoverIntensity * 0.14).toFixed(3)})`;
  ctx.lineWidth = 0.75;
  ctx.stroke();

  // Normalized 3D directional light vector
  const cosElev = Math.cos(lightElevation);
  const lx = Math.sin(lightAzimuth) * cosElev;
  const ly = Math.sin(lightElevation);
  const lz = Math.cos(lightAzimuth) * cosElev;

  // Stippled halftone dot lattice
  const step = Math.max(1.85, size / 19.5);
  const cols = Math.ceil(size / step);
  const rows = Math.ceil(size / step);

  for (let row = 0; row < rows; row += 1) {
    const py = (row + 0.5) * step;
    const dy = (py - center) / moonRadius;
    if (Math.abs(dy) > 1.02) {
      continue;
    }

    for (let col = 0; col < cols; col += 1) {
      const px = (col + 0.5) * step;
      const dx = (px - center) / moonRadius;
      const distSq = dx * dx + dy * dy;
      if (distSq > 0.985) {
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
        if (cdist < crater.radius * 1.28) {
          const u = cdist / crater.radius;
          if (u < 1) {
            const slope = u * crater.depth;
            const inv = cdist > 1e-4 ? 1 / cdist : 0;
            nx -= cdx * inv * slope;
            ny -= cdy * inv * slope;
            craterAlbedoDelta -= (1 - u * u) * 0.14;
          } else {
            const rimT = 1 - (u - 1) / 0.28;
            craterAlbedoDelta += rimT * crater.rimBoost * 0.45;
          }
        }
      }

      const nLen = Math.hypot(nx, ny, nz) || 1;
      nx /= nLen;
      ny /= nLen;
      const nnz = nz / nLen;

      const maria = sampleLunarMaria(dx, dy);
      const albedo = clamp(0.68 + (maria - 0.5) * 0.55 + craterAlbedoDelta, 0.28, 1.15);

      const ndotl = Math.max(0, nx * lx + ny * ly + nnz * lz);
      const rimScatter = Math.pow(1 - nnz, 2.5) * (0.16 + ndotl * 0.35);
      const earthshine = 0.065;
      const luminance = clamp(
        (earthshine + Math.pow(ndotl, 0.86) * 0.98) * albedo + rimScatter,
        0,
        1
      );

      // Ordered 4x4 Bayer + deterministic value-noise stipple threshold
      const bayer = BAYER_4X4[(row & 3) * 4 + (col & 3)] ?? 0.5;
      const jitter = (sampleLattice(col + 5, row + 11) - 0.5) * 0.16;
      const threshold = clamp(bayer * 0.55 + 0.12 + jitter, 0.04, 0.86);

      if (luminance <= threshold * 0.34) {
        continue;
      }

      const tone = clamp((luminance - threshold * 0.28) / 0.88, 0, 1);
      const dotRadius = step * (0.14 + Math.pow(tone, 0.78) * 0.39);
      if (dotRadius < 0.22) {
        continue;
      }

      ctx.beginPath();
      ctx.arc(px, py, dotRadius, 0, Math.PI * 2);
      ctx.fillStyle = dotColorForLuminance(luminance, hoverIntensity);
      ctx.fill();
    }
  }
}
