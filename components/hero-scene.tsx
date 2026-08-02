"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

class Spring {
  tension: number
  friction: number
  value: number
  target: number
  velocity: number

  constructor(tension = 170, friction = 26, initial = 0) {
    this.tension = tension
    this.friction = friction
    this.value = initial
    this.target = initial
    this.velocity = 0
  }

  set(target: number) {
    this.target = target
  }

  update(dt = 0.016) {
    const force = -this.tension * (this.value - this.target)
    const damping = -this.friction * this.velocity
    const accel = force + damping
    this.velocity += accel * dt
    this.value += this.velocity * dt
    return this.value
  }
}

class Spring2D {
  x: Spring
  y: Spring

  constructor(tension = 170, friction = 26, initialX = 0, initialY = 0) {
    this.x = new Spring(tension, friction, initialX)
    this.y = new Spring(tension, friction, initialY)
  }

  set(targetX: number, targetY: number) {
    this.x.set(targetX)
    this.y.set(targetY)
  }

  update(dt = 0.016) {
    return {
      x: this.x.update(dt),
      y: this.y.update(dt),
    }
  }
}

const BRAND_COLORS = ["#8B30CC", "#C83490", "#F05478"]

const LAYER_CONFIG = [
  { count: 55, xSpread: 16, ySpread: 9.5, zMin: -3.6, zMax: -1.8, baseSize: 0.8, sizeVar: 0.4, alpha: 0.3, parallax: 0.22 },
  { count: 46, xSpread: 14, ySpread: 8.5, zMin: -1.6, zMax: 0.9, baseSize: 1.4, sizeVar: 0.7, alpha: 0.55, parallax: 0.5 },
  { count: 30, xSpread: 12, ySpread: 7, zMin: 1.1, zMax: 3.2, baseSize: 2.3, sizeVar: 1, alpha: 0.9, parallax: 1 },
]

const VERTEX_POSITIONS = [
  { x: -3.1, y: 1.5, z: 0.1 },
  { x: 1.9, y: 2.4, z: 0.7 },
  { x: 2.7, y: -1.7, z: -0.5 },
  { x: -0.7, y: -2.5, z: 1.3 },
]

const PARTICLE_VERT = /* glsl */ `
  attribute float aSize;
  attribute float aAlpha;
  attribute vec3 aColor;
  uniform float uPixelRatio;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vColor = aColor;
    vAlpha = aAlpha;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = min(aSize * uPixelRatio * (60.0 / -mv.z), 64.0);
    gl_Position = projectionMatrix * mv;
  }
`

const PARTICLE_FRAG = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    float glow = smoothstep(0.5, 0.05, d);
    gl_FragColor = vec4(vColor, glow * vAlpha);
  }
`

function makeGlowTexture(): THREE.Texture {
  const size = 128
  const canvas = document.createElement("canvas")
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext("2d")!
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  grad.addColorStop(0, "rgba(255,255,255,1)")
  grad.addColorStop(0.3, "rgba(255,255,255,0.5)")
  grad.addColorStop(1, "rgba(255,255,255,0)")
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, size, size)
  const tex = new THREE.CanvasTexture(canvas)
  return tex
}

interface NodeInfo {
  ox: number
  oy: number
  oz: number
  x: number
  y: number
  z: number
  seed: number
}

interface LayerInfo {
  group: THREE.Group
  nodes: NodeInfo[]
}

export function HeroScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const host = canvas.closest("section") as HTMLElement | null
    if (!host) return
    const section = host as HTMLElement

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const isMobile = window.innerWidth <= 768

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)

    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x06050b, 0.022)

    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100)
    camera.position.z = 12

    function resizeRenderer() {
      const w = section.clientWidth
      const h = section.clientHeight
      if (w === 0 || h === 0) return
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    resizeRenderer()
    window.addEventListener("resize", resizeRenderer, { passive: true })

    const glowTexture = makeGlowTexture()
    const constellation = new THREE.Group()
    scene.add(constellation)

    const layers: LayerInfo[] = []

    LAYER_CONFIG.forEach((cfg, li) => {
      const group = new THREE.Group()
      const nodes: NodeInfo[] = []
      const count = cfg.count
      const positions = new Float32Array(count * 3)
      const sizeArr = new Float32Array(count)
      const alphaArr = new Float32Array(count)
      const colorArr = new Float32Array(count * 3)

      for (let i = 0; i < count; i++) {
        const x = (Math.random() - 0.5) * cfg.xSpread
        const y = (Math.random() - 0.5) * cfg.ySpread
        const z = cfg.zMin + Math.random() * (cfg.zMax - cfg.zMin)
        const depthFade = Math.min(Math.max(1 - Math.abs(z) / 3.5, 0.15), 1)
        positions[i * 3] = x
        positions[i * 3 + 1] = y
        positions[i * 3 + 2] = z
        sizeArr[i] = cfg.baseSize + Math.random() * cfg.sizeVar
        alphaArr[i] = cfg.alpha * depthFade
        const c = new THREE.Color(li === 0 ? "#8A6BC8" : li === 1 ? "#A270DF" : "#C87BD8")
        colorArr[i * 3] = c.r
        colorArr[i * 3 + 1] = c.g
        colorArr[i * 3 + 2] = c.b
        const seed = Math.random() * 100
        nodes.push({ ox: x, oy: y, oz: z, x, y, z, seed })
      }

      const geo = new THREE.BufferGeometry()
      geo.setAttribute("position", new THREE.BufferAttribute(positions, 3).setUsage(THREE.DynamicDrawUsage))
      geo.setAttribute("aSize", new THREE.BufferAttribute(sizeArr, 1))
      geo.setAttribute("aAlpha", new THREE.BufferAttribute(alphaArr, 1))
      geo.setAttribute("aColor", new THREE.BufferAttribute(colorArr, 3))

      const mat = new THREE.ShaderMaterial({
        uniforms: { uPixelRatio: { value: renderer.getPixelRatio() } },
        vertexShader: PARTICLE_VERT,
        fragmentShader: PARTICLE_FRAG,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })

      const points = new THREE.Points(geo, mat)
      points.frustumCulled = false
      group.add(points)
      constellation.add(group)
      layers.push({ group, nodes })
    })

    const vertexGlows: THREE.Sprite[] = []
    VERTEX_POSITIONS.forEach((v, i) => {
      const mat = new THREE.SpriteMaterial({
        map: glowTexture,
        color: new THREE.Color(BRAND_COLORS[i % BRAND_COLORS.length]),
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
      const sprite = new THREE.Sprite(mat)
      sprite.position.set(v.x, v.y, v.z)
      sprite.scale.setScalar(2.1)
      sprite.renderOrder = 10
      constellation.add(sprite)
      vertexGlows.push(sprite)
    })

    const midLayer = layers[1]
    const midNodes = midLayer.nodes
    const midCount = midNodes.length

    const edgePairs: { a: number; b: number }[] = []
    for (let i = 0; i < midCount; i++) {
      const neighbors: { j: number; dist: number }[] = []
      for (let j = 0; j < midCount; j++) {
        if (i === j) continue
        const dx = midNodes[i].x - midNodes[j].x
        const dy = midNodes[i].y - midNodes[j].y
        const dz = midNodes[i].z - midNodes[j].z
        neighbors.push({ j, dist: Math.sqrt(dx * dx + dy * dy + dz * dz) })
      }
      neighbors.sort((a, b) => a.dist - b.dist)
      const count = 2 + Math.floor(Math.random() * 2)
      for (let k = 0; k < count; k++) {
        const targetJ = neighbors[k].j
        if (!edgePairs.some((p) => (p.a === i && p.b === targetJ) || (p.a === targetJ && p.b === i))) {
          edgePairs.push({ a: i, b: targetJ })
        }
      }
    }

    const edgeGeo = new THREE.BufferGeometry()
    const linePosArr = new Float32Array(edgePairs.length * 6)
    edgeGeo.setAttribute("position", new THREE.BufferAttribute(linePosArr, 3).setUsage(THREE.DynamicDrawUsage))
    const edgeMat = new THREE.LineBasicMaterial({
      color: new THREE.Color("#F05478"),
      transparent: true,
      opacity: 0.14,
      depthWrite: false,
    })
    const edgeLines = new THREE.LineSegments(edgeGeo, edgeMat)
    edgeLines.renderOrder = 5
    constellation.add(edgeLines)

    const pulseMat = new THREE.SpriteMaterial({
      map: glowTexture,
      color: new THREE.Color("#ffffff"),
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const pulseSprite = new THREE.Sprite(pulseMat)
    pulseSprite.scale.setScalar(0.9)
    pulseSprite.renderOrder = 20
    constellation.add(pulseSprite)

    let activePulse: { pair: { a: number; b: number }; startTime: number; duration: number } | null = null
    function triggerPulse() {
      if (edgePairs.length === 0) return
      const pair = edgePairs[Math.floor(Math.random() * edgePairs.length)]
      activePulse = { pair, startTime: performance.now(), duration: 900 }
    }
    const pulseInterval = window.setInterval(triggerPulse, 4600)

    const rotSpring = new Spring2D(38, 15, 0, 0)
    const camX = new Spring(70, 18, 0)
    const camY = new Spring(70, 18, 0)

    let animationFrameId: number | null = null
    let isHeroVisible = true
    let mouseActive = false
    let mouseNormalX = 0
    let mouseNormalY = 0

    function syncEdgePositions() {
      const posAttr = edgeGeo.attributes.position as THREE.BufferAttribute
      for (let i = 0; i < edgePairs.length; i++) {
        const pair = edgePairs[i]
        const a = midNodes[pair.a]
        const b = midNodes[pair.b]
        posAttr.setXYZ(i * 2, a.x, a.y, a.z)
        posAttr.setXYZ(i * 2 + 1, b.x, b.y, b.z)
      }
      posAttr.needsUpdate = true
    }

    function syncLayerPositions(layer: LayerInfo) {
      const posAttr = (layer.group.children[0] as THREE.Points).geometry.attributes
        .position as THREE.BufferAttribute
      for (let i = 0; i < layer.nodes.length; i++) {
        const n = layer.nodes[i]
        posAttr.setXYZ(i, n.x, n.y, n.z)
      }
      posAttr.needsUpdate = true
    }

    function renderFrame(time: number) {
      const dt = 0.016
      const t = time * 0.001

      for (const layer of layers) {
        for (let i = 0; i < layer.nodes.length; i++) {
          const n = layer.nodes[i]
          n.x = n.ox + Math.cos(t * 0.3 + n.seed) * 0.1
          n.y = n.oy + Math.sin(t * 0.4 + n.seed) * 0.15
        }
        syncLayerPositions(layer)
      }
      syncEdgePositions()

      if (activePulse) {
        const elapsed = time - activePulse.startTime
        const prog = Math.min(elapsed / activePulse.duration, 1)
        const ease =
          prog < 0.5 ? 4 * prog * prog * prog : 1 - Math.pow(-2 * prog + 2, 3) / 2
        const a = midNodes[activePulse.pair.a]
        const b = midNodes[activePulse.pair.b]
        pulseSprite.position.set(
          a.x + (b.x - a.x) * ease,
          a.y + (b.y - a.y) * ease,
          a.z + (b.z - a.z) * ease,
        )
        pulseMat.opacity = Math.sin(prog * Math.PI) * 0.9
        if (prog >= 1) activePulse = null
      }

      vertexGlows.forEach((sprite, i) => {
        sprite.scale.setScalar(2.1 + Math.sin(t * 1.6 + i * 1.7) * 0.3)
      })

      if (!isMobile && !reducedMotion && mouseActive) {
        rotSpring.set(-mouseNormalY * 0.16, mouseNormalX * 0.16)
        camX.set(mouseNormalX * 0.7)
        camY.set(-mouseNormalY * 0.45)
      } else {
        rotSpring.set(0, 0)
        camX.set(0)
        camY.set(0)
      }
      const curRot = rotSpring.update(dt)
      const curCamX = camX.update(dt)
      const curCamY = camY.update(dt)

      constellation.rotation.x = curRot.x
      constellation.rotation.y = curRot.y
      layers.forEach((layer, li) => {
        const cfg = LAYER_CONFIG[li]
        layer.group.rotation.y = curRot.y * cfg.parallax
        layer.group.rotation.x = curRot.x * cfg.parallax
      })

      camera.position.x = curCamX
      camera.position.y = curCamY
      camera.lookAt(0, 0, 0)

      const heroHeight = section.clientHeight || 800
      const scrollY = window.scrollY
      const scrollProg = Math.min(Math.max(scrollY / heroHeight, 0), 1)

      camera.position.z = 12 - scrollProg * 3
      constellation.rotation.z = scrollProg * ((8 * Math.PI) / 180)

      renderer.render(scene, camera)

      if (isHeroVisible && !reducedMotion && !isMobile) {
        animationFrameId = requestAnimationFrame(renderFrame)
      }
    }

    function renderStatic() {
      for (const layer of layers) syncLayerPositions(layer)
      syncEdgePositions()
      renderer.render(scene, camera)
    }

    if (reducedMotion || isMobile) {
      renderStatic()
    } else {
      animationFrameId = requestAnimationFrame(renderFrame)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isHeroVisible = entry.isIntersecting
        if (isHeroVisible) {
          if (!animationFrameId && !reducedMotion && !isMobile) {
            animationFrameId = requestAnimationFrame(renderFrame)
          }
        } else if (animationFrameId !== null) {
          cancelAnimationFrame(animationFrameId)
          animationFrameId = null
        }
      },
      { threshold: 0 },
    )
    observer.observe(section)

    function handleMouseMove(e: MouseEvent) {
      mouseActive = true
      mouseNormalX = (e.clientX / window.innerWidth - 0.5) * 2
      mouseNormalY = (e.clientY / window.innerHeight - 0.5) * 2
    }
    function handleMouseLeave() {
      mouseActive = false
    }
    document.addEventListener("mousemove", handleMouseMove, { passive: true })
    document.addEventListener("mouseleave", handleMouseLeave, { passive: true })

    return () => {
      if (animationFrameId !== null) cancelAnimationFrame(animationFrameId)
      window.clearInterval(pulseInterval)
      window.removeEventListener("resize", resizeRenderer)
      document.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseleave", handleMouseLeave)
      observer.disconnect()
      scene.traverse((obj) => {
        const anyObj = obj as unknown as {
          geometry?: THREE.BufferGeometry
          material?: THREE.Material | THREE.Material[]
        }
        anyObj.geometry?.dispose()
        const m = anyObj.material
        if (Array.isArray(m)) m.forEach((mm) => mm.dispose())
        else m?.dispose()
      })
      glowTexture.dispose()
      renderer.dispose()
    }
  }, [])

  return <canvas ref={canvasRef} id="hero-canvas" aria-hidden="true" />
}
