import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { GlobeEngine } from '../globe/GlobeEngine'
import { HUBS, REGION_LABEL } from '../data/hubs'
import type { Hub, NodeStat, RouteStat } from '../types'

interface Props {
  activeHub: string | null
  routes: RouteStat[]
  nodes: NodeStat[]
  onSelect: (hub: Hub) => void
  onClear: () => void
}

export function GlobePanel({ activeHub, routes, nodes, onSelect, onClear }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const engineRef = useRef<GlobeEngine | null>(null)
  const tooltipRef = useRef<HTMLDivElement>(null)
  const lastPointRef = useRef<{ x: number; y: number } | null>(null)
  const lastHubRef = useRef<Hub | null>(null)
  const [hovered, setHovered] = useState<Hub | null>(null)
  const [autoRotate, setAutoRotate] = useState(true)
  const [ready, setReady] = useState(false)

  // 用 ref 保存回调与最新 props，保证 3D 引擎只初始化一次（父组件每 tick 会重渲染）
  const onSelectRef = useRef(onSelect)
  useEffect(() => {
    onSelectRef.current = onSelect
  }, [onSelect])

  const latest = useRef({ activeHub, routes })
  useEffect(() => {
    latest.current = { activeHub, routes }
  }, [activeHub, routes])

  useEffect(() => {
    let cancelled = false
    let engine: GlobeEngine | null = null

    // three.js 单独分包，走动态 import：首屏 JS 少 ~450KB
    void import('../globe/GlobeEngine').then(({ GlobeEngine }) => {
      if (cancelled || !canvasRef.current) return
      engine = new GlobeEngine(canvasRef.current, {
        onHover: (hub, point) => {
          if (hub !== lastHubRef.current) {
            lastHubRef.current = hub
            setHovered(hub)
          }
          lastPointRef.current = point
          if (point && tooltipRef.current) {
            tooltipRef.current.style.transform = `translate3d(${point.x + 16}px, ${point.y - 10}px, 0)`
          }
        },
        onSelect: (hub) => onSelectRef.current(hub),
      })
      engine.setFocus(latest.current.activeHub)
      engine.setRoutes(latest.current.routes)
      engineRef.current = engine
      requestAnimationFrame(() => setReady(true))
    })

    return () => {
      cancelled = true
      engine?.dispose()
      engineRef.current = null
    }
  }, [])

  useEffect(() => {
    engineRef.current?.setFocus(activeHub)
  }, [activeHub])

  useEffect(() => {
    engineRef.current?.setRoutes(routes)
  }, [routes])

  useEffect(() => {
    engineRef.current?.setAutoRotate(autoRotate)
  }, [autoRotate])

  useLayoutEffect(() => {
    if (hovered && lastPointRef.current && tooltipRef.current) {
      const { x, y } = lastPointRef.current
      tooltipRef.current.style.transform = `translate3d(${x + 16}px, ${y - 10}px, 0)`
    }
  }, [hovered])

  const focused = activeHub ? HUBS.find((hub) => hub.id === activeHub) : null
  const node = hovered ? nodes.find((item) => item.id === hovered.id) : null

  return (
    <section className={`panel panel-globe ${ready ? 'is-ready' : ''}`}>
      <header className="panel-head">
        <div className="panel-title">
          <h2>全球骨干网络</h2>
          <span className="panel-sub">GLOBAL BACKBONE · 3D TOPOLOGY</span>
        </div>
        <div className="panel-actions">
          {focused ? (
            <button type="button" className="chip chip-active" onClick={onClear}>
              聚焦 {focused.name} · {focused.code}
              <span className="chip-x" aria-hidden="true">✕</span>
            </button>
          ) : (
            <span className="chip">
              12 个节点 · 20 条链路
            </span>
          )}
          <button
            type="button"
            className={`ghost-btn ${autoRotate ? 'is-on' : ''}`}
            onClick={() => setAutoRotate((value) => !value)}
            aria-pressed={autoRotate}
          >
            <span className={`toggle-dot ${autoRotate ? 'is-on' : ''}`} />
            自动旋转
          </button>
        </div>
      </header>

      <div className="globe-stage">
        <canvas ref={canvasRef} className="globe-canvas" aria-label="全球节点三维拓扑图" role="img" />

        <div className="globe-badge">
          <span className="badge-dot" />
          WebGL · 51,918 POINTS
        </div>

        <div className="globe-legend">
          <span className="legend-item">
            <span className="legend-swatch swatch-node" /> 边缘节点
          </span>
          <span className="legend-item">
            <span className="legend-swatch swatch-link" /> 骨干链路
          </span>
          <span className="legend-item">
            <span className="legend-swatch swatch-pulse" /> 实时流量
          </span>
        </div>

        <div className="globe-hint">拖动旋转 · 滚轮缩放 · 点击节点聚焦</div>

        {hovered && (
          <div className="globe-tooltip" ref={tooltipRef}>
            <div className="tooltip-head">
              <strong>{hovered.name}</strong>
              <span className="mono">{hovered.code}</span>
            </div>
            <div className="tooltip-row">
              <span>{REGION_LABEL[hovered.region]}</span>
              <span className="tooltip-region">{hovered.region}</span>
            </div>
            <div className="tooltip-row">
              <span>时延</span>
              <span className="mono">{node ? `${node.latency} ms` : '—'}</span>
            </div>
            <div className="tooltip-row">
              <span>负载</span>
              <span className="mono">{node ? `${node.load}%` : '—'}</span>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
