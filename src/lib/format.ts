/** 数字 / 时间格式化，数字统一使用等宽字体展示 */

export const nf = (value: number, digits = 0) =>
  value.toLocaleString('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })

export function compact(value: number): string {
  if (Math.abs(value) >= 1e9) return `${(value / 1e9).toFixed(1)}B`
  if (Math.abs(value) >= 1e6) return `${(value / 1e6).toFixed(2)}M`
  if (Math.abs(value) >= 1e3) return `${(value / 1e3).toFixed(1)}K`
  return value.toFixed(0)
}

export const pct = (value: number, digits = 1) =>
  `${value > 0 ? '+' : ''}${value.toFixed(digits)}%`

export function clock(ts: number): string {
  return new Date(ts).toLocaleTimeString('en-GB', { hour12: false })
}

export function hhmm(ts: number): string {
  const d = new Date(ts)
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
}

export function dateLabel(ts: number): string {
  return new Date(ts)
    .toLocaleDateString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit' })
    .replace(/\//g, '.')
}

/** 把数组压缩到固定长度，用于卡片里的迷你折线 */
export function resample(values: number[], size: number): number[] {
  if (values.length === 0) return []
  if (values.length <= size) return values.slice()
  const out: number[] = []
  const step = (values.length - 1) / (size - 1)
  for (let i = 0; i < size; i++) out.push(values[Math.round(i * step)])
  return out
}
