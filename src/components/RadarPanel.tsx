import { useMemo } from 'react'
import { SPLIT_COLOR, tooltipBase } from '../lib/echarts'
import type { EChartsCoreOption } from '../lib/echarts'
import { useEChart } from '../hooks/useEChart'
import type { NodeStat, RegionStat } from '../types'

interface Props {
  nodes: NodeStat[]
  regions: RegionStat[]
}

const REGION_SERIES = [
  { key: 'APAC', name: '亚太', color: '#38e1ff' },
  { key: 'EMEA', name: '欧中非', color: '#a78bfa' },
  { key: 'AMER', name: '美洲', color: '#34d399' },
]

const clampScore = (value: number) => Math.max(18, Math.min(100, value))

export function RadarPanel({ nodes, regions }: Props) {
  const data = useMemo(() => {
    const items = REGION_SERIES.map((series) => {
      const regionNodes = nodes.filter((node) => node.region === series.key)
      const region = regions.find((item) => item.region === series.key)
      const avgLatency = regionNodes.reduce((acc, n) => acc + n.latency, 0) / Math.max(1, regionNodes.length)
      const avgLoad = regionNodes.reduce((acc, n) => acc + n.load, 0) / Math.max(1, regionNodes.length)
      const value = [
        clampScore(112 - avgLatency * 1.9),
        clampScore(118 - avgLoad),
        clampScore((region?.share ?? 30) * 2.6),
        clampScore(100 - Math.abs(region?.delta ?? 0) * 9),
        clampScore(regionNodes.length * 22 + 10),
      ]
      return { name: series.name, value, color: series.color }
    })
    return items
  }, [nodes, regions])

  const option = useMemo<EChartsCoreOption>(
    () => ({
      animationDurationUpdate: 400,
      tooltip: { ...tooltipBase, trigger: 'item' },
      radar: {
        center: ['50%', '52%'],
        radius: '64%',
        indicator: [
          { name: '时延', max: 100 },
          { name: '负载余量', max: 100 },
          { name: '流量', max: 100 },
          { name: '稳定度', max: 100 },
          { name: '覆盖', max: 100 },
        ],
        axisName: { color: '#8fa6c4', fontSize: 10 },
        splitNumber: 4,
        splitLine: { lineStyle: { color: SPLIT_COLOR } },
        splitArea: { areaStyle: { color: ['rgba(255,255,255,0.012)', 'rgba(255,255,255,0.032)'] } },
        axisLine: { lineStyle: { color: SPLIT_COLOR } },
      },
      series: [
        {
          type: 'radar',
          symbolSize: 3,
          emphasis: { focus: 'series' },
          data: data.map((item) => ({
            name: item.name,
            value: item.value.map((v) => Number(v.toFixed(1))),
            lineStyle: { width: 1.6, color: item.color },
            itemStyle: { color: item.color },
            areaStyle: { color: `${item.color}22` },
          })),
        },
      ],
    }),
    [data],
  )

  const { containerRef } = useEChart(option)

  return (
    <section className="panel panel-radar">
      <header className="panel-head">
        <div className="panel-title">
          <h2>区域质量雷达</h2>
          <span className="panel-sub">REGION QUALITY</span>
        </div>
        <span className="panel-meta">0-100</span>
      </header>
      <div className="chart chart-radar" ref={containerRef} />
      <ul className="radar-legend">
        {data.map((item) => (
          <li key={item.name}>
            <span className="legend-dot" style={{ background: item.color }} />
            {item.name}
          </li>
        ))}
      </ul>
    </section>
  )
}
