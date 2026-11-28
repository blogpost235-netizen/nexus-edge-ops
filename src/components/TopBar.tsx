import type { Accent } from '../theme'
import { ACCENTS } from '../theme'

interface Props {
  paused: boolean
  fps: number
  accent: Accent
  time: Date
  onTogglePause: () => void
  onAccentChange: (id: string) => void
  onOpenPalette: () => void
}

const pad = (value: number) => String(value).padStart(2, '0')

export function TopBar({
  paused,
  fps,
  accent,
  time,
  onTogglePause,
  onAccentChange,
  onOpenPalette,
}: Props) {
  const fpsLevel = fps >= 50 ? 'ok' : fps >= 30 ? 'warn' : 'crit'

  return (
    <header className="topbar">
      <div className="brand">
        <svg className="brand-mark" viewBox="0 0 32 32" aria-hidden="true">
          <path d="M16 2.5 27.7 9.2v13.6L16 29.5 4.3 22.8V9.2Z" fill="none" stroke="currentColor" strokeWidth="1.1" />
          <path d="M16 9 22 12.4v7.2L16 23l-6-3.4v-7.2Z" fill="currentColor" opacity="0.16" />
          <circle cx="16" cy="16" r="2.2" fill="currentColor" />
        </svg>
        <div className="brand-text">
          <span className="brand-name">
            NEXUS<span className="brand-dot">.</span>
          </span>
          <span className="brand-sub">EDGE NETWORK OPS</span>
        </div>
      </div>

      <div className="topbar-breadcrumb">
        <span>控制台</span>
        <span className="sep">/</span>
        <span className="active">实时概览</span>
      </div>

      <div className="topbar-right">
        <button
          type="button"
          className={`status-pill ${paused ? 'is-paused' : ''}`}
          onClick={onTogglePause}
          aria-pressed={paused}
          title={paused ? '继续数据流' : '暂停数据流'}
        >
          <span className="status-dot" />
          {paused ? 'PAUSED' : 'LIVE'}
        </button>

        <div className="accent-switch" role="group" aria-label="主题强调色">
          {ACCENTS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`accent-dot ${item.id === accent.id ? 'is-active' : ''}`}
              style={{ background: item.color }}
              onClick={() => onAccentChange(item.id)}
              aria-label={item.label}
              aria-pressed={item.id === accent.id}
            />
          ))}
        </div>

        <div className={`fps-badge fps-${fpsLevel}`} title="实时渲染帧率">
          <span className="fps-num">{fps}</span>
          <span className="fps-unit">FPS</span>
        </div>

        <div className="clock">
          <span className="clock-time">
            {pad(time.getHours())}:{pad(time.getMinutes())}
            <span className="clock-sec">:{pad(time.getSeconds())}</span>
          </span>
          <span className="clock-date">
            {time.getFullYear()}.{pad(time.getMonth() + 1)}.{pad(time.getDate())}
          </span>
        </div>

        <button type="button" className="palette-trigger" onClick={onOpenPalette}>
          <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
            <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <path d="m16 16 4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          <span>搜索 / 命令</span>
          <kbd>Ctrl K</kbd>
        </button>
      </div>
    </header>
  )
}
