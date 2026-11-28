import { useEffect, useRef } from 'react'
import type { EChartsCoreOption } from '../lib/echarts'
import { echarts } from '../lib/echarts'

/**
 * 轻量 ECharts 封装：负责实例生命周期、容器尺寸变化与 option 增量更新。
 * 用 setOption(option, { notMerge: false }) 保留过渡动画，流式数据不会闪。
 */
export function useEChart(option: EChartsCoreOption, onInit?: (chart: echarts.ECharts) => void) {
  const containerRef = useRef<HTMLDivElement>(null)
  const chartRef = useRef<echarts.ECharts | null>(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const chart = echarts.init(el, undefined, { renderer: 'canvas' })
    chartRef.current = chart
    onInit?.(chart)

    const observer = new ResizeObserver(() => chart.resize())
    observer.observe(el)
    return () => {
      observer.disconnect()
      chart.dispose()
      chartRef.current = null
    }
    // onInit 只在挂载时使用一次
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    chartRef.current?.setOption(option, { notMerge: false, lazyUpdate: true })
  }, [option])

  return { containerRef, chartRef }
}
