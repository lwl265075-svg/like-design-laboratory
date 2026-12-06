import { useEffect, useRef, useState } from 'react'
import './sun-light.css'

export default function SunLightDemo() {
  const slideRef = useRef(null)
  const videoRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [finished, setFinished] = useState(false)
  const [unavailable, setUnavailable] = useState(false)

  useEffect(() => {
    const slide = slideRef.current
    const video = videoRef.current
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.6) video.pause()
    }, { root: slide.closest('.neatpawScroll'), threshold: 0.6 })
    observer.observe(slide)
    return () => {
      observer.disconnect()
      video.pause()
    }
  }, [])

  async function togglePlayback() {
    const video = videoRef.current
    if (!video.paused) {
      video.pause()
      return
    }
    if (video.ended) {
      video.currentTime = 0
      setFinished(false)
    }
    try {
      await video.play()
    } catch (error) {
      if (error.name !== 'AbortError') setUnavailable(true)
    }
  }

  const action = playing ? '暂停动画' : finished ? '重播灯光花束动画' : '打开灯光花束'

  return (
    <section className="neatpawPage sunLightDemo" ref={slideRef} aria-labelledby="sun-light-instruction">
      <div className="sunLightDemo__layout">
        <div className="sunLightDemo__content">
          <div className="sunLightDemo__frame">
            <video
              ref={videoRef}
              src="/project-05/bouquet.mp4"
              poster="/project-05/bouquet-poster.webp"
              preload="metadata"
              width="1920"
              height="1080"
              aria-label="向阳灯从闭合到亮灯展开的动画"
              muted
              playsInline
              onPlaying={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onEnded={() => { setFinished(true); setPlaying(false) }}
              onError={() => setUnavailable(true)}
            />
            {!unavailable && (
              <button
                type="button"
                className="sunLightDemo__switch"
                aria-label={action}
                aria-describedby="sun-light-instruction"
                title={action}
                onClick={togglePlayback}
              />
            )}
          </div>
          <div className="sunLightDemo__caption" id="sun-light-instruction" aria-live="polite">
            {unavailable ? '动画暂时无法播放，可继续向下浏览作品集。' : (
              <>
                <span>点击产品按钮，打开灯光花束</span>
                <span lang="en">Tap the product button to unfold the luminous bouquet.</span>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
