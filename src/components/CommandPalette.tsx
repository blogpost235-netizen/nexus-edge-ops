import { useEffect, useMemo, useRef, useState } from 'react'
import type { KeyboardEvent as ReactKeyboardEvent } from 'react'

export interface PaletteAction {
  id: string
  label: string
  group: string
  hint?: string
  keywords?: string
  run: () => void
}

interface Props {
  open: boolean
  actions: PaletteAction[]
  onClose: () => void
}

export function CommandPalette({ open, actions, onClose }: Props) {
  if (!open) return null
  return <PaletteDialog actions={actions} onClose={onClose} />
}

/** 每次打开都重新挂载，query / index 自然重置，不需要在 effect 里 setState */
function PaletteDialog({ actions, onClose }: { actions: PaletteAction[]; onClose: () => void }) {
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(0)
  const listRef = useRef<HTMLUListElement>(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return actions
    return actions.filter((action) =>
      `${action.label} ${action.group} ${action.keywords ?? ''}`.toLowerCase().includes(q),
    )
  }, [actions, query])

  const grouped = useMemo(() => {
    const map = new Map<string, PaletteAction[]>()
    for (const action of filtered) {
      const list = map.get(action.group) ?? []
      list.push(action)
      map.set(action.group, list)
    }
    return [...map.entries()]
  }, [filtered])

  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLElement>('[data-active="true"]')
    el?.scrollIntoView({ block: 'nearest' })
  }, [index])

  const run = (action: PaletteAction) => {
    action.run()
    onClose()
  }

  const onKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setIndex((value) => (filtered.length === 0 ? 0 : (value + 1) % filtered.length))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setIndex((value) => (filtered.length === 0 ? 0 : (value - 1 + filtered.length) % filtered.length))
    } else if (event.key === 'Enter') {
      event.preventDefault()
      const action = filtered[index]
      if (action) run(action)
    } else if (event.key === 'Escape') {
      event.preventDefault()
      onClose()
    }
  }

  let flatIndex = -1

  return (
    <div className="palette-backdrop" onMouseDown={onClose}>
      <div
        className="palette"
        role="dialog"
        aria-modal="true"
        aria-label="命令面板"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="palette-input-row">
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
            <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <path d="m16 16 4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          <input
            autoFocus
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setIndex(0)
            }}
            onKeyDown={onKeyDown}
            placeholder="搜索节点、切换主题、调整时间范围…"
            aria-label="命令搜索"
          />
          <kbd>ESC</kbd>
        </div>

        <ul className="palette-list" ref={listRef}>
          {grouped.map(([group, items]) => (
            <li key={group} className="palette-group">
              <span className="palette-group-label">{group}</span>
              <ul>
                {items.map((action) => {
                  flatIndex += 1
                  const active = flatIndex === index
                  return (
                    <li key={action.id}>
                      <button
                        type="button"
                        className={`palette-item ${active ? 'is-active' : ''}`}
                        data-active={active}
                        onMouseEnter={() => setIndex(filtered.indexOf(action))}
                        onClick={() => run(action)}
                      >
                        <span>{action.label}</span>
                        {action.hint && <kbd>{action.hint}</kbd>}
                      </button>
                    </li>
                  )
                })}
              </ul>
            </li>
          ))}
          {filtered.length === 0 && <li className="palette-empty">没有匹配的命令</li>}
        </ul>

        <div className="palette-foot">
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> 选择
          </span>
          <span>
            <kbd>↵</kbd> 执行
          </span>
          <span className="palette-brand">NEXUS COMMAND</span>
        </div>
      </div>
    </div>
  )
}
