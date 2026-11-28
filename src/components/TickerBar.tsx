import type { FeedEvent } from '../types'
import { clock } from '../lib/format'

interface Props {
  events: FeedEvent[]
  throughput: number
}

export function TickerBar({ events, throughput }: Props) {
  const items = [
    `骨干总吞吐 ${throughput.toFixed(2)} Tbps`,
    ...events.slice(0, 8).map((event) => `${clock(event.ts)}  ${event.source}  ${event.message}`),
  ]

  return (
    <footer className="tickerbar" aria-label="实时摘要">
      <span className="ticker-label">
        <span className="badge-dot" />
        STREAM
      </span>
      <div className="ticker-viewport">
        <div className="ticker-track">
          {[0, 1].map((copy) => (
            <div className="ticker-group" key={copy} aria-hidden={copy === 1}>
              {items.map((item, index) => (
                <span className="ticker-item" key={`${copy}-${index}`}>
                  <span className="ticker-sep">◆</span>
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </footer>
  )
}
