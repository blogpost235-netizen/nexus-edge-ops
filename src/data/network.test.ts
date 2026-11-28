import { describe, expect, it } from 'vitest'
import { NetworkStore, RANGE_CONFIG } from './network'
import { ROUTES } from './hubs'
import { LAND_POINT_COUNT, decodeLandPoints } from '../lib/land'

describe('NetworkStore', () => {
  it('初始快照结构完整', () => {
    const store = new NetworkStore(42)
    const snap = store.getSnapshot()
    expect(snap.kpis).toHaveLength(5)
    expect(snap.nodes).toHaveLength(12)
    expect(snap.routes).toHaveLength(ROUTES.length)
    expect(snap.regions).toHaveLength(3)
    expect(snap.events.length).toBeGreaterThan(0)
  })

  it('每个 tick 后序列长度不超过窗口上限，链路值不越界', () => {
    const store = new NetworkStore(7)
    for (let i = 0; i < 120; i++) store.advance()
    const snap = store.getSnapshot()
    const cfg = RANGE_CONFIG[snap.range]
    expect(snap.series.throughput.length).toBeLessThanOrEqual(cfg.points)
    expect(snap.series.throughput.length).toBe(cfg.points)
    expect(snap.series.throughput).toHaveLength(snap.series.t.length)

    for (const route of snap.routes) {
      expect(route.value).toBeGreaterThan(0)
      expect(route.value).toBeLessThanOrEqual(route.base * 1.6 + 1e-6)
      expect(route.intensity).toBeGreaterThanOrEqual(0)
      expect(route.intensity).toBeLessThanOrEqual(1)
    }
  })

  it('事件列表有上限，且按时间倒序', () => {
    const store = new NetworkStore(99)
    for (let i = 0; i < 400; i++) store.advance()
    const events = store.getSnapshot().events
    expect(events.length).toBeLessThanOrEqual(60)
    for (let i = 1; i < events.length; i++) {
      expect(events[i - 1].ts).toBeGreaterThanOrEqual(events[i].ts)
    }
  })

  it('切范围会换成对应粒度的序列', () => {
    const store = new NetworkStore(1)
    store.setRange('7D')
    const snap = store.getSnapshot()
    expect(snap.range).toBe('7D')
    expect(snap.series.t.length).toBe(RANGE_CONFIG['7D'].points)
    const step = snap.series.t[1] - snap.series.t[0]
    expect(step).toBe(RANGE_CONFIG['7D'].stepMs)
  })

  it('聚焦节点是开关语义', () => {
    const store = new NetworkStore(3)
    store.focusHub('shanghai')
    expect(store.getSnapshot().activeHub).toBe('shanghai')
    store.focusHub('shanghai')
    expect(store.getSnapshot().activeHub).toBeNull()
    store.focusHub('tokyo')
    store.focusHub('london')
    expect(store.getSnapshot().activeHub).toBe('london')
  })

  it('暂停状态会同步到快照', () => {
    const store = new NetworkStore(5)
    store.togglePaused()
    expect(store.getSnapshot().paused).toBe(true)
    store.togglePaused()
    expect(store.getSnapshot().paused).toBe(false)
  })
})

describe('land points', () => {
  it('陆地点云数量与坐标范围正确', () => {
    expect(LAND_POINT_COUNT).toBeGreaterThan(40_000)
    const { positions, latitudes } = decodeLandPoints(1.002)
    expect(positions.length).toBe(LAND_POINT_COUNT * 3)
    expect(latitudes.length).toBe(LAND_POINT_COUNT)

    for (let i = 0; i < 500; i++) {
      const x = positions[i * 3]
      const y = positions[i * 3 + 1]
      const z = positions[i * 3 + 2]
      expect(Math.hypot(x, y, z)).toBeCloseTo(1.002, 4)
      expect(Number.isFinite(x + y + z)).toBe(true)
    }
  })
})
