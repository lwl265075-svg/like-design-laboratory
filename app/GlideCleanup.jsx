import { useEffect, useReducer, useRef, useState } from 'react'
import './glide-cleanup.css'

const icons = [
  ['apple', '苹果核'],
  ['bag', '塑料袋'],
  ['banana', '香蕉皮'],
  ['bottle', '塑料瓶'],
  ['bulb', '碎灯泡'],
  ['can', '易拉罐'],
  ['carton', '果汁盒'],
  ['fishbone', '鱼骨'],
  ['nails', '废钉'],
  ['straw', '吸管'],
]

const initialGame = { targets: [], score: 0 }

function updateGame(game, action) {
  switch (action.type) {
    case 'spawn': {
      if (game.targets.length >= action.limit) return game
      const freeLane = action.lanes.find((lane) => !game.targets.some((target) => target.lane === lane))
      if (freeLane === undefined) return game
      return { ...game, targets: [...game.targets, { ...action.target, lane: freeLane }] }
    }
    case 'collect':
    case 'expire': {
      if (!game.targets.some(({ id }) => id === action.id)) return game
      return {
        targets: game.targets.filter(({ id }) => id !== action.id),
        score: game.score + (action.type === 'collect' ? 1 : 0),
      }
    }
    case 'clear':
      return game.targets.length ? { ...game, targets: [] } : game
    default:
      return game
  }
}

export default function GlideCleanup() {
  const fieldRef = useRef(null)
  const nextId = useRef(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [{ targets, score }, dispatch] = useReducer(updateGame, initialGame)

  useEffect(() => {
    const hero = fieldRef.current.parentElement
    let isVisible = false
    const sync = () => setIsPlaying(isVisible && !document.hidden)
    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.intersectionRatio >= 0.25
      sync()
    }, { threshold: 0.25 })

    observer.observe(hero)
    document.addEventListener('visibilitychange', sync)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', sync)
    }
  }, [])

  useEffect(() => {
    if (!isPlaying) {
      dispatch({ type: 'clear' })
      return
    }

    const smallScreen = window.matchMedia('(max-width: 760px)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    function spawn() {
      const count = smallScreen.matches ? 5 : 10
      const start = Math.floor(Math.random() * count)
      const lanes = Array.from({ length: count }, (_, index) => {
        const lane = (start + index) % count
        return (lane + 0.5) / count
      })
      const [asset, label] = icons[Math.floor(Math.random() * icons.length)]
      const target = {
        id: nextId.current++,
        asset,
        label,
        angle: Math.round(Math.random() * 22 - 11),
        restTop: 16 + Math.round(Math.random() * 63),
      }
      const limit = smallScreen.matches || reducedMotion.matches ? 3 : 7
      dispatch({ type: 'spawn', target, lanes, limit })
    }

    spawn()
    const timer = window.setInterval(spawn, 1080)
    return () => window.clearInterval(timer)
  }, [isPlaying])

  return (
    <>
      <div className="glideCleanup__field" ref={fieldRef} aria-hidden={!isPlaying}>
        {isPlaying && targets.map(({ id, lane, asset, label, angle, restTop }) => (
          <div
            className="glideCleanup__drop"
            key={id}
            style={{ '--lane': lane, '--tilt': `${angle}deg`, '--rest-top': `${restTop}%` }}
            onAnimationEnd={() => dispatch({ type: 'expire', id })}
          >
            <button type="button" className="glideCleanup__target" aria-label={`清扫${label}`} onClick={() => dispatch({ type: 'collect', id })}>
              <img src={`/project-02/cleanup/${asset}.webp`} alt="" width="128" height="128" draggable={false} />
            </button>
          </div>
        ))}
      </div>
      {isPlaying && (
        <div className="glideCleanup__hud">
          <p>一大波垃圾来袭，点击垃圾清扫得分</p>
          <output aria-live="polite">清扫分:{String(score).padStart(2, '0')}</output>
        </div>
      )}
    </>
  )
}
