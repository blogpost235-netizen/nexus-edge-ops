import { useMemo } from 'react'
import { AXIS_COLOR, SPLIT_COLOR, tooltipBase } from '../lib/echarts'
import type { EChartsCoreOption } from '../lib/echarts'
import { useEChart } from '../hooks/useEChart'
import type { Accent } from '../theme'
import type { RangeKey, Series } from '../types'
import { RANGE_CONFIG } from '../data/network'

interface Props {
  series: Series
  range: RangeKey
  accent: Accent
  paused: boolean
  onRangeChange: (range: RangeKey) => void
}

const RANGES: RangeKey[] = ['1H', '24H', '7D']

function labelOf(ts: number, range: RangeKey): string {
  const d = new Date(ts)
  const mm = String(d.getMinutes()).padStart(2, '0')
  const hh = String(d.getHours()).padStart(2, '0')
  if (range === '7D') return `${d.getMonth() + 1}/${d.getDate()}`
  return `${hh}:${mm}`
}

export function TrendPanel({ series, range, accent, paused, onRangeChange }: Props) {
  const option = useMemo<EChartsCoreOption>(() => {
    const labels = series.t.map((ts) => labelOf(ts, range))
    const avg = series.throughput.reduce((acc, v) => acc + v, 0) / Math.max(1, series.throughput.length)

    return {
      animation: true,
      animationDuration: 300,
      animationDurationUpdate: 260,
      grid: { left: 48, right: 46, top: 24, bottom: 24 },
      tooltip: {
        ...tooltipBase,
        trigger: 'axis',
        axisPointer: { type: 'line', lineStyle: { color: 'rgba(120,190,255,0.3)', width: 1 } },
        formatter: (params: unknown) => {
          const list = params as { axisValue: string; seriesName: string; value: number; color: string }[]
          const head = `<div style="font-size:11px;color:#8fa6c4;margin-bottom:4px">${list[0]?.axisValue ?? ''}</div>`
          const rows = list
            .map(
              (item) =>
                `<div style="display:flex;justify-content:space-between;gap:18px;line-height:1.7">
                   <span style="color:${item.color}">● ${item.seriesName}</span>
                   <b style="font-family:ui-monospace,monospace">${item.value}${item.seriesName === '吞吐' ? ' Tbps' : ' ms'}</b>
                 </div>`,
            )
            .join('')
          return head + rows
        },
      },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: labels,
        axisLine: { lineStyle: { color: SPLIT_COLOR } },
        axisTick: { show: false },
        axisLabel: {
          color: AXIS_COLOR,
          fontSize: 10,
          interval: Math.max(1, Math.floor(labels.length / 7)),
          margin: 10,
        },
      },
      yAxis: [
        {
          type: 'value',
          name: 'Tbps',
          nameTextStyle: { color: AXIS_COLOR, fontSize: 10, padding: [0, 0, 4, -6] },
          scale: true,
          axisLabel: { color: AXIS_COLOR, fontSize: 10 },
          splitLine: { lineStyle: { color: SPLIT_COLOR, type: 'dashed' } },
          axisLine: { show: false },
          axisTick: { show: false },
        },
        {
          type: 'value',
          name: 'ms',
          scale: true,
          nameTextStyle: { color: AXIS_COLOR, fontSize: 10 },
          axisLabel: { color: AXIS_COLOR, fontSize: 10 },
          splitLine: { show: false },
          axisLine: { show: false },
          axisTick: { show: false },
        },
      ],
      series: [
        {
          name: '吞吐',
          type: 'line',
          smooth: 0.35,
          symbol: 'none',
          data: series.throughput,
          lineStyle: { width: 2, color: accent.color, shadowColor: accent.color, shadowBlur: 12 },
          itemStyle: { color: accent.color },
          areaStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                { offset: 0, color: `rgba(${accent.rgb}, 0.34)` },
                { offset: 1, color: `rgba(${accent.rgb}, 0.01)` },
              ],
            },
          },
          markLine: {
            silent: true,
            symbol: 'none',
            lineStyle: { color: `rgba(${accent.rgb}, 0.35)`, type: 'dashed', width: 1 },
            label: {
              formatter: `AVG ${avg.toFixed(2)}`,
              color: AXIS_COLOR,
              fontSize: 10,
              position: 'insideEndTop',
            },
            data: [{ yAxis: Number(avg.toFixed(2)) }],
          },
        },
        {
          name: 'P95 延迟',
          type: 'line',
          yAxisIndex: 1,
          smooth: 0.3,
          symbol: 'none',
          data: series.latency,
          lineStyle: { width: 1.4, color: '#a78bfa', type: 'dotted' },
          itemStyle: { color: '#a78bfa' },
        },
      ],
    }
  }, [series, range, accent])

  const { containerRef } = useEChart(option)

  return (
    <section className="panel panel-trend">
      <header className="panel-head">
        <div className="panel-title">
          <h2>流量与延迟趋势</h2>
          <span className="panel-sub">THROUGHPUT / P95 LATENCY · {RANGE_CONFIG[range].label}</span>
        </div>
        <div className="panel-actions">
          {paused && <span className="chip chip-warn">已暂停</span>}
          <div className="segmented" role="group" aria-label="时间范围">
            {RANGES.map((item) => (
              <button
                key={item}
                type="button"
                className={item === range ? 'is-active' : ''}
                onClick={() => onRangeChange(item)}
                aria-pressed={item === range}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </header>
      <div className="chart chart-trend" ref={containerRef} />
    </section>
  )
}
