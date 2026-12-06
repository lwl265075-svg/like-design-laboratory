import { useEffect, useRef } from 'react'

const assetPath = '/project-02/head-follow'
const tile = { x: 240, y: 112, width: 504, height: 160, columns: 8 }
const introFrames = 60
const introDuration = 2000
const lookFrames = 144
const neutralFrame = introFrames - 1
const framesPerDirection = lookFrames / 8
const frontPosition = null

function loadImage(name, priority) {
  const image = new Image()
  image.decoding = 'async'
  image.fetchPriority = priority
  image.src = `${assetPath}/${name}.webp`
  return image.decode().then(() => image)
}

function wrapFrame(frame) {
  return (frame + lookFrames) % lookFrames
}

export default function GlideHead({ onReady }) {
  const stageRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const stage = stageRef.current
    const canvas = canvasRef.current
    const hero = stage.parentElement
    const context = canvas.getContext('2d', { alpha: false })
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    if (reducedMotion.matches) {
      onReady()
      return
    }
    if (!context) return

    let active = true
    let frameId = 0
    let introStart
    let introDone = false
    let hasSignaledReady = false
    let introSheet
    let lookSheet
    let lastSheet
    let lastFrame = -1
    let target = frontPosition
    let current = frontPosition
    let previousTime = 0

    function signalReady() {
      if (hasSignaledReady || !introDone || (tracksPointer && !lookSheet)) return
      hasSignaledReady = true
      onReady()
    }

    function draw(sheet, frame) {
      if (sheet === lastSheet && frame === lastFrame) return
      context.drawImage(
        sheet,
        (frame % tile.columns) * tile.width,
        Math.floor(frame / tile.columns) * tile.height,
        tile.width, tile.height,
        tile.x, tile.y, tile.width, tile.height,
      )
      lastSheet = sheet
      lastFrame = frame
    }

    function animate(now) {
      frameId = 0
      if (!introDone) {
        introStart ??= now
        const progress = (now - introStart) / introDuration
        draw(introSheet, Math.min(neutralFrame, Math.floor(progress * introFrames)))
        if (progress < 1) {
          scheduleFrame()
          return
        }
        introDone = true
        introSheet = null
        signalReady()
      }

      if (target === frontPosition) {
        if (lastSheet === lookSheet) draw(lookSheet, lookFrames)
        current = frontPosition
      } else if (lookSheet) {
        current ??= target
        const delta = wrapFrame(target - current + lookFrames / 2) - lookFrames / 2
        const elapsed = Math.min(now - previousTime, 50)
        const settled = Math.abs(delta) < 0.45
        current = settled ? target : wrapFrame(current + delta * (1 - Math.exp(-elapsed / 85)))
        draw(lookSheet, wrapFrame(Math.round(current)))
        if (!settled) scheduleFrame()
      }
      previousTime = now
    }

    function scheduleFrame() {
      if (!frameId) frameId = requestAnimationFrame(animate)
    }

    function resetPointer() {
      target = frontPosition
      if (introDone && lookSheet) scheduleFrame()
    }

    function followPointer(event) {
      if (event.pointerType === 'touch') return
      const bounds = stage.getBoundingClientRect()
      const dx = event.clientX - (bounds.left + bounds.width * 0.505)
      const dy = event.clientY - (bounds.top + bounds.height * 0.35)
      if (Math.hypot(dx, dy) < 22) {
        resetPointer()
        return
      }
      const direction = Math.atan2(dy, dx) / (Math.PI / 4)
      target = wrapFrame((direction + 4) * framesPerDirection)
      if (introDone && lookSheet) scheduleFrame()
    }

    const tracksPointer = finePointer.matches
    if (tracksPointer) {
      hero.addEventListener('pointermove', followPointer, { passive: true })
      hero.addEventListener('pointerleave', resetPointer)
      window.addEventListener('blur', resetPointer)
    }

    Promise.all([loadImage('rest', 'high'), loadImage('rise', 'high')])
      .then(([base, frames]) => {
        if (!active) return
        context.drawImage(base, 0, 0)
        introSheet = frames
        draw(introSheet, 0)
        canvas.classList.add('is-ready')
        scheduleFrame()
      }).catch(() => {})

    if (tracksPointer) {
      loadImage('look', 'low').then((frames) => {
        if (!active) return
        lookSheet = frames
        if (introDone) {
          signalReady()
          scheduleFrame()
        }
      }).catch(() => {})
    }

    return () => {
      active = false
      cancelAnimationFrame(frameId)
      canvas.classList.remove('is-ready')
      if (tracksPointer) {
        hero.removeEventListener('pointermove', followPointer)
        hero.removeEventListener('pointerleave', resetPointer)
        window.removeEventListener('blur', resetPointer)
      }
    }
  }, [onReady])

  return (
    <div className="glideHero__product" ref={stageRef} data-work-image>
      <picture>
        <source media="(prefers-reduced-motion: reduce)" srcSet={`${assetPath}/raised.webp`} />
        <img src={`${assetPath}/rest.webp`} alt="GLIDE 轻伴扫拖机器人" width="960" height="540" fetchPriority="high" />
      </picture>
      <canvas ref={canvasRef} width="960" height="540" aria-hidden="true" />
    </div>
  )
}
