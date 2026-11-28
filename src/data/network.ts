import { HUBS, ROUTES } from './hubs'
import { clamp, drift, mulberry32 } from '../lib/rng'
import { resample } from '../lib/format'
import type {
  FeedEvent,
  Hub,
  Kpi,
  NodeStat,
  RangeKey,
  RegionCode,
  RegionStat,
  RouteStat,
  Series,
  Severity,
  Snapshot,
} from '../types'

const TICK_MS = 900

export const RANGE_CONFIG: Record<
  RangeKey,
  { points: number; stepMs: number; label: string; tickEvery: number }
> = {
  '1H': { points: 60, stepMs: 60_000, label: '近 1 小时', tickEvery: 1 },
  '24H': { points: 96, stepMs: 15 * 60_000, label: '近 24 小时', tickEvery: 10 },
  '7D': { points: 56, stepMs: 3 * 3_600_000, label: '近 7 天', tickEvery: 40 },
}

interface SeriesBuffer {
  t: number[]
  throughput: number[]
  latency: number[]
}

interface Scalars {
  rps: number
  p95: number
  success: number
  cacheHit: number
  nodesOnline: number
}

const EVENT_TEMPLATES: { severity: Severity; text: (rand: () => number) => string }[] = [
  { severity: 'info', text: (r) => `Anycast 路由收敛完成，亚洲东部时延下降 ${(1 + r() * 4).toFixed(1)}ms` },
  { severity: 'info', text: (r) => `TLS 1.3 会话复用率回升至 ${(92 + r() * 6).toFixed(1)}%` },
  { severity: 'info', text: (r) => `边缘缓存预热完成，命中率 +${(0.4 + r() * 1.8).toFixed(1)}pp` },
  { severity: 'warn', text: (r) => `骨干链路抖动，自动切换到备用路径（丢包 ${(0.3 + r() * 1.2).toFixed(2)}%）` },
  { severity: 'warn', text: (r) => `节点负载超过 ${(82 + r() * 10).toFixed(0)}%，已触发水平扩容` },
  { severity: 'warn', text: (r) => `突发流量峰值 ${(6 + r() * 4).toFixed(1)} Tbps，限流策略生效` },
  { severity: 'crit', text: (r) => `源站 5xx 比例 ${(0.8 + r() * 1.6).toFixed(2)}%，熔断器已打开` },
  { severity: 'crit', text: (r) => `BGP 会话重置，${(2 + r() * 6).toFixed(0)}s 内完成重连` },
  { severity: 'info', text: (r) => `日志采样率调整至 ${(10 + r() * 20).toFixed(0)}%，写入压力回落` },
  { severity: 'info', text: (r) => `新版边缘函数灰度 ${(5 + r() * 20).toFixed(0)}% 流量，错误率持平` },
]

/** 生成一段带日周期 + 噪声的历史序列，保证初始图表不是一条直线 */
function makeBuffer(range: RangeKey, rand: () => number, now: number): SeriesBuffer {
  const { points, stepMs } = RANGE_CONFIG[range]
  const t: number[] = []
  const throughput: number[] = []
  const latency: number[] = []
  let value = 4.05
  let p95 = 39

  for (let i = points - 1; i >= 0; i--) {
    const ts = now - i * stepMs
    const hourOfDay = new Date(ts).getHours() + new Date(ts).getMinutes() / 60
    const daily = Math.sin(((hourOfDay - 4) / 24) * Math.PI * 2) * 0.42
    value = clamp(value * 0.86 + (4.12 + daily) * 0.14 + (rand() - 0.5) * 0.22, 2.4, 6.6)
    p95 = clamp(p95 * 0.84 + (41 - daily * 3.4) * 0.16 + (rand() - 0.5) * 1.4, 26, 62)
    t.push(ts)
    throughput.push(Number(value.toFixed(3)))
    latency.push(Number(p95.toFixed(1)))
  }

  return { t, throughput, latency }
}

const REGION_ORDER: RegionCode[] = ['APAC', 'EMEA', 'AMER']
const REGION_LABEL: Record<RegionCode, string> = {
  APAC: '亚太',
  EMEA: '欧洲 / 中东 / 非洲',
  AMER: '美洲',
}

export class NetworkStore {
  private listeners = new Set<() => void>()
  private timer: ReturnType<typeof setInterval> | null = null
  private rand: () => number
  private buffers: Record<RangeKey, SeriesBuffer>
  private scalars: Scalars
  private routes: RouteStat[]
  private events: FeedEvent[] = []
  private eventId = 1
  private tick = 0
  private range: RangeKey = '24H'
  private paused = false
  private activeHub: string | null = null
  private prevShare: Record<RegionCode, number> = { APAC: 33.3, EMEA: 33.3, AMER: 33.4 }
  private snapshot: Snapshot

  constructor(seed = 20241128) {
    this.rand = mulberry32(seed)
    const now = Date.now()
    this.buffers = {
      '1H': makeBuffer('1H', this.rand, now),
      '24H': makeBuffer('24H', this.rand, now),
      '7D': makeBuffer('7D', this.rand, now),
    }
    this.scalars = {
      rps: 1_284_000,
      p95: 38.4,
      success: 99.982,
      cacheHit: 92.4,
      nodesOnline: 248,
    }
    this.routes = ROUTES.map((route) => ({
      ...route,
      value: route.base,
      intensity: 0.6,
    }))
    this.seedEvents(now)
    this.snapshot = this.buildSnapshot()
  }

  getSnapshot = (): Snapshot => this.snapshot

  subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener)
    return () => {
      this.listeners.delete(listener)
    }
  }

  start(): void {
    if (this.timer !== null) return
    this.timer = setInterval(() => this.advance(), TICK_MS)
  }

  stop(): void {
    if (this.timer === null) return
    clearInterval(this.timer)
    this.timer = null
  }

  setPaused(paused: boolean): void {
    this.paused = paused
    this.patch({ paused })
  }

  togglePaused(): void {
    this.setPaused(!this.paused)
  }

  setRange(range: RangeKey): void {
    this.range = range
    this.patch({ range, series: this.seriesOf(range) })
  }

  focusHub(id: string | null): void {
    this.activeHub = this.activeHub === id ? null : id
    this.patch({ activeHub: this.activeHub })
  }

  private seriesOf(range: RangeKey): Series {
    const buf = this.buffers[range]
    return {
      t: buf.t.slice(),
      throughput: buf.throughput.slice(),
      latency: buf.latency.slice(),
    }
  }

  /** 只更新快照的局部字段，避免为了切主题/切范围去重算整张表 */
  private patch(partial: Partial<Snapshot>): void {
    this.snapshot = { ...this.snapshot, ...partial }
    this.emit()
  }

  /** 手动推进一个 tick，单测里用来验证数据不变量 */
  advance(): void {
    this.tick += 1
    const rand = this.rand
    const now = Date.now()

    this.scalars = {
      rps: Math.max(0, drift(this.scalars.rps, 1_284_000, 9000, rand)),
      p95: clamp(drift(this.scalars.p95, 38.4, 0.55, rand), 24, 68),
      success: clamp(drift(this.scalars.success, 99.982, 0.004, rand), 99.9, 100),
      cacheHit: clamp(drift(this.scalars.cacheHit, 92.4, 0.35, rand), 84, 99),
      nodesOnline: Math.round(clamp(drift(this.scalars.nodesOnline, 248, 1.2, rand), 236, 252)),
    }

    let total = 0
    for (const route of this.routes) {
      route.value = clamp(drift(route.value, route.base, route.base * 0.06, rand), route.base * 0.55, route.base * 1.6)
      total += route.value
      route.intensity = clamp(route.value / (route.base * 1.5), 0.15, 1)
    }
    const throughput = total / 1000

    for (const key of Object.keys(this.buffers) as RangeKey[]) {
      const cfg = RANGE_CONFIG[key]
      if (this.tick % cfg.tickEvery !== 0) continue
      const buf = this.buffers[key]
      buf.t.push(now)
      buf.throughput.push(Number(throughput.toFixed(3)))
      buf.latency.push(Number(this.scalars.p95.toFixed(1)))
      while (buf.t.length > cfg.points) {
        buf.t.shift()
        buf.throughput.shift()
        buf.latency.shift()
      }
    }

    this.maybePushEvent(now, throughput)
    this.snapshot = this.buildSnapshot(throughput)
    this.emit()
  }

  private seedEvents(now: number): void {
    for (let i = 0; i < 9; i++) {
      const template = EVENT_TEMPLATES[Math.floor(this.rand() * EVENT_TEMPLATES.length)]
      const hub = HUBS[Math.floor(this.rand() * HUBS.length)]
      this.events.unshift({
        id: this.eventId++,
        ts: now - (i + 1) * 42_000,
        severity: template.severity,
        source: hub.code,
        message: template.text(this.rand),
      })
    }
    this.events.sort((a, b) => b.ts - a.ts)
  }

  private maybePushEvent(now: number, throughput: number): void {
    const hot = this.routes.reduce((acc, r) => (r.value > acc.value ? r : acc), this.routes[0])
    const chance = throughput > 4.6 ? 0.55 : 0.28
    if (this.rand() > chance) return

    const template = EVENT_TEMPLATES[Math.floor(this.rand() * EVENT_TEMPLATES.length)]
    const hub = HUBS.find((h) => h.id === hot.from) ?? HUBS[0]
    this.events.unshift({
      id: this.eventId++,
      ts: now,
      severity: template.severity,
      source: hub.code,
      message: template.text(this.rand),
    })
    if (this.events.length > 60) this.events.length = 60
  }

  private buildSnapshot(throughputOverride?: number): Snapshot {
    const buf = this.buffers[this.range]
    const total = throughputOverride ?? this.routes.reduce((acc, r) => acc + r.value, 0) / 1000

    // 区域流量：按链路两端分摊，因此每条链路对各区域各贡献一半
    const hubTraffic = new Map<string, number>(HUBS.map((h) => [h.id, 0]))
    for (const route of this.routes) {
      hubTraffic.set(route.from, (hubTraffic.get(route.from) ?? 0) + route.value / 2)
      hubTraffic.set(route.to, (hubTraffic.get(route.to) ?? 0) + route.value / 2)
    }

    const regionTraffic: Record<RegionCode, number> = { APAC: 0, EMEA: 0, AMER: 0 }
    for (const hub of HUBS) {
      regionTraffic[hub.region] += hubTraffic.get(hub.id) ?? 0
    }
    const regionTotal = REGION_ORDER.reduce((acc, r) => acc + regionTraffic[r], 0) || 1

    const regions: RegionStat[] = REGION_ORDER.map((region) => {
      const traffic = regionTraffic[region] / 1000
      const share = (regionTraffic[region] / regionTotal) * 100
      const previousShare = this.prevShare[region]
      this.prevShare[region] = share
      return {
        region,
        label: REGION_LABEL[region],
        traffic,
        share,
        // 用份额的一阶差分表示变化，数值小且不会三个区域同步
        delta: (share - previousShare) * 4.2 + (this.rand() - 0.5) * 0.35,
      }
    })

    const nodes: NodeStat[] = HUBS.map((hub) => {
      const load = clamp(38 + hub.weight * 26 + (this.rand() - 0.5) * 22, 18, 96)
      const latency = clamp(22 + (6 - hub.weight) * 4 + (this.rand() - 0.5) * 12, 8, 74)
      const status: NodeStat['status'] = load > 88 ? 'degraded' : load > 78 ? 'degraded' : 'healthy'
      return {
        id: hub.id,
        name: hub.name,
        code: hub.code,
        region: hub.region,
        latency: Number(latency.toFixed(1)),
        load: Number(load.toFixed(0)),
        status,
      }
    })

    const spark = (values: number[], size = 28) => resample(values.slice(-40), size)
    const first = buf.throughput[0] ?? total
    const last = buf.throughput[buf.throughput.length - 1] ?? total
    const delta = ((last - first) / first) * 100

    const kpis: Kpi[] = [
      {
        id: 'throughput',
        label: '全球骨干吞吐',
        value: total,
        unit: 'Tbps',
        precision: 2,
        delta,
        goodDirection: 'up',
        spark: spark(buf.throughput),
      },
      {
        id: 'rps',
        label: '每秒请求数',
        value: this.scalars.rps / 1_000_000,
        unit: 'M req/s',
        precision: 2,
        delta: delta * 0.72 + (this.rand() - 0.5) * 0.3,
        goodDirection: 'up',
        spark: spark(buf.throughput.map((v) => v * 0.3 + Math.sin(v * 7) * 0.02)),
      },
      {
        id: 'p95',
        label: 'P95 响应延迟',
        value: this.scalars.p95,
        unit: 'ms',
        precision: 1,
        delta: -((last - first) / first) * 22 + (this.rand() - 0.5),
        goodDirection: 'down',
        spark: spark(buf.latency),
      },
      {
        id: 'success',
        label: '请求成功率',
        value: this.scalars.success,
        unit: '%',
        precision: 3,
        delta: (this.scalars.success - 99.96) * 0.8,
        goodDirection: 'up',
        spark: spark(buf.latency.map((v) => 100 - v * 0.05)),
      },
      {
        id: 'cache',
        label: '边缘缓存命中',
        value: this.scalars.cacheHit,
        unit: '%',
        precision: 1,
        delta: (this.scalars.cacheHit - 92) * 0.12,
        goodDirection: 'up',
        spark: spark(buf.throughput.map((v) => 80 + v * 2.2)),
      },
    ]

    return {
      tick: this.tick,
      updatedAt: Date.now(),
      paused: this.paused,
      range: this.range,
      activeHub: this.activeHub,
      kpis,
      series: { t: buf.t.slice(), throughput: buf.throughput.slice(), latency: buf.latency.slice() } satisfies Series,
      regions,
      nodes,
      events: this.events.slice(),
      routes: this.routes.map((r) => ({ ...r })),
      totals: {
        throughput: total,
        rps: this.scalars.rps,
        p95: this.scalars.p95,
        success: this.scalars.success,
      },
    }
  }

  private emit(): void {
    for (const listener of this.listeners) listener()
  }
}

export const store = new NetworkStore()

export function hubById(id: string | null): Hub | undefined {
  if (!id) return undefined
  return HUBS.find((hub) => hub.id === id)
}
