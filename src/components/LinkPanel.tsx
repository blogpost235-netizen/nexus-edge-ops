import { useMemo } from 'react'
import type { RouteStat } from '../types'
import { HUB_MAP } from '../data/hubs'

interface Props {
  routes: RouteStat[]
  activeHub: string | null
  onFocusHub: (id: string) => void
}

const fmt = (value: number) => `${value.toFixed(0)}`

export function LinkPanel({ routes, activeHub, onFocusHub }: Props) {
  const top = useMemo(() => {
    const list = activeHub
      ? routes.filter((route) => route.from === activeHub || route.to === activeHub)
      : routes
    return [...list].sort((a, b) => b.value - a.value).slice(0, 6)
  }, [routes, activeHub])

  const max = top.length > 0 ? Math.max(...top.map((route) => route.value)) : 1

  return (
    <section className="panel panel-links">
      <header className="panel-head">
        <div className="panel-title">
          <h2>热门链路</h2>
          <span className="panel-sub">TOP ROUTES · GBPS</span>
        </div>
        <span className="panel-meta">{activeHub ? '聚焦中' : '全部'}</span>
      </header>

      <ul className="link-list">
        {top.map((route, index) => {
          const from = HUB_MAP.get(route.from)
          const to = HUB_MAP.get(route.to)
          return (
            <li key={route.id} className="link-row">
              <span className="link-rank">{String(index + 1).padStart(2, '0')}</span>
              <button
                type="button"
                className="link-name"
                onClick={() => onFocusHub(route.from)}
                title={`聚焦 ${from?.name ?? route.from}`}
              >
                {from?.code ?? route.from}
                <span className="link-arrow">→</span>
                {to?.code ?? route.to}
              </button>
              <span className="link-bar">
                <span className="link-bar-fill" style={{ width: `${(route.value / max) * 100}%` }} />
              </span>
              <span className="link-value mono">{fmt(route.value)}</span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
