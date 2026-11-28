import { describe, expect, it } from 'vitest'
import { greatCircleArc, latLonToVec3 } from './geo'

describe('latLonToVec3', () => {
  it('把经纬度映射到指定半径的球面', () => {
    const [x, y, z] = latLonToVec3(31.23, 121.47, 2)
    expect(Math.hypot(x, y, z)).toBeCloseTo(2, 6)
  })

  it('赤道 0 度指向 +X，北极指向 +Y', () => {
    expect(latLonToVec3(0, 0)).toEqual([1, 0, 0])
    expect(latLonToVec3(90, 0)[1]).toBeCloseTo(1, 6)
  })
})

describe('greatCircleArc', () => {
  const a = latLonToVec3(31.23, 121.47)
  const b = latLonToVec3(-23.55, -46.63)

  it('首尾点严格落在两端', () => {
    const arc = greatCircleArc(a, b, 64, 0.2)
    expect(arc).toHaveLength(65)
    arc[0].forEach((value, index) => expect(value).toBeCloseTo(a[index], 5))
    arc[64].forEach((value, index) => expect(value).toBeCloseTo(b[index], 5))
  })

  it('弧线抬升后始终位于地表之外', () => {
    const arc = greatCircleArc(a, b, 64, 0.2)
    for (const point of arc) {
      expect(Math.hypot(...point)).toBeGreaterThanOrEqual(0.999)
    }
    const middle = arc[32]
    expect(Math.hypot(...middle)).toBeGreaterThan(1.15)
  })

  it('抬升为 0 时退化为球面大圆', () => {
    const arc = greatCircleArc(a, b, 32, 0)
    for (const point of arc) {
      expect(Math.hypot(...point)).toBeCloseTo(1, 6)
    }
  })
})
