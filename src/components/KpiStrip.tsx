import { useId } from 'react'
import type { Kpi } from '../types'
import { nf, pct } from '../lib/format'

interface Props {
  kpis: Kpi[]
}

function Sparkline({ values }: { values: number[] }) {
  const id = useId()
  if (values.length < 2) return null
  const width = 120
  const height = 34
  const min = Math.min(...values)
  const max = Math.max(...values)
  const span = max - min || 1
  const step = width / (values.length - 1)
  const points = values.map((value, index) => {
    const x = index * step
    const y = height - 3 - ((value - min) / span) * (height - 8)
    return `${x.toFixed(2)},${y.toFixed(2)}`
  })

  return (
    <svg className="spark" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id={`spark-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.35" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={`0,${height} ${points.join(' ')} ${width},${height}`} fill={`url(#spark-${id})`} />
      <polyline points={points.join(' ')} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <circle cx={points[points.length - 1].split(',')[0]} cy={points[points.length - 1].split(',')[1]} r="1.9" fill="currentColor" />
    </svg>
  )
}

export function KpiStrip({ kpis }: Props) {
  return (
    <section className="kpi-strip" aria-label="核心指标">
      {kpis.map((kpi, index) => {
        const good = kpi.goodDirection === 'up' ? kpi.delta >= 0 : kpi.delta <= 0
        return (
          <article className="kpi" key={kpi.id} style={{ animationDelay: `${index * 60}ms` }}>
            <div className="kpi-top">
              <span className="kpi-label">{kpi.label}</span>
              <span className="kpi-index">{String(index + 1).padStart(2, '0')}</span>
            </div>
            <div className="kpi-value">
              <span className="kpi-number">{nf(kpi.value, kpi.precision)}</span>
              <span className="kpi-unit">{kpi.unit}</span>
            </div>
            <div className="kpi-foot">
              <span className={`delta ${good ? 'is-good' : 'is-bad'}`}>
                <svg viewBox="0 0 10 10" width="9" height="9" aria-hidden="true">
                  <path
                    d={kpi.delta >= 0 ? 'M5 1 9 8H1Z' : 'M5 9 1 2h8Z'}
                    fill="currentColor"
                  />
                </svg>
                {pct(kpi.delta)}
              </span>
              <Sparkline values={kpi.spark} />
            </div>
          </article>
        )
      })}
    </section>
  )
}
