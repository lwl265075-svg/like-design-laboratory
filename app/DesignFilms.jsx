import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { Play, X } from 'lucide-react'

const films = [
  { id: 'ignifier', title: 'IGNIFIER 原野', category: '户外装备', duration: '0:28' },
  { id: 'mintu', title: 'Mintu 导盲鞍', category: '无障碍设计', duration: '1:00' },
  { id: 'lion-chair', title: '成长狮狮如椅', category: '儿童家具', duration: '1:10' },
  { id: 'yingge', title: '潮舞英歌文创', category: '文化创意', duration: '1:03' },
  { id: 'yuunxi', title: 'Yuunxi 厨房制冷油烟机', category: '家用电器', duration: '0:59' },
  { id: 'kids-oral-care', title: '儿童口腔清洁', category: '儿童产品', duration: '1:34' },
  { id: 'light-sea', title: '光海奇遇', category: '桌游设计', duration: '1:06' },
  { id: 'pocket-park', title: '球你别管', category: '公共设施', duration: '2:02' },
  { id: 'river-cleanup', title: '城市江面综合治理设备', category: '水域治理', duration: '0:32' },
  { id: 'rail-luggage', title: '高铁二等座行李运输装置', category: '交通设施', duration: '3:08' },
  { id: 'star-harbor', title: '归星港 · 宠物殡葬纪念馆', category: '空间设计', duration: '0:42' },
  { id: 'neighborhood-hub', title: '便民小站', category: '社区服务', duration: '1:39' },
]

const assets = '/assets/films'
const formatIndex = (index) => String(index + 1).padStart(2, '0')
const filmCount = formatIndex(films.length - 1)

export default function DesignFilms() {
  const dialogRef = useRef(null)
  const openerRef = useRef(null)
  const videoRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(null)
  const [hasError, setHasError] = useState(false)
  const activeFilm = activeIndex === null ? null : films[activeIndex]

  function openFilm(index, event) {
    openerRef.current = event.currentTarget
    // Keep playback inside the click gesture for browsers that restrict autoplay with sound.
    flushSync(() => {
      setHasError(false)
      setActiveIndex(index)
    })
    dialogRef.current.showModal()
    videoRef.current.play().catch(() => {})
  }

  function resetPlayer() {
    videoRef.current?.pause()
    setActiveIndex(null)
    openerRef.current?.focus({ preventScroll: true })
    openerRef.current = null
  }

  return (
    <section className="designFilms" id="films" aria-labelledby="design-films-title">
      <header className="designFilms__header">
        <div>
          <span className="designFilms__kicker">MOTION ARCHIVE</span>
          <h2 id="design-films-title">作品视频</h2>
        </div>
        <span className="designFilms__count">{filmCount} DESIGN FILMS</span>
      </header>

      <div className="designFilms__grid">
        {films.map((film, index) => (
          <button
            key={film.id}
            className="designFilm"
            type="button"
            aria-haspopup="dialog"
            aria-label={`播放 ${film.title}，${film.duration}`}
            onClick={(event) => openFilm(index, event)}
          >
            <span className="designFilm__index">{formatIndex(index)} / {film.category}</span>
            <span className="designFilm__poster" data-work-image>
              <img src={`${assets}/${film.id}.webp`} alt="" loading="lazy" decoding="async" />
              <span className="designFilm__play" aria-hidden="true"><Play size={17} fill="currentColor" /></span>
            </span>
            <span className="designFilm__caption">
              <span className="designFilm__title">{film.title}</span>
              <span className="designFilm__duration">{film.duration}</span>
            </span>
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="filmDialog"
        aria-labelledby="film-dialog-title"
        onClose={resetPlayer}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current.close()
        }}
      >
        <div className="filmDialog__body">
          <header className="filmDialog__header">
            <div>
              <span className="filmDialog__index">{activeFilm ? `FILM ${formatIndex(activeIndex)} / ${filmCount}` : ''}</span>
              <h3 id="film-dialog-title">{activeFilm?.title ?? '作品视频'}</h3>
            </div>
            <button
              className="filmDialog__close"
              type="button"
              autoFocus
              title="关闭视频"
              aria-label="关闭视频"
              onClick={() => dialogRef.current.close()}
            >
              <X size={21} aria-hidden="true" />
            </button>
          </header>
          {activeFilm && (
            <div className="filmDialog__screen">
              {hasError ? (
                <p className="filmDialog__error" role="status">
                  视频暂时无法播放。<a href={`${assets}/${activeFilm.id}.mp4`}>打开视频文件</a>
                </p>
              ) : (
                <video
                  ref={videoRef}
                  src={`${assets}/${activeFilm.id}.mp4`}
                  poster={`${assets}/${activeFilm.id}.webp`}
                  aria-label={activeFilm.title}
                  controls
                  playsInline
                  onError={() => setHasError(true)}
                />
              )}
            </div>
          )}
        </div>
      </dialog>
    </section>
  )
}
