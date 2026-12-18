export const clamp01 = (x) => Math.min(1, Math.max(0, x))

// Прогрес 0..1 на відрізку [a, b] мілісекунд
export const seg = (t, a, b) => clamp01((t - a) / (b - a))

export const lerp = (a, b, p) => a + (b - a) * p

export const ease = {
  in: (x) => x * x * x,
  out: (x) => 1 - Math.pow(1 - x, 3),
  inOut: (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2),
}