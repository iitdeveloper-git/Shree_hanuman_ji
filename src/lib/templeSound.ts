/** Temple sound made in code (nothing to download, no recording rights):
 *  the bells for the entrance. Mono samples, -1 to 1. */
export const RATE = 22050;
const SA = 130.81;

/** Bell partials: [frequency ratio, level, seconds to fade]. */
const PARTIALS = [
  [0.5, 0.35, 3.2],
  [1, 0.6, 2.6],
  [1.19, 0.35, 1.9],
  [1.5, 0.2, 1.5],
  [2, 0.4, 1.3],
  [2.74, 0.2, 0.8],
  [3.76, 0.12, 0.5],
];

/** Adds one bell strike. */
function strike(out: Float32Array, at: number, hz: number, level: number) {
  const from = Math.round(at * RATE);
  const n = Math.min(out.length - from, 7 * RATE);
  for (const [ratio, amp, fade] of PARTIALS) {
    const step = (2 * Math.PI * hz * ratio) / RATE;
    for (let i = 0; i < n; i++) {
      const t = i / RATE;
      const env = Math.min(1, t / 0.004) * Math.exp(-t / fade) * Math.min(1, (n - i) / RATE);
      out[from + i] += level * amp * env * Math.sin(step * i);
    }
  }
}

/** Two low, gentle strikes for the moment the doors open. */
export function openingBells(): Float32Array<ArrayBuffer> {
  const out = new Float32Array(11 * RATE);
  [0, 2.6].forEach((at) => strike(out, at, SA * 2, 0.25));
  return out;
}
