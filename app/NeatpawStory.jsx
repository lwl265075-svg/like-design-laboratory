import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import './neatpaw.css'

const assetPath = '/project-03'
const portfolioPages = [
  'NEATPAW 宠物指甲护理系统',
  '宠物指甲护理问题与初期设计推演',
  '猫与直立状态的 NEATPAW',
  '手持 NEATPAW 为猫护理指甲',
  '猫爪触碰产品底座',
  '产品在家居环境中的使用场景',
  '护理头与碎屑收集结构',
  '包装与产品套件',
  '产品形态与局部细节',
  'NEATPAW 展览现场',
]
const processPhotos = [
  '工作室内的团队协作',
  '围绕电脑讨论设计方案',
  '操作笔记本电脑检查设计细节',
  '团队围绕工作台讨论',
  '现场展示设计成果',
  '团队在展板前交流',
]

export default function NeatpawStory() {
  const processRef = useRef(null)

  useGSAP(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const process = processRef.current
      const scroller = process.closest('.neatpawScroll')
      const photos = process.querySelectorAll('.neatpawProcess__photo')
      photos.forEach((photo, index) => {
        const distance = index % 2 === 0 ? 5 : -5
        gsap.fromTo(photo.querySelector('img'), { yPercent: distance }, {
          yPercent: -distance,
          ease: 'none',
          scrollTrigger: {
            scroller,
            trigger: photo,
            start: 'clamp(top bottom)',
            end: 'clamp(bottom top)',
            scrub: 0.35,
          },
        })
      })
    })
    return () => media.revert()
  }, { scope: processRef })

  return (
    <>
      {portfolioPages.map((description, index) => (
        <figure className="neatpawPage" key={description}>
          <picture className="neatpawPage__visual">
            <source media="(max-width: 760px)" srcSet={`${assetPath}/pages/${index + 1}-small.webp`} />
            <img src={`${assetPath}/pages/${index + 1}.webp`} alt={description} width="2880" height="1620" loading={index === 0 ? 'eager' : 'lazy'} decoding="async" />
          </picture>
          <figcaption className="neatpawPage__number">{String(index + 1).padStart(2, '0')} / {portfolioPages.length}</figcaption>
        </figure>
      ))}
      <section className="neatpawProcess" ref={processRef} aria-labelledby="neatpaw-process-title">
        <h3 id="neatpaw-process-title">设计过程剪影</h3>
        <div className="neatpawProcess__grid">
          {processPhotos.map((description, index) => (
            <figure className="neatpawProcess__photo" key={description}>
              <img src={`${assetPath}/process/${index + 1}.webp`} alt={description} width="1706" height="1279" loading="lazy" decoding="async" />
            </figure>
          ))}
        </div>
      </section>
    </>
  )
}
