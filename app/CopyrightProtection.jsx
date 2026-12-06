import { useEffect, useState } from 'react'

const findArtwork = (target) => target instanceof Element ? target.closest('[data-work-image]') : null

export default function CopyrightProtection() {
  const [notice, setNotice] = useState(null)

  useEffect(() => {
    let noticeTimer
    let pressTimer
    let press = null
    let heldArtwork = null

    function showNotice(x, y) {
      clearTimeout(noticeTimer)
      setNotice({ x, y })
      noticeTimer = setTimeout(() => setNotice(null), 1800)
    }

    function clearPress() {
      clearTimeout(pressTimer)
      press = null
    }

    function showTouchNotice() {
      if (!press || heldArtwork) return
      heldArtwork = press.artwork
      showNotice(press.x, press.y)
    }

    function onPointerDown(event) {
      clearPress()
      heldArtwork = null
      const artwork = findArtwork(event.target)
      if (event.pointerType !== 'touch' || !event.isPrimary || !artwork) return

      press = { artwork, id: event.pointerId, x: event.clientX, y: event.clientY }
      pressTimer = setTimeout(showTouchNotice, 500)
    }

    function onPointerMove(event) {
      if (press?.id === event.pointerId && Math.hypot(event.clientX - press.x, event.clientY - press.y) > 12) {
        clearPress()
      }
    }

    function onPointerEnd(event) {
      if (press?.id === event.pointerId) clearPress()
    }

    function onContextMenu(event) {
      const artwork = findArtwork(event.target)
      if (!artwork) return
      event.preventDefault()
      if (press?.artwork === artwork) showTouchNotice()
      else if (heldArtwork !== artwork) showNotice(event.clientX, event.clientY)
    }

    function onDragStart(event) {
      if (findArtwork(event.target)) event.preventDefault()
    }

    function onClick(event) {
      // Some touch browsers still send a click after a long press.
      if (heldArtwork && event.detail > 0 && findArtwork(event.target) === heldArtwork) {
        event.preventDefault()
        event.stopPropagation()
        heldArtwork = null
      }
    }

    const touchEvents = [
      ['pointerdown', onPointerDown], ['pointermove', onPointerMove],
      ['pointerup', onPointerEnd], ['pointercancel', onPointerEnd],
    ]
    for (const [type, handler] of touchEvents) {
      document.addEventListener(type, handler, { capture: true, passive: true })
    }
    document.addEventListener('contextmenu', onContextMenu, true)
    document.addEventListener('dragstart', onDragStart, true)
    document.addEventListener('click', onClick, true)

    return () => {
      for (const [type, handler] of touchEvents) document.removeEventListener(type, handler, true)
      document.removeEventListener('contextmenu', onContextMenu, true)
      document.removeEventListener('dragstart', onDragStart, true)
      document.removeEventListener('click', onClick, true)
      clearPress()
      clearTimeout(noticeTimer)
    }
  }, [])

  return (
    <div className="copyrightNotice" role="status" style={notice ? { '--notice-x': `${notice.x}px`, '--notice-y': `${notice.y}px` } : undefined}>
      {notice && <span>原创作品 © 版权保护</span>}
    </div>
  )
}
