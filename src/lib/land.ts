import raw from '../data/landPoints.b64?raw'
import { latLonToVec3 } from './geo'

/**
 * 解码预打包的陆地点云。
 * 每个点用 3 字节存储：v = lonIdx * 2048 + latIdx，其中
 *   lonIdx = (lon + 180) * 10 ∈ [0, 3600]
 *   latIdx = (lat + 90) * 10  ∈ [0, 1800]
 * 51,918 个点 → 152KB 二进制 → 203KB base64 文本，首屏解码 < 15ms。
 */
export function decodeLandPoints(radius = 1.002): {
  positions: Float32Array
  latitudes: Float32Array
} {
  const binary = atob(raw.trim())
  const count = Math.floor(binary.length / 3)
  const positions = new Float32Array(count * 3)
  const latitudes = new Float32Array(count)

  for (let i = 0; i < count; i++) {
    const o = i * 3
    const v = binary.charCodeAt(o) | (binary.charCodeAt(o + 1) << 8) | (binary.charCodeAt(o + 2) << 16)
    const lon = Math.floor(v / 2048) / 10 - 180
    const lat = (v % 2048) / 10 - 90
    const [x, y, z] = latLonToVec3(lat, lon, radius)
    positions[o] = x
    positions[o + 1] = y
    positions[o + 2] = z
    latitudes[i] = y
  }

  return { positions, latitudes }
}

export const LAND_POINT_COUNT = Math.floor(atob(raw.trim()).length / 3)
