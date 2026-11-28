export type Vec3 = [number, number, number]

const DEG = Math.PI / 180

/**
 * 经纬度 → 单位球面坐标。
 * lon = 0 指向 +X，lon = 90 指向 +Z，北极在 +Y。
 */
export function latLonToVec3(lat: number, lon: number, radius = 1): Vec3 {
  const phi = lat * DEG
  const theta = lon * DEG
  const cosPhi = Math.cos(phi)
  return [radius * cosPhi * Math.cos(theta), radius * Math.sin(phi), radius * cosPhi * Math.sin(theta)]
}

function cross(a: Vec3, b: Vec3): Vec3 {
  return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
}

function normalize(v: Vec3): Vec3 {
  const len = Math.hypot(v[0], v[1], v[2]) || 1
  return [v[0] / len, v[1] / len, v[2] / len]
}

/**
 * 大圆航线弧：两端点做球面插值，再按 sin 曲线抬升，形成贴着地表飞行的弧。
 * 比二次贝塞尔更贴近真实航路，且两端严格落在节点位置上。
 */
export function greatCircleArc(a: Vec3, b: Vec3, segments = 72, lift = 0.24): Vec3[] {
  const na = normalize(a)
  const nb = normalize(b)
  const dot = Math.max(-1, Math.min(1, na[0] * nb[0] + na[1] * nb[1] + na[2] * nb[2]))
  const angle = Math.acos(dot)
  const sin = Math.sin(angle) || 1e-6
  const out: Vec3[] = []

  for (let i = 0; i <= segments; i++) {
    const t = i / segments
    const k1 = Math.sin((1 - t) * angle) / sin
    const k2 = Math.sin(t * angle) / sin
    const v = normalize([
      na[0] * k1 + nb[0] * k2,
      na[1] * k1 + nb[1] * k2,
      na[2] * k1 + nb[2] * k2,
    ])
    const radius = 1 + lift * Math.sin(Math.PI * t)
    out.push([v[0] * radius, v[1] * radius, v[2] * radius])
  }
  return out
}

/** 点到球面点之间的最短弧长（弧度），用于判断弧线亮度衰减 */
export function angularDistance(a: Vec3, b: Vec3): number {
  const dot = Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]))
  return Math.acos(dot)
}

export function midpoint(a: Vec3, b: Vec3): Vec3 {
  const c = cross(a, b)
  const axis = normalize(c)
  return axis
}
