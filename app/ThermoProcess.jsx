const processPhotos = [
  '团队在工作台旁讨论',
  '团队围绕电脑查看设计方案',
  '工作室里的设计讲解',
  '团队在便签墙旁交流',
  '工作台上的产品原型',
]

export default function ThermoProcess() {
  return (
    <section className="thermoProcess" aria-labelledby="thermo-process-title">
      <h2 id="thermo-process-title">设计过程剪影</h2>
      <div className="thermoProcess__photos">
        {processPhotos.map((description, index) => (
          <img
            key={description}
            src={`/project-04/process/${index + 1}.webp`}
            alt={description}
            width="1600"
            height="1200"
            loading="lazy"
            decoding="async"
          />
        ))}
      </div>
    </section>
  )
}
