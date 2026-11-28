import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from 'react'
import { CommandPalette } from './components/CommandPalette'
import type { PaletteAction } from './components/CommandPalette'
import { FeedPanel } from './components/FeedPanel'
import { GlobePanel } from './components/GlobePanel'
import { KpiStrip } from './components/KpiStrip'
import { LinkPanel } from './components/LinkPanel'
import { RadarPanel } from './components/RadarPanel'
import { RegionPanel } from './components/RegionPanel'
import { TickerBar } from './components/TickerBar'
import { TopBar } from './components/TopBar'
import { TrendPanel } from './components/TrendPanel'
import { HUBS } from './data/hubs'
import { store } from './data/network'
import { useClock, useFps } from './hooks/useMetrics'
import { ACCENTS, DEFAULT_ACCENT, accentById } from './theme'
import type { Hub, RangeKey } from './types'

export default function App() {
  const snapshot = useSyncExternalStore(store.subscribe, store.getSnapshot)
  const [accentId, setAccentId] = useState(DEFAULT_ACCENT.id)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const accent = accentById(accentId)
  const fps = useFps()
  const time = useClock()

  useEffect(() => {
    store.start()
    return () => store.stop()
  }, [])

  // 主题色通过 CSS 变量下发，图表里再用 accent.color 保持一致
  useEffect(() => {
    const root = document.documentElement
    root.style.setProperty('--accent', accent.color)
    root.style.setProperty('--accent-2', accent.color2)
    root.style.setProperty('--accent-rgb', accent.rgb)
  }, [accent])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      const typing = target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA'
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setPaletteOpen((value) => !value)
      } else if (event.key === 'Escape') {
        setPaletteOpen(false)
      } else if (event.key === '/' && !typing) {
        event.preventDefault()
        setPaletteOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // 空格键暂停 / 继续，输入框内不拦截
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      if (event.code === 'Space' && target?.tagName !== 'INPUT' && target?.tagName !== 'BUTTON') {
        event.preventDefault()
        store.togglePaused()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const selectHub = useCallback((hub: Hub) => {
    store.focusHub(hub.id)
  }, [])

  const clearFocus = useCallback(() => store.focusHub(null), [])

  const actions = useMemo<PaletteAction[]>(() => {
    const list: PaletteAction[] = [
      {
        id: 'pause',
        group: '数据流',
        label: snapshot.paused ? '继续实时数据流' : '暂停实时数据流',
        hint: 'SPACE',
        keywords: 'pause resume live',
        run: () => store.togglePaused(),
      },
      ...(['1H', '24H', '7D'] as RangeKey[]).map((range) => ({
        id: `range-${range}`,
        group: '时间范围',
        label: `切换到 ${range} 视图`,
        keywords: 'range time',
        run: () => store.setRange(range),
      })),
      ...ACCENTS.map((item) => ({
        id: `accent-${item.id}`,
        group: '外观',
        label: `强调色 · ${item.label}`,
        keywords: 'theme accent color',
        run: () => setAccentId(item.id),
      })),
      ...HUBS.map((hub) => ({
        id: `hub-${hub.id}`,
        group: '聚焦节点',
        label: `聚焦 ${hub.name} · ${hub.code}`,
        keywords: `${hub.region} ${hub.code}`,
        run: () => store.focusHub(hub.id),
      })),
    ]
    if (snapshot.activeHub) {
      list.push({
        id: 'clear-focus',
        group: '聚焦节点',
        label: '取消节点聚焦',
        run: () => store.focusHub(null),
      })
    }
    return list
  }, [snapshot.paused, snapshot.activeHub])

  return (
    <div className="app">
      <TopBar
        paused={snapshot.paused}
        fps={fps}
        accent={accent}
        time={time}
        onTogglePause={() => store.togglePaused()}
        onAccentChange={setAccentId}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <KpiStrip kpis={snapshot.kpis} />

      <main className="main-grid">
        <GlobePanel
          activeHub={snapshot.activeHub}
          routes={snapshot.routes}
          nodes={snapshot.nodes}
          onSelect={selectHub}
          onClear={clearFocus}
        />
        <div className="side-col">
          <LinkPanel
            routes={snapshot.routes}
            activeHub={snapshot.activeHub}
            onFocusHub={(id) => store.focusHub(id)}
          />
          <RegionPanel regions={snapshot.regions} />
        </div>
      </main>

      <section className="bottom-grid">
        <TrendPanel
          series={snapshot.series}
          range={snapshot.range}
          accent={accent}
          paused={snapshot.paused}
          onRangeChange={(range) => store.setRange(range)}
        />
        <RadarPanel nodes={snapshot.nodes} regions={snapshot.regions} />
        <FeedPanel events={snapshot.events} />
      </section>

      <TickerBar events={snapshot.events} throughput={snapshot.totals.throughput} />

      <CommandPalette open={paletteOpen} actions={actions} onClose={() => setPaletteOpen(false)} />
    </div>
  )
}
