import { useEffect, useState } from 'react'

/** 统计真实渲染帧率，用来看 3D 场景的性能开销 */
export function useFps(): number {
  const [fps, setFps] = useState(60)

  useEffect(() => {
    let frames = 0
    let last = performance.now()
    let raf = 0

    const loop = (now: number) => {
      frames += 1
      const elapsed = now - last
      if (elapsed >= 1000) {
        setFps(Math.round((frames * 1000) / elapsed))
        frames = 0
        last = now
      }
      raf = requestAnimationFrame(loop)
    }

    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])

  return fps
}

/** 每秒刷新的时钟，单独抽出来避免整页重渲染 */
export function useClock(): Date {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])
  return now
}

/** 监听一个媒体查询 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const mql = window.matchMedia(query)
    const handler = (event: MediaQueryListEvent) => setMatches(event.matches)
    mql.addEventListener('change', handler)
    return () => mql.removeEventListener('change', handler)
  }, [query])
  return matches
}
