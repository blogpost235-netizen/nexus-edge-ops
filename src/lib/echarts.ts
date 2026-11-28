import * as echarts from 'echarts/core'
import { BarChart, LineChart, RadarChart } from 'echarts/charts'
import {
  GridComponent,
  LegendComponent,
  MarkLineComponent,
  TooltipComponent,
} from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import type { EChartsCoreOption } from 'echarts/core'

// 按需注册，避免把整个 echarts（约 1MB）打进首屏包
echarts.use([
  LineChart,
  BarChart,
  RadarChart,
  GridComponent,
  TooltipComponent,
  LegendComponent,
  MarkLineComponent,
  CanvasRenderer,
])

export { echarts }
export type { EChartsCoreOption }

export const AXIS_COLOR = 'rgba(140, 170, 210, 0.5)'
export const SPLIT_COLOR = 'rgba(120, 160, 210, 0.09)'

export const tooltipBase = {
  backgroundColor: 'rgba(8, 14, 26, 0.92)',
  borderColor: 'rgba(120, 190, 255, 0.22)',
  borderWidth: 1,
  padding: [8, 12] as [number, number],
  textStyle: { color: '#dbeafe', fontSize: 12 },
  extraCssText: 'backdrop-filter: blur(8px); border-radius: 8px; box-shadow: 0 12px 32px rgba(0,0,0,.45);',
}
