export interface Accent {
  id: string
  label: string
  /** 主色 */
  color: string
  /** 次级色，用于渐变 */
  color2: string
  /** rgb 三元组，方便拼 rgba() */
  rgb: string
}

export const ACCENTS: Accent[] = [
  { id: 'cyan', label: '冰蓝', color: '#38e1ff', color2: '#7c5cff', rgb: '56, 225, 255' },
  { id: 'violet', label: '电紫', color: '#a78bfa', color2: '#38e1ff', rgb: '167, 139, 250' },
  { id: 'emerald', label: '荧光绿', color: '#34d399', color2: '#22d3ee', rgb: '52, 211, 153' },
]

export const DEFAULT_ACCENT = ACCENTS[0]

export function accentById(id: string): Accent {
  return ACCENTS.find((item) => item.id === id) ?? DEFAULT_ACCENT
}
