import type { RegionStat } from '../types'
import { pct } from '../lib/format'

interface Props {
  regions: RegionStat[]
}

export function RegionPanel({ regions }: Props) {
  const max = Math.max(...regions.map((region) => region.share), 1)

  return (
    <section className="panel panel-regions">
      <header className="panel-head">
        <div className="panel-title">
          <h2>区域流量份额</h2>
          <span className="panel-sub">TRAFFIC SHARE</span>
        </div>
        <span className="panel-meta">实时</span>
      </header>

      <ul className="region-list">
        {regions.map((region) => (
          <li key={region.region} className="region-row">
            <div className="region-line">
              <span className="region-name">
                <span className={`region-badge region-${region.region.toLowerCase()}`}>{region.region}</span>
                {region.label}
              </span>
              <span className="region-value mono">
                {region.traffic.toFixed(2)} <em>Tbps</em>
              </span>
            </div>
            <div className="region-track">
              <div className="region-fill" style={{ width: `${(region.share / max) * 100}%` }} />
            </div>
            <div className="region-foot">
              <span className="region-share mono">{region.share.toFixed(1)}%</span>
              <span className={`delta ${region.delta >= 0 ? 'is-good' : 'is-bad'}`}>{pct(region.delta, 2)}</span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
