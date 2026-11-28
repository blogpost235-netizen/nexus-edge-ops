export type RegionCode = 'APAC' | 'EMEA' | 'AMER'
export type RangeKey = '1H' | '24H' | '7D'
export type Severity = 'info' | 'warn' | 'crit'
export type NodeStatus = 'healthy' | 'degraded' | 'offline'

/** 全球边缘节点（POP） */
export interface Hub {
  id: string
  name: string
  code: string
  lat: number
  lon: number
  region: RegionCode
  /** 相对权重，决定该节点的流量占比 */
  weight: number
}

/** 节点之间的骨干链路 */
export interface RouteDef {
  id: string
  from: string
  to: string
  /** 基线流量，Gbps */
  base: number
}

export interface RouteStat extends RouteDef {
  /** 当前流量，Gbps */
  value: number
  /** 0..1，用于地球弧线亮度 */
  intensity: number
}

export interface Kpi {
  id: string
  label: string
  value: number
  unit: string
  precision: number
  /** 区间变化百分比 */
  delta: number
  /** 数值变大是好事还是坏事 */
  goodDirection: 'up' | 'down'
  spark: number[]
}

export interface RegionStat {
  region: RegionCode
  label: string
  /** Tbps */
  traffic: number
  share: number
  delta: number
}

export interface NodeStat {
  id: string
  name: string
  code: string
  region: RegionCode
  latency: number
  load: number
  status: NodeStatus
}

export interface FeedEvent {
  id: number
  ts: number
  severity: Severity
  source: string
  message: string
}

export interface Series {
  t: number[]
  throughput: number[]
  latency: number[]
}

export interface Snapshot {
  tick: number
  updatedAt: number
  paused: boolean
  range: RangeKey
  activeHub: string | null
  kpis: Kpi[]
  series: Series
  regions: RegionStat[]
  nodes: NodeStat[]
  events: FeedEvent[]
  routes: RouteStat[]
  totals: {
    throughput: number
    rps: number
    p95: number
    success: number
  }
}
