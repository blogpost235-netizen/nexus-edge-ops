import { useState } from 'react'
import type { FeedEvent } from '../types'

interface Props {
  events: FeedEvent[]
}

const SEVERITY_LABEL: Record<FeedEvent['severity'], string> = {
  info: 'INFO',
  warn: 'WARN',
  crit: 'CRIT',
}

const timeOf = (ts: number) =>
  new Date(ts).toLocaleTimeString('en-GB', { hour12: false })

export function FeedPanel({ events }: Props) {
  const [onlyAlerts, setOnlyAlerts] = useState(false)
  const visible = onlyAlerts ? events.filter((event) => event.severity !== 'info') : events
  const alertCount = events.filter((event) => event.severity !== 'info').length

  return (
    <section className="panel panel-feed">
      <header className="panel-head">
        <div className="panel-title">
          <h2>事件流</h2>
          <span className="panel-sub">EVENT STREAM</span>
        </div>
        <div className="panel-actions">
          <button
            type="button"
            className={`filter-btn ${onlyAlerts ? 'is-on' : ''}`}
            onClick={() => setOnlyAlerts((value) => !value)}
            aria-pressed={onlyAlerts}
          >
            告警 {alertCount}
          </button>
        </div>
      </header>

      <ul className="feed-list">
        {visible.map((event) => (
          <li key={event.id} className={`feed-item sev-${event.severity}`}>
            <span className="feed-time mono">{timeOf(event.ts)}</span>
            <span className={`feed-sev sev-${event.severity}`}>{SEVERITY_LABEL[event.severity]}</span>
            <span className="feed-source mono">{event.source}</span>
            <span className="feed-msg">{event.message}</span>
          </li>
        ))}
        {visible.length === 0 && <li className="feed-empty">暂无事件</li>}
      </ul>
    </section>
  )
}
