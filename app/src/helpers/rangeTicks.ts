// Readable labels that adapt to both the visible interval and panel height.
export function rangeTicks(min: number, max: number, height: number): number[] {
  const raw = (max - min) / Math.max(1, Math.floor(height / 32))
  const power = 10 ** Math.floor(Math.log10(raw))
  const step = ([1, 2, 5, 10].find((n) => n * power >= raw) ?? 10) * power
  if (!Number.isFinite(step) || step <= 0) {
    return []
  }
  const ticks: number[] = []
  for (let n = Math.ceil(min / step); n * step <= max + step * 1e-8; n++) {
    ticks.push(Number((n * step).toPrecision(12)))
  }
  return ticks
}
