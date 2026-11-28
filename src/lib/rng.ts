/** 确定性随机数：同一个种子永远得到同一串数字，方便复现和测试。 */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))

/** 向均值回归的随机游走，模拟真实监控指标的抖动 */
export function drift(current: number, mean: number, volatility: number, rand: () => number) {
  const pull = (mean - current) * 0.08
  return current + pull + (rand() - 0.5) * 2 * volatility
}
