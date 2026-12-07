import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowLeft, ArrowRight } from 'lucide-react'

const pages = [
  '作品封面',
  '调研与使用场景',
  '草图推演',
  '产品概览',
  '产品组合',
  '功能分析',
  '点火与操作细节',
  '结构细节',
  '户外使用场景',
  '使用步骤',
]
const formatPage = (page) => String(page).padStart(2, '0')
const imagePath = '/project-01/portfolio'
const lastPage = pages.length - 1

export default function IgnifierPortfolio({ onBack }) {
  const rootRef = useRef(null)
  const snapRef = useRef(null)
  const pageRefs = useRef([])
  const [activePage, setActivePage] = useState(0)

  useGSAP(() => {
    const media = gsap.matchMedia()
    media.add({ all: 'all', motion: '(prefers-reduced-motion: no-preference)' }, ({ conditions }) => {
      const snapInDirection = ScrollTrigger.snapDirectional(1 / lastPage)
      let enteredPortfolio = false
      const syncPage = ({ progress }) => setActivePage(Math.round(progress * lastPage))
      snapRef.current = ScrollTrigger.create({
        trigger: rootRef.current,
        start: 'top top',
        end: 'max',
        onUpdate: syncPage,
        onRefresh: syncPage,
        onEnter: (trigger) => {
          if (trigger.scroll() - trigger.start < 0.5) enteredPortfolio = true
        },
        onLeaveBack: (trigger) => {
          if (trigger.scroll() < trigger.start - 1) enteredPortfolio = false
        },
        onSnapComplete: () => { enteredPortfolio = true },
        snap: {
          snapTo: (progress, trigger) => {
            // First land on the cover when scrolling out of the animation.
            if (!enteredPortfolio && progress < 0.5 / lastPage) return 0
            return snapInDirection(progress, trigger.direction)
          },
          inertia: false,
          delay: 0.12,
          duration: conditions.motion ? { min: 0.24, max: 0.48 } : 0.01,
          ease: 'power2.out',
        },
      })
      syncPage(snapRef.current)
      if (!conditions.motion) return

      pageRefs.current.forEach((page) => {
        gsap.from(page.querySelector('.ignifierPortfolio__visual'), {
          y: 24,
          opacity: 0.78,
          ease: 'none',
          scrollTrigger: { trigger: page, start: 'top bottom', end: 'top 68%', scrub: true },
        })
      })
    })
    return () => media.revert()
  }, { scope: rootRef })

  function goToPage(index) {
    const trigger = snapRef.current
    if (!trigger || index < 0 || index > lastPage) return
    trigger.getTween(true)?.kill?.()
    const top = gsap.utils.interpolate(trigger.start, trigger.end, index / lastPage)
    window.scrollTo({ top, behavior: 'instant' })
  }

  return (
    <section className="ignifierPortfolio" aria-labelledby="ignifier-portfolio-title" ref={rootRef}>
      <header className="ignifierPortfolio__toolbar">
        <div className="ignifierPortfolio__toolbarInner">
          <button className="ignifierPortfolio__button ignifierPortfolio__back" type="button" aria-label="返回精选项目" title="返回精选项目" onClick={onBack}>
            <ArrowLeft size={17} aria-hidden="true" />
          </button>
          <div className="ignifierPortfolio__identity">
            <span>PROJECT 01</span>
            <h2 id="ignifier-portfolio-title">设计作品集</h2>
          </div>
          <nav className="ignifierPortfolio__index" aria-label="作品集页码">
            {pages.map((title, index) => (
              <button type="button" key={title} aria-label={`第 ${index + 1} 页：${title}`} aria-current={index === activePage ? 'page' : undefined} onClick={() => goToPage(index)}>
                {formatPage(index + 1)}
              </button>
            ))}
          </nav>
          <div className="ignifierPortfolio__paging">
            <button className="ignifierPortfolio__button" type="button" aria-label="上一页" title="上一页" aria-disabled={activePage === 0} onClick={() => goToPage(activePage - 1)}>
              <ArrowLeft size={17} aria-hidden="true" />
            </button>
            <span>{formatPage(activePage + 1)} / {formatPage(pages.length)}</span>
            <button className="ignifierPortfolio__button" type="button" aria-label="下一页" title="下一页" aria-disabled={activePage === pages.length - 1} onClick={() => goToPage(activePage + 1)}>
              <ArrowRight size={17} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>
      <div className="ignifierPortfolio__pages">
        {pages.map((title, index) => {
          const number = index + 1
          return (
            <figure className="ignifierPortfolio__page" key={title} ref={(element) => { pageRefs.current[index] = element }}>
              <figcaption><span>{formatPage(number)}</span>{title}</figcaption>
              <div className="ignifierPortfolio__visual" data-work-image>
                <img
                  src={`${imagePath}/${number}-1280.webp`}
                  srcSet={`${imagePath}/${number}-1280.webp 1280w, ${imagePath}/${number}-2880.webp 2880w`}
                  sizes="(max-width: 760px) calc(100vw - 32px), min(89vw, 1480px)"
                  alt={`IGNIFIER 原野作品集：${title}`}
                  width="2880"
                  height="1620"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </figure>
          )
        })}
      </div>
    </section>
  )
}
