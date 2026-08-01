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

export function HeroScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const section = canvas.closest("section")
    if (!section) return
    const heroSection = section as HTMLElement

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const isMobile = window.innerWidth <= 768

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.shadowMap.enabled = false

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100)
    camera.position.z = 12

    function resizeRenderer() {
      const w = heroSection.clientWidth
      const h = heroSection.clientHeight
      if (w === 0 || h === 0) return
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    resizeRenderer()
    window.addEventListener("resize", resizeRenderer, { passive: true })

    const totalNodes = 75
    const nodes: THREE.Mesh[] = []
    const nodeOrigins: { x: number; y: number; z: number }[] = []
    const seeds: number[] = []
    const nodeGroup = new THREE.Group()
    scene.add(nodeGroup)

    const vertexIndices = [5, 18, 34, 52]

    for (let i = 0; i < totalNodes; i++) {
      const isVertex = vertexIndices.includes(i)
      const radius = isVertex ? 0.09 : 0.02 + Math.random() * 0.02
      const colorHex = isVertex ? BRAND_COLORS[i % BRAND_COLORS.length] : "#A270DF"

      const geo = new THREE.SphereGeometry(radius, 12, 12)
      const mat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(colorHex),
        transparent: true,
        opacity: isVertex ? 0.95 : 0.65,
      })

      const mesh = new THREE.Mesh(geo, mat)
      const x = (Math.random() - 0.5) * 14
      const y = (Math.random() - 0.5) * 8
      const z = (Math.random() - 0.5) * 6

      mesh.position.set(x, y, z)
      nodeGroup.add(mesh)

      nodes.push(mesh)
      nodeOrigins.push({ x, y, z })
      seeds.push(Math.random() * 100)
    }

    const edgePairs: { a: number; b: number }[] = []
    for (let i = 0; i < totalNodes; i++) {
      const neighbors: { j: number; dist: number }[] = []
      for (let j = 0; j < totalNodes; j++) {
        if (i === j) continue
        const dx = nodeOrigins[i].x - nodeOrigins[j].x
        const dy = nodeOrigins[i].y - nodeOrigins[j].y
        const dz = nodeOrigins[i].z - nodeOrigins[j].z
        neighbors.push({ j, dist: Math.sqrt(dx * dx + dy * dy + dz * dz) })
      }
      neighbors.sort((a, b) => a.dist - b.dist)
      const count = 2 + Math.floor(Math.random() * 3)
      for (let k = 0; k < count; k++) {
        const targetJ = neighbors[k].j
        if (!edgePairs.some((p) => (p.a === i && p.b === targetJ) || (p.a === targetJ && p.b === i))) {
          edgePairs.push({ a: i, b: targetJ })
        }
      }
    }

    const edgeGeo = new THREE.BufferGeometry()
    const linePosArr = new Float32Array(edgePairs.length * 6)
    edgeGeo.setAttribute("position", new THREE.BufferAttribute(linePosArr, 3))
    const edgeMat = new THREE.LineBasicMaterial({
      color: new THREE.Color("#F05478"),
      transparent: true,
      opacity: 0.18,
    })
    const edgeLines = new THREE.LineSegments(edgeGeo, edgeMat)
    scene.add(edgeLines)

    const pulseGeo = new THREE.SphereGeometry(0.06, 12, 12)
    const pulseMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#ffffff"),
      transparent: true,
      opacity: 0,
    })
    const pulseMesh = new THREE.Mesh(pulseGeo, pulseMat)
    scene.add(pulseMesh)

    let activePulse: { pair: { a: number; b: number }; startTime: number; duration: number } | null = null
    function triggerPulse() {
      if (edgePairs.length === 0) return
      const pair = edgePairs[Math.floor(Math.random() * edgePairs.length)]
      activePulse = { pair, startTime: performance.now(), duration: 900 }
    }
    const pulseInterval = window.setInterval(triggerPulse, 5000)

    const rotSpring = new Spring2D(40, 14, 0, 0)

    let animationFrameId: number | null = null
    let isHeroVisible = true
    let mouseActive = false
    let mouseNormalX = 0
    let mouseNormalY = 0

    function renderFrame(time: number) {
      const dt = 0.016

      const t = time * 0.001
      for (let i = 0; i < totalNodes; i++) {
        const orig = nodeOrigins[i]
        const seed = seeds[i]
        nodes[i].position.y = orig.y + Math.sin(t * 0.4 + seed) * 0.15
        nodes[i].position.x = orig.x + Math.cos(t * 0.3 + seed) * 0.1
      }

      const posAttr = edgeLines.geometry.attributes.position as THREE.BufferAttribute
      for (let i = 0; i < edgePairs.length; i++) {
        const pair = edgePairs[i]
        const posA = nodes[pair.a].position
        const posB = nodes[pair.b].position
        posAttr.setXYZ(i * 2, posA.x, posA.y, posA.z)
        posAttr.setXYZ(i * 2 + 1, posB.x, posB.y, posB.z)
      }
      posAttr.needsUpdate = true

      if (activePulse) {
        const elapsed = time - activePulse.startTime
        const prog = Math.min(elapsed / activePulse.duration, 1)
        const ease =
          prog < 0.5 ? 4 * prog * prog * prog : 1 - Math.pow(-2 * prog + 2, 3) / 2
        const posA = nodes[activePulse.pair.a].position
        const posB = nodes[activePulse.pair.b].position
        pulseMesh.position.lerpVectors(posA, posB, ease)
        pulseMat.opacity = Math.sin(prog * Math.PI) * 0.95
        if (prog >= 1) activePulse = null
      }

      if (!isMobile && !reducedMotion && mouseActive) {
        rotSpring.set(-mouseNormalY * 0.12, mouseNormalX * 0.12)
      } else {
        rotSpring.set(0, 0)
      }
      const curRot = rotSpring.update(dt)
      scene.rotation.x = curRot.x
      scene.rotation.y = curRot.y

      const heroHeight = heroSection.clientHeight || 800
      const scrollY = window.scrollY
      const scrollProg = Math.min(Math.max(scrollY / heroHeight, 0), 1)

      camera.position.z = 12 - scrollProg * 3
      scene.rotation.z = scrollProg * ((8 * Math.PI) / 180)

      renderer.render(scene, camera)

      if (isHeroVisible && !reducedMotion && !isMobile) {
        animationFrameId = requestAnimationFrame(renderFrame)
      }
    }

    if (reducedMotion || isMobile) {
      renderer.render(scene, camera)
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
    observer.observe(heroSection)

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
      nodeGroup.clear()
      scene.clear()
      edgeGeo.dispose()
      edgeMat.dispose()
      pulseGeo.dispose()
      pulseMat.dispose()
      renderer.dispose()
    }
  }, [])

  return <canvas ref={canvasRef} id="hero-canvas" aria-hidden="true" />
}
