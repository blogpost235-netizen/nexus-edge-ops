import * as THREE from 'three'
import { HUBS, ROUTES, HUB_MAP } from '../data/hubs'
import { decodeLandPoints } from '../lib/land'
import { greatCircleArc, latLonToVec3 } from '../lib/geo'
import type { Hub, RouteStat } from '../types'

interface EngineOptions {
  onHover?: (hub: Hub | null, point: { x: number; y: number } | null) => void
  onSelect?: (hub: Hub) => void
}

const LAND_VERT = /* glsl */ `
  uniform float uSize;
  uniform float uPixelRatio;
  uniform vec3 uHubs[12];
  uniform float uWeights[12];
  varying float vHeat;

  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;

    float heat = 0.0;
    for (int i = 0; i < 12; i++) {
      float d = distance(position, uHubs[i]);
      heat += uWeights[i] * smoothstep(0.32, 0.0, d);
    }
    vHeat = clamp(heat, 0.0, 1.0);

    float size = uSize * (1.0 + vHeat * 1.1);
    gl_PointSize = size * uPixelRatio * (2.4 / max(0.4, -mv.z));
  }
`

const LAND_FRAG = /* glsl */ `
  uniform vec3 uColorCool;
  uniform vec3 uColorHot;
  varying float vHeat;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float alpha = smoothstep(0.5, 0.1, d);
    vec3 color = mix(uColorCool, uColorHot, vHeat);
    gl_FragColor = vec4(color, alpha * (0.55 + vHeat * 0.45));
  }
`

const ATMOS_VERT = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vView = mv.xyz;
    gl_Position = projectionMatrix * mv;
  }
`

const ATMOS_FRAG = /* glsl */ `
  uniform vec3 uColor;
  uniform float uIntensity;
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    float facing = abs(dot(normalize(vNormal), normalize(vView)));
    float rim = pow(1.0 - facing, 3.2);
    gl_FragColor = vec4(uColor, rim * uIntensity);
  }
`

const STAR_VERT = /* glsl */ `
  attribute float aSize;
  attribute float aPhase;
  uniform float uTime;
  uniform float uPixelRatio;
  varying float vAlpha;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = aSize * uPixelRatio;
    vAlpha = 0.25 + 0.55 * (0.5 + 0.5 * sin(uTime * 0.6 + aPhase));
  }
`

const STAR_FRAG = /* glsl */ `
  varying float vAlpha;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    if (length(c) > 0.5) discard;
    gl_FragColor = vec4(vec3(0.78, 0.88, 1.0), vAlpha * 0.8);
  }
`

function glowTexture(): THREE.Texture {
  const size = 128
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')!
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  gradient.addColorStop(0, 'rgba(255,255,255,1)')
  gradient.addColorStop(0.25, 'rgba(190,240,255,0.85)')
  gradient.addColorStop(0.55, 'rgba(90,200,255,0.25)')
  gradient.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, size, size)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

interface RouteObject {
  stat: RouteStat
  line: THREE.Line<THREE.BufferGeometry, THREE.LineBasicMaterial>
  points: Float32Array
  offset: number
  speed: number
}

export class GlobeEngine {
  private canvas: HTMLCanvasElement
  private options: EngineOptions
  private renderer: THREE.WebGLRenderer
  private scene: THREE.Scene
  private camera: THREE.PerspectiveCamera
  private group: THREE.Group
  private landMaterial: THREE.ShaderMaterial
  private atmosphereMaterial: THREE.ShaderMaterial
  private starMaterial: THREE.ShaderMaterial
  private routes: RouteObject[] = []
  private pulses: THREE.Points
  private pulsePositions: Float32Array
  private markers: THREE.Points
  private markerMaterial: THREE.PointsMaterial
  private hubVectors = new Map<string, THREE.Vector3>()
  private disposables: { dispose: () => void }[] = []
  private frame = 0
  private lastFrame = performance.now()
  private elapsed = 0
  private ro: ResizeObserver
  private disposed = false

  private rotation = { x: 0.15, y: -0.26 }
  private velocity = { x: 0, y: 0 }
  private dragging = false
  private pointerDownAt = { x: 0, y: 0, moved: 0 }
  private hovered: Hub | null = null
  private focus: string | null = null
  private autoRotate = true
  private reducedMotion = false

  constructor(canvas: HTMLCanvasElement, options: EngineOptions = {}) {
    this.canvas = canvas
    this.options = options
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    })
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    this.renderer.setClearColor(0x000000, 0)

    this.scene = new THREE.Scene()
    this.camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100)
    this.camera.position.set(0, 0.32, 2.92)
    this.camera.lookAt(0, 0, 0)

    this.group = new THREE.Group()
    this.group.rotation.set(this.rotation.x, this.rotation.y, 0)
    this.scene.add(this.group)

    // 节点在球面上的位置，弧线、拾取、悬停都会用到，先建好
    HUBS.forEach((hub) => {
      this.hubVectors.set(hub.id, new THREE.Vector3(...latLonToVec3(hub.lat, hub.lon, 1.004)))
    })

    // 1. 点阵地球 ------------------------------------------------------------
    const { positions } = decodeLandPoints(1.001)
    const landGeo = new THREE.BufferGeometry()
    landGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))

    this.landMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uSize: { value: 2.35 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
        uColorCool: { value: new THREE.Color('#2b6f9c') },
        uColorHot: { value: new THREE.Color('#8ff3ff') },
        uHubs: { value: HUBS.map((hub) => new THREE.Vector3(...latLonToVec3(hub.lat, hub.lon, 1.001))) },
        uWeights: { value: HUBS.map((hub) => 0.16 + hub.weight * 0.16) },
      },
      vertexShader: LAND_VERT,
      fragmentShader: LAND_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
    const land = new THREE.Points(landGeo, this.landMaterial)
    this.group.add(land)
    this.disposables.push(landGeo, this.landMaterial)

    // 2. 实心球体：遮挡背面点阵与弧线 ---------------------------------------
    const coreGeo = new THREE.SphereGeometry(0.992, 64, 64)
    const coreMat = new THREE.MeshBasicMaterial({ color: 0x030a16 })
    this.group.add(new THREE.Mesh(coreGeo, coreMat))
    this.disposables.push(coreGeo, coreMat)

    // 3. 经纬网格 ------------------------------------------------------------
    const graticule = this.buildGraticule()
    this.group.add(graticule)
    this.disposables.push(graticule)

    // 4. 大气光晕：两层贴图光晕 + 一层边缘菲涅尔，避免出现硬边圆环 ----------
    const haloTex = glowTexture()
    const haloMat = new THREE.SpriteMaterial({
      map: haloTex,
      color: new THREE.Color('#2fd2ff'),
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const halo = new THREE.Sprite(haloMat)
    halo.scale.set(3.1, 3.1, 1)
    halo.renderOrder = -2
    this.scene.add(halo)
    this.disposables.push(haloMat, haloTex)

    const haloOuterMat = haloMat.clone()
    haloOuterMat.map = glowTexture()
    haloOuterMat.color = new THREE.Color('#4f7dff')
    haloOuterMat.opacity = 0.16
    const haloOuter = new THREE.Sprite(haloOuterMat)
    haloOuter.scale.set(5.4, 5.4, 1)
    haloOuter.renderOrder = -3
    this.scene.add(haloOuter)
    this.disposables.push(haloOuterMat, haloOuterMat.map)

    this.atmosphereMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: new THREE.Color('#7beaff') },
        uIntensity: { value: 0.55 },
      },
      vertexShader: ATMOS_VERT,
      fragmentShader: ATMOS_FRAG,
      side: THREE.FrontSide,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
    const rimGeo = new THREE.SphereGeometry(1.012, 64, 64)
    this.scene.add(new THREE.Mesh(rimGeo, this.atmosphereMaterial))
    this.disposables.push(rimGeo, this.atmosphereMaterial)

    // 5. 星场 ----------------------------------------------------------------
    const starGeo = new THREE.BufferGeometry()
    const starCount = 1400
    const starPos = new Float32Array(starCount * 3)
    const starSize = new Float32Array(starCount)
    const starPhase = new Float32Array(starCount)
    for (let i = 0; i < starCount; i++) {
      const r = 14 + Math.random() * 18
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      starPos[i * 3 + 1] = r * Math.cos(phi)
      starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta)
      starSize[i] = 0.7 + Math.random() * 1.9
      starPhase[i] = Math.random() * Math.PI * 2
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3))
    starGeo.setAttribute('aSize', new THREE.BufferAttribute(starSize, 1))
    starGeo.setAttribute('aPhase', new THREE.BufferAttribute(starPhase, 1))
    this.starMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
      },
      vertexShader: STAR_VERT,
      fragmentShader: STAR_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
    this.scene.add(new THREE.Points(starGeo, this.starMaterial))
    this.disposables.push(starGeo, this.starMaterial)

    // 6. 链路弧线 ------------------------------------------------------------
    this.pulsePositions = new Float32Array(ROUTES.length * 3)
    this.buildRoutes()

    const pulseGeo = new THREE.BufferGeometry()
    pulseGeo.setAttribute('position', new THREE.BufferAttribute(this.pulsePositions, 3))
    const tex = glowTexture()
    const pulseMat = new THREE.PointsMaterial({
      map: tex,
      size: 0.085,
      sizeAttenuation: true,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      color: new THREE.Color('#c9f5ff'),
    })
    this.pulses = new THREE.Points(pulseGeo, pulseMat)
    this.group.add(this.pulses)
    this.disposables.push(pulseGeo, pulseMat, tex)

    // 7. 节点光点 ------------------------------------------------------------
    const markerGeo = new THREE.BufferGeometry()
    const markerPos = new Float32Array(HUBS.length * 3)
    HUBS.forEach((hub, i) => {
      const v = latLonToVec3(hub.lat, hub.lon, 1.004)
      markerPos.set(v, i * 3)
    })
    markerGeo.setAttribute('position', new THREE.BufferAttribute(markerPos, 3))
    this.markerMaterial = new THREE.PointsMaterial({
      map: glowTexture(),
      size: 0.085,
      sizeAttenuation: true,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      color: new THREE.Color('#a5f3ff'),
    })
    this.markers = new THREE.Points(markerGeo, this.markerMaterial)
    this.group.add(this.markers)
    this.disposables.push(markerGeo, this.markerMaterial)

    // 事件绑定 ---------------------------------------------------------------
    this.ro = new ResizeObserver(() => this.resize())
    this.ro.observe(canvas.parentElement ?? canvas)
    canvas.addEventListener('pointerdown', this.onPointerDown)
    canvas.addEventListener('pointermove', this.onPointerMove)
    canvas.addEventListener('pointerup', this.onPointerUp)
    canvas.addEventListener('pointerleave', this.onPointerLeave)
    canvas.addEventListener('wheel', this.onWheel, { passive: false })

    this.resize()
    this.animate()
  }

  private buildGraticule(): THREE.LineSegments<THREE.BufferGeometry, THREE.LineBasicMaterial> {
    const points: number[] = []
    const push = (lat: number, lon: number) => points.push(...latLonToVec3(lat, lon, 1.003))
    for (let lat = -75; lat <= 75; lat += 15) {
      for (let lon = 0; lon < 360; lon += 4) {
        push(lat, lon)
        push(lat, lon + 4)
      }
    }
    for (let lon = 0; lon < 360; lon += 15) {
      for (let lat = -90; lat < 90; lat += 4) {
        push(lat, lon)
        push(lat + 4, lon)
      }
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.Float32BufferAttribute(points, 3))
    const mat = new THREE.LineBasicMaterial({
      color: 0x1f5f8f,
      transparent: true,
      opacity: 0.16,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
    return new THREE.LineSegments(geo, mat)
  }

  private buildRoutes(): void {
    const cyan = new THREE.Color('#2ee6ff')
    const violet = new THREE.Color('#8b5cf6')

    ROUTES.forEach((def, index) => {
      const from = this.hubVectors.get(def.from)!
      const to = this.hubVectors.get(def.to)!
      const distance = from.distanceTo(to)
      const lift = 0.07 + distance * 0.11
      const curve = greatCircleArc(
        [from.x, from.y, from.z],
        [to.x, to.y, to.z],
        96,
        lift,
      )

      const positions = new Float32Array(curve.length * 3)
      const colors = new Float32Array(curve.length * 3)
      const c = new THREE.Color()
      curve.forEach((p, i) => {
        positions.set(p, i * 3)
        const t = i / (curve.length - 1)
        const fade = Math.pow(Math.sin(Math.PI * t), 0.65)
        c.copy(cyan).lerp(violet, Math.pow(t, 0.85)).multiplyScalar(fade * 0.92)
        colors.set([c.r, c.g, c.b], i * 3)
      })

      const geo = new THREE.BufferGeometry()
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
      geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
      const mat = new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0.5,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
      const line = new THREE.Line(geo, mat)
      this.group.add(line)
      this.disposables.push(geo, mat)

      this.routes.push({
        stat: { ...def, value: def.base, intensity: 0.6 },
        line,
        points: positions,
        offset: (index * 0.137) % 1,
        speed: 0.09 + (index % 5) * 0.012,
      })
    })
  }

  private resize(): void {
    const parent = this.canvas.parentElement ?? this.canvas
    const width = parent.clientWidth || 1
    const height = parent.clientHeight || 1
    this.camera.aspect = width / height
    this.camera.updateProjectionMatrix()
    this.renderer.setSize(width, height, false)
  }

  private onPointerDown = (event: PointerEvent): void => {
    this.dragging = true
    this.pointerDownAt = { x: event.clientX, y: event.clientY, moved: 0 }
    this.velocity = { x: 0, y: 0 }
    this.canvas.setPointerCapture(event.pointerId)
    this.canvas.style.cursor = 'grabbing'
  }

  private onPointerMove = (event: PointerEvent): void => {
    if (this.dragging) {
      const dx = event.movementX
      const dy = event.movementY
      this.pointerDownAt.moved += Math.abs(dx) + Math.abs(dy)
      this.rotation.y += dx * 0.005
      this.rotation.x = THREE.MathUtils.clamp(this.rotation.x + dy * 0.004, -0.85, 0.85)
      this.velocity.y = dx * 0.0006
      this.velocity.x = dy * 0.0004
      return
    }
    this.detectHover(event)
  }

  private onPointerUp = (event: PointerEvent): void => {
    this.dragging = false
    this.canvas.style.cursor = 'grab'
    if (this.pointerDownAt.moved < 6) {
      const hub = this.pickHub(event)
      if (hub) this.options.onSelect?.(hub)
    }
    if (this.canvas.hasPointerCapture(event.pointerId)) {
      this.canvas.releasePointerCapture(event.pointerId)
    }
  }

  private onPointerLeave = (): void => {
    if (this.hovered) {
      this.hovered = null
      this.options.onHover?.(null, null)
    }
    this.canvas.style.cursor = 'grab'
  }

  private onWheel = (event: WheelEvent): void => {
    event.preventDefault()
    const next = THREE.MathUtils.clamp(this.camera.position.z + event.deltaY * 0.0016, 2.15, 4.4)
    this.camera.position.z = next
  }

  private pickHub(event: PointerEvent): Hub | null {
    const rect = this.canvas.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    let best: Hub | null = null
    let bestDistance = 22

    for (const hub of HUBS) {
      const p = this.projectHub(hub)
      if (!p) continue
      const d = Math.hypot(p.x - x, p.y - y)
      if (d < bestDistance) {
        bestDistance = d
        best = hub
      }
    }
    return best
  }

  private projectHub(hub: Hub): { x: number; y: number } | null {
    const base = this.hubVectors.get(hub.id)
    if (!base) return null
    const v = base.clone().applyMatrix4(this.group.matrixWorld).project(this.camera)
    // 背面节点不参与拾取
    if (v.z > 1) return null
    const rect = this.canvas.getBoundingClientRect()
    return {
      x: ((v.x + 1) / 2) * rect.width,
      y: ((1 - v.y) / 2) * rect.height,
    }
  }

  private detectHover(event: PointerEvent): void {
    const hub = this.pickHub(event)
    this.canvas.style.cursor = hub ? 'pointer' : 'grab'
    if (hub === this.hovered) {
      if (hub) {
        const rect = this.canvas.getBoundingClientRect()
        this.options.onHover?.(hub, { x: event.clientX - rect.left, y: event.clientY - rect.top })
      }
      return
    }
    this.hovered = hub
    if (!hub) {
      this.options.onHover?.(null, null)
      return
    }
    const rect = this.canvas.getBoundingClientRect()
    this.options.onHover?.(hub, { x: event.clientX - rect.left, y: event.clientY - rect.top })
  }

  setFocus(hubId: string | null): void {
    this.focus = hubId
    const weights = HUBS.map((hub) => 0.16 + hub.weight * 0.16)
    if (hubId) {
      const index = HUBS.findIndex((h) => h.id === hubId)
      if (index >= 0) weights[index] = 0.95
    }
    this.landMaterial.uniforms.uWeights.value = weights

    for (const route of this.routes) {
      const related = !hubId || route.stat.from === hubId || route.stat.to === hubId
      const intensity = route.stat.intensity
      route.line.material.opacity = related ? 0.38 + intensity * 0.55 : 0.05
      route.line.visible = true
    }
  }

  setRoutes(stats: RouteStat[]): void {
    for (const pointer of stats) {
      const route = this.routes.find((r) => r.stat.id === pointer.id)
      if (!route) continue
      route.stat.intensity = pointer.intensity
      route.stat.value = pointer.value
      const related = !this.focus || route.stat.from === this.focus || route.stat.to === this.focus
      route.line.material.opacity = related ? 0.32 + pointer.intensity * 0.55 : 0.05
    }
  }

  setAutoRotate(value: boolean): void {
    this.autoRotate = value
  }

  private animate = (): void => {
    if (this.disposed) return
    this.frame = requestAnimationFrame(this.animate)
    const now = performance.now()
    const delta = Math.min((now - this.lastFrame) / 1000, 0.05)
    this.lastFrame = now
    this.elapsed += delta
    const elapsed = this.elapsed

    if (!this.dragging) {
      this.rotation.y += this.velocity.y
      this.rotation.x = THREE.MathUtils.clamp(this.rotation.x + this.velocity.x, -0.85, 0.85)
      this.velocity.y *= 0.94
      this.velocity.x *= 0.94
      const spin = this.reducedMotion || !this.autoRotate ? 0 : 0.035
      this.rotation.y += spin * delta
    }

    this.group.rotation.set(this.rotation.x, this.rotation.y, 0)
    this.group.updateMatrixWorld()

    this.starMaterial.uniforms.uTime.value = elapsed
    this.updatePulses(delta)

    const markerSize = 0.082 + Math.sin(elapsed * 1.8) * 0.008
    this.markerMaterial.size = this.hovered ? markerSize * 1.35 : markerSize

    this.renderer.render(this.scene, this.camera)
  }

  private updatePulses(delta: number): void {
    for (let i = 0; i < this.routes.length; i++) {
      const route = this.routes[i]
      route.offset = (route.offset + delta * (route.speed + route.stat.intensity * 0.08)) % 1
      // 两端各留一点空间，视觉上「从节点出发」
      const t = 0.03 + route.offset * 0.94
      const raw = route.points
      const total = raw.length / 3
      const pos = t * (total - 1)
      const i0 = Math.floor(pos)
      const i1 = Math.min(total - 1, i0 + 1)
      const f = pos - i0
      const a = i0 * 3
      const b = i1 * 3
      this.pulsePositions[i * 3] = raw[a] + (raw[b] - raw[a]) * f
      this.pulsePositions[i * 3 + 1] = raw[a + 1] + (raw[b + 1] - raw[a + 1]) * f
      this.pulsePositions[i * 3 + 2] = raw[a + 2] + (raw[b + 2] - raw[a + 2]) * f
    }
    this.pulses.geometry.attributes.position.needsUpdate = true
  }

  dispose(): void {
    this.disposed = true
    cancelAnimationFrame(this.frame)
    this.ro.disconnect()
    this.canvas.removeEventListener('pointerdown', this.onPointerDown)
    this.canvas.removeEventListener('pointermove', this.onPointerMove)
    this.canvas.removeEventListener('pointerup', this.onPointerUp)
    this.canvas.removeEventListener('pointerleave', this.onPointerLeave)
    this.canvas.removeEventListener('wheel', this.onWheel)
    for (const item of this.disposables) item.dispose()
    this.renderer.dispose()
  }

  static hubOf(id: string): Hub | undefined {
    return HUB_MAP.get(id)
  }
}
