/**
 * 预生成「陆地采样点」数据。
 *
 * 思路：用 Fibonacci 球面均匀采样点，再用 world-atlas 的 110m 陆地多边形做
 * 点在多边形内判定，只保留落在陆地上的点。结果写进 src/data/landPoints.b64，
 * 运行时直接读静态数据，浏览器里不需要任何 GIS 依赖，首屏零计算。
 *
 * 用法：node scripts/generate-land-points.mjs
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { feature } from 'topojson-client'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = resolve(__dirname, '..')

const TOPO = resolve(root, 'node_modules/world-atlas/countries-110m.json')
const OUT = resolve(root, 'src/data/landPoints.b64')
const SAMPLES = 180_000

const topo = JSON.parse(readFileSync(TOPO, 'utf8'))
const land = feature(topo, topo.objects.land)
const landParts = (land.type === 'FeatureCollection' ? land.features : [land]).flatMap(
  (f) => (f.geometry.type === 'MultiPolygon' ? f.geometry.coordinates : [f.geometry.coordinates]),
)

/** 多边形（不含洞）射线法判定 */
function inRing([x, y], ring) {
  let inside = false
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i]
    const [xj, yj] = ring[j]
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) {
      inside = !inside
    }
  }
  return inside
}

function bboxOf(ring) {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity
  for (const [x, y] of ring) {
    if (x < minX) minX = x
    if (x > maxX) maxX = x
    if (y < minY) minY = y
    if (y > maxY) maxY = y
  }
  return { minX, minY, maxX, maxY }
}

const polygons = []
for (const poly of landParts) {
  const rings = poly.map((ring) => ({ ring, bbox: bboxOf(ring) }))
  const outer = rings[0]
  polygons.push({
    outer: outer.ring,
    bbox: outer.bbox,
    holes: rings.slice(1).map((r) => ({ ring: r.ring, bbox: r.bbox })),
  })
}

function isLand([lon, lat]) {
  for (const p of polygons) {
    const b = p.bbox
    if (lon < b.minX || lon > b.maxX || lat < b.minY || lat > b.maxY) continue
    if (!inRing([lon, lat], p.outer)) continue
    let inHole = false
    for (const h of p.holes) {
      const hb = h.bbox
      if (lon < hb.minX || lon > hb.maxX || lat < hb.minY || lat > hb.maxY) continue
      if (inRing([lon, lat], h.ring)) { inHole = true; break }
    }
    if (!inHole) return true
  }
  return false
}

const GOLDEN = Math.PI * (3 - Math.sqrt(5))
const points = []
for (let i = 0; i < SAMPLES; i++) {
  const y = 1 - (i / (SAMPLES - 1)) * 2
  const r = Math.sqrt(Math.max(0, 1 - y * y))
  const theta = GOLDEN * i
  const z = Math.cos(theta) * r
  const x = Math.sin(theta) * r
  const lon = Math.atan2(z, x) * (180 / Math.PI)
  const lat = Math.asin(y) * (180 / Math.PI)
  if (isLand([lon, lat])) points.push([lon, lat])
}

// 量化到 0.1°（lon 0..3600 / lat 0..1800），再压成 3 字节/点的 base64
// 52k 个点从 628KB JSON 压到约 210KB 文本，运行时一次性解码。
const buf = new Uint8Array(points.length * 3)
points.forEach(([lon, lat], i) => {
  const lonI = Math.round((lon + 180) * 10)
  const latI = Math.round((lat + 90) * 10)
  const v = lonI * 2048 + latI // < 2^23
  buf[i * 3] = v & 0xff
  buf[i * 3 + 1] = (v >> 8) & 0xff
  buf[i * 3 + 2] = (v >> 16) & 0xff
})

mkdirSync(dirname(OUT), { recursive: true })
writeFileSync(OUT, Buffer.from(buf).toString('base64'))
console.log(`land points: ${points.length} / ${SAMPLES} -> ${OUT} (${(buf.length / 1024).toFixed(0)}KB binary)`)
