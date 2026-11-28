# NEXUS · 全球边缘网络实时可视化控制台

> Three.js 点阵地球 + ECharts 实时图表 + 自研数据引擎，一个「能跑、能讲、有取舍」的前端大屏作品集项目。

![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-WebGL-000000?logo=three.js&logoColor=white)
![ECharts](https://img.shields.io/badge/ECharts-6-aa344d)
![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
![Tests](https://img.shields.io/badge/tests-12%20passed-34d399)
![License](https://img.shields.io/badge/license-MIT-38e1ff)

![NEXUS 主界面](docs/dashboard.png)

## 在线预览

- 在线演示：**https://blogpost235-netizen.github.io/nexus-edge-ops/**
- 源码：https://github.com/blogpost235-netizen/nexus-edge-ops
- 交互提示：**拖动**旋转地球 · **滚轮**缩放 · **悬停**节点看时延/负载 · **点击**节点聚焦链路 · `Ctrl/⌘ + K` 打开命令面板 · `空格` 暂停数据流

## 为什么做这个项目

找实习时发现「有项目」比「有课程作业」加分得多，而多数前端项目停在 CRUD。这个项目想把三件事讲清楚：

1. **可视化深度**：WebGL、GLSL、球面几何，而不是套一个图表库了事；
2. **工程完整度**：TypeScript strict、单元测试、CI/CD、性能预算、无障碍与响应式；
3. **产品完成度**：有交互闭环、有空态、有快捷键、有失败兜底，而不是静态截图。

## 功能一览

| 模块 | 说明 |
| --- | --- |
| 3D 点阵地球 | 51,918 个陆地点、12 个边缘节点、20 条大圆链路、沿链路飞行的流量粒子 |
| 地球交互 | 拖拽旋转（带惯性）、滚轮缩放、悬停节点浮层、点击聚焦（弧线高亮 + 其余变暗 + 链路榜联动） |
| 实时数据流 | 每 900ms 一个 tick，KPI、趋势、区域份额、质量雷达、事件流全部由同一套数据推导 |
| 时间范围 | 1H / 24H / 7D 三档粒度，各自独立环形缓冲 |
| 命令面板 | `Ctrl/⌘ + K` 或 `/` 唤起，可搜索节点、切主题、切时间范围，支持 ↑↓ ↵ 键盘操作 |
| 主题 | 冰蓝 / 电紫 / 荧光绿三套强调色，通过 CSS 变量下发，图表同步换色 |
| 工程细节 | FPS 徽章、暂停/继续、事件过滤、响应式断点、`prefers-reduced-motion` 降级 |

| 聚焦节点 | 命令面板 |
| --- | --- |
| ![聚焦上海](docs/focus.png) | ![命令面板](docs/palette.png) |

<p align="center">
  <img src="docs/mobile.png" alt="移动端布局" width="300" />
</p>

## 技术实现

### 1. 点阵地球：数据在构建期算完，运行时零 GIS 依赖

- `scripts/generate-land-points.mjs` 用 `world-atlas` 的 110m 陆地多边形，对 **Fibonacci 球面均匀采样**的 18 万个点做「点在多边形内」判定（先按多边形包围盒预筛，再射线法），保留 51,918 个陆地点；
- 每个点按 0.1° 量化成 `lonIdx * 2048 + latIdx`，用 **3 字节/点**打包成 base64：628KB 的 JSON 变成 **152KB 二进制 / 203KB 文本**，浏览器解码耗时 < 15ms；
- 自定义 `ShaderMaterial`：`gl_PointSize` 随深度衰减、`gl_PointCoord` 画圆形点、节点附近按距离做热力提亮；
- 半径 0.992 的实心球负责**深度遮挡**，保证背面的点和弧线不会透出来；
- 光晕用两层径向渐变 `Sprite` + 一层菲涅尔边缘光，避免球壳出现硬边。

> 相关代码：[GlobeEngine.ts](src/globe/GlobeEngine.ts) · [generate-land-points.mjs](scripts/generate-land-points.mjs) · [land.ts](src/lib/land.ts)

### 2. 大圆航线与飞行粒子

球面 `slerp` 插值 + `sin` 抬升生成弧线，两端严格落在节点坐标上；顶点色从青到紫渐变并在两端淡出，配合 `AdditiveBlending` 形成辉光；每帧按参数 `t` 在弧线上插值出粒子位置（一个 `BufferGeometry` 批量更新，20 条链路只有 1 次 draw call）。聚焦时逐条调整 `material.opacity`。

> 相关代码：[geo.ts](src/lib/geo.ts) · [GlobeEngine.ts](src/globe/GlobeEngine.ts)

### 3. 数据引擎：数字之间必须自洽

- `mulberry32` 确定性随机数 + 向均值回归的随机游走，保证刷新后趋势形状稳定、可复现；
- **自下而上推导**：20 条链路流量 → 按两端各分摊一半得到节点流量 → 汇总成区域流量与占比，全球吞吐 = 链路总和。切换/聚焦任何视图，数字都对得上；
- 三档时间粒度各有独立环形缓冲，live tick 按粒度写入，最大长度固定；
- 单例 store + `useSyncExternalStore`，切范围/聚焦只做局部 patch，不重算整表；
- 数据层不依赖 React，可以在 Node 里直接实例化做单测。

> 相关代码：[network.ts](src/data/network.ts) · [network.test.ts](src/data/network.test.ts)

### 4. 图表：按需注册 + 增量更新

ECharts 只注册用到的 `Line / Bar / Radar` 与 `Grid / Tooltip / Legend / MarkLine`，避免整包进首屏；`useEChart` 统一处理实例生命周期、`ResizeObserver` 和 `setOption(option, { notMerge: false })`——流式数据更新时保留过渡动画，不会闪。

> 相关代码：[echarts.ts](src/lib/echarts.ts) · [useEChart.ts](src/hooks/useEChart.ts)

### 5. 工程化

- TypeScript `strict` + `noUnusedLocals`，oxlint **0 warning**；
- Vitest 覆盖几何计算、数据不变量（链路值边界、事件上限、时间粒度）和点云解码；
- **three.js 走动态 `import()` 单独分包**，首屏 JS 从 1.57MB 降到 819KB（gzip 271KB）；
- 一条命令发布到 GitHub Pages（`pnpm deploy`），产物用相对路径，放在任意子路径下都能跑。

## 构建产物

| 产物 | 体积 | gzip |
| --- | --- | --- |
| `index-*.js`（React + ECharts + UI） | 818.6 kB | 270.9 kB |
| `GlobeEngine-*.js`（three.js，异步加载） | 761.7 kB | 283.8 kB |
| `index-*.css` | 25.5 kB | 7.9 kB |

在本机 Chrome（GPU 加速）下，地球 + 全部图表的渲染稳定在 120+ FPS，界面右上角的 FPS 徽章是实时测量值。

## 目录结构

```
.
├── scripts/
│   ├── generate-land-points.mjs   # 构建期：陆地点云预生成
│   ├── deploy.mjs                 # 构建并发布 dist 到 gh-pages
│   └── screenshot.mjs             # 用本机 Chrome 生成 README 截图
├── src/
│   ├── components/                # 顶栏、KPI、地球面板、图表面板、事件流、命令面板…
│   ├── data/
│   │   ├── hubs.ts                # 12 个节点 + 20 条链路的静态定义
│   │   ├── network.ts             # 数据模拟引擎（可单测）
│   │   └── landPoints.b64         # 51,918 个陆地点（152KB 二进制）
│   ├── globe/GlobeEngine.ts       # three.js 场景、着色器、交互、销毁
│   ├── hooks/                     # useEChart / useFps / useClock
│   ├── lib/                       # 地理计算、点云解码、格式化、echarts 注册
│   ├── styles/                    # 设计令牌 + 全局样式
│   └── App.tsx
└── docs/                          # README 截图
```

## 本地运行

```bash
pnpm install
pnpm dev          # http://localhost:5173
pnpm test         # 12 个单元测试
pnpm build        # 类型检查 + 生产构建（tsc -b && vite build）
pnpm lint         # oxlint
pnpm gen:land     # 需要改地图数据时重新生成点云
pnpm deploy       # 构建并发布到 gh-pages（需 GITHUB_TOKEN 或已登录的 git 凭据）
```

> 截图脚本依赖本机 Chrome：`node scripts/screenshot.mjs`（先 `pnpm dev`），可用 `CHROME_PATH` 指定浏览器路径。

## 部署

演示站发布在 **gh-pages** 分支，`pnpm deploy` 会构建、把 `dist` 提交到该分支并强制推送：

```bash
GITHUB_TOKEN=ghp_xxx pnpm deploy
```

首次使用需要在仓库 **Settings → Pages → Build and deployment** 里把 Source 选为 **Deploy from a branch → gh-pages / (root)**；之后每次 `pnpm deploy` 都会覆盖更新。

`vite.config.ts` 里的 `base: './'` 让产物使用相对路径，因此项目放在 `https://<user>.github.io/<repo>/` 这种子路径下也能正常加载资源。

> 如果想要「push 即部署」的 CI，可以把 `deploy.mjs` 里的构建步骤搬到 GitHub Actions（需要 token 具备 `workflow` 权限）；这属于可选增强，当前方案不依赖任何 Actions 权限。

## 可继续深化

- 接入真实 WebSocket / SSE 数据源替换模拟引擎；
- 用 `InstancedMesh` + 自定义卷积核把链路换成 GPU 端流动的粒子带；
- 地球下钻：点击国家 → 网络拓扑视图；
- 用 `@react-three/fiber` 重写场景，对比命令式与声明式的取舍；
- 接入 GitHub Actions，实现 push 即部署。

## 简历里可以这样写

> - 独立完成 3D 数据可视化控制台（React 19 + TypeScript + Three.js + ECharts），用 WebGL 渲染 5.1 万个陆地点与 20 条大圆航线，支持拖拽/缩放/聚焦联动，交互帧率稳定 120+ FPS。
> - 设计构建期数据预生成方案：将世界地图解析为陆地点云并量化打包，资源从 628KB 降至 152KB，运行时零 GIS 依赖，解码耗时 < 15ms。
> - 自研可测试的数据模拟引擎（确定性随机数 + 均值回归），KPI 由底层链路流量自下而上推导；配套 Vitest 单测、oxlint 与一键 Pages 发布脚本。

## License

[MIT](LICENSE)
