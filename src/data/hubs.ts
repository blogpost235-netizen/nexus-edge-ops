import type { Hub, RouteDef } from '../types'

export const HUBS: Hub[] = [
  { id: 'shanghai', name: '上海', code: 'SHA', lat: 31.23, lon: 121.47, region: 'APAC', weight: 1.32 },
  { id: 'tokyo', name: '东京', code: 'TYO', lat: 35.68, lon: 139.69, region: 'APAC', weight: 1.12 },
  { id: 'singapore', name: '新加坡', code: 'SIN', lat: 1.35, lon: 103.82, region: 'APAC', weight: 1.05 },
  { id: 'mumbai', name: '孟买', code: 'BOM', lat: 19.08, lon: 72.88, region: 'APAC', weight: 0.72 },
  { id: 'sydney', name: '悉尼', code: 'SYD', lat: -33.87, lon: 151.21, region: 'APAC', weight: 0.58 },
  { id: 'frankfurt', name: '法兰克福', code: 'FRA', lat: 50.11, lon: 8.68, region: 'EMEA', weight: 1.18 },
  { id: 'london', name: '伦敦', code: 'LHR', lat: 51.51, lon: -0.13, region: 'EMEA', weight: 1.24 },
  { id: 'dubai', name: '迪拜', code: 'DXB', lat: 25.2, lon: 55.27, region: 'EMEA', weight: 0.81 },
  { id: 'johannesburg', name: '约翰内斯堡', code: 'JNB', lat: -26.2, lon: 28.05, region: 'EMEA', weight: 0.44 },
  { id: 'newyork', name: '纽约', code: 'NYC', lat: 40.71, lon: -74.01, region: 'AMER', weight: 1.46 },
  { id: 'sanfrancisco', name: '旧金山', code: 'SFO', lat: 37.77, lon: -122.42, region: 'AMER', weight: 1.28 },
  { id: 'saopaulo', name: '圣保罗', code: 'GRU', lat: -23.55, lon: -46.63, region: 'AMER', weight: 0.86 },
]

export const HUB_MAP = new Map(HUBS.map((hub) => [hub.id, hub]))

export const ROUTES: RouteDef[] = [
  { id: 'r1', from: 'shanghai', to: 'tokyo', base: 268 },
  { id: 'r2', from: 'shanghai', to: 'singapore', base: 214 },
  { id: 'r3', from: 'shanghai', to: 'sanfrancisco', base: 341 },
  { id: 'r4', from: 'shanghai', to: 'frankfurt', base: 176 },
  { id: 'r5', from: 'tokyo', to: 'sanfrancisco', base: 302 },
  { id: 'r6', from: 'singapore', to: 'sydney', base: 148 },
  { id: 'r7', from: 'singapore', to: 'mumbai', base: 122 },
  { id: 'r8', from: 'singapore', to: 'dubai', base: 164 },
  { id: 'r9', from: 'mumbai', to: 'dubai', base: 96 },
  { id: 'r10', from: 'sydney', to: 'sanfrancisco', base: 158 },
  { id: 'r11', from: 'frankfurt', to: 'london', base: 288 },
  { id: 'r12', from: 'frankfurt', to: 'newyork', base: 316 },
  { id: 'r13', from: 'london', to: 'newyork', base: 372 },
  { id: 'r14', from: 'dubai', to: 'london', base: 186 },
  { id: 'r15', from: 'dubai', to: 'johannesburg', base: 74 },
  { id: 'r16', from: 'johannesburg', to: 'saopaulo', base: 68 },
  { id: 'r17', from: 'saopaulo', to: 'newyork', base: 196 },
  { id: 'r18', from: 'saopaulo', to: 'frankfurt', base: 142 },
  { id: 'r19', from: 'newyork', to: 'sanfrancisco', base: 254 },
  { id: 'r20', from: 'shanghai', to: 'sydney', base: 132 },
]

export const REGION_LABEL: Record<string, string> = {
  APAC: '亚太',
  EMEA: '欧洲 · 中东 · 非洲',
  AMER: '美洲',
}
