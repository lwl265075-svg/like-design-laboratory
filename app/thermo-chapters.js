export const thermoChapters = [
  {
    title: '项目概览',
    english: 'Project Overview',
    summary: '将筋膜放松与热敷融入便携机身，围绕运动后的日常放松需求展开设计。',
    tags: ['便携', '热敷按摩'],
  },
  {
    title: '背景与痛点',
    english: 'Background & Pain Points',
    summary: '从运动后的局部肌肉不适出发，梳理日常放松场景与现有工具的使用痛点。',
    tags: ['运动场景', '肌肉放松'],
  },
  {
    title: '竞品分析',
    english: 'Competitive Analysis',
    summary: '对比不同产品的体积、握持方式、按摩头与功能配置。',
    tags: ['功能对比', '形态研究'],
  },
  {
    title: '意向与草图',
    english: 'Intent & Sketches',
    summary: '围绕多角度、轻便和热敷绘制方案草图，探索机身与按摩头的组合关系。',
    tags: ['意向探索', '草图推演'],
  },
  {
    title: '产品形态',
    english: 'Product Lineup',
    summary: '并列展示直身与折转形态，以及不同按摩头与配色的组合。',
    tags: ['多形态', 'CMF'],
  },
  {
    title: '设计说明',
    english: 'Design Description',
    summary: '以紧凑的圆柱机身统一便携收纳、筋膜放松和热敷功能。',
    tags: ['便携收纳', '热敷'],
  },
  {
    title: '设计亮点',
    english: 'Design Highlights',
    summary: '从转折结构、握持角度和可替换部件展示产品细节。',
    tags: ['结构转折', '模块替换'],
  },
  {
    title: '使用流程',
    english: 'Use Storyboard',
    summary: '通过功能分区和操作分镜呈现开机、更换按摩头与调整机身角度的步骤。',
    tags: ['功能分区', '操作分镜'],
  },
  {
    title: '结构爆炸图',
    english: 'Exploded View',
    summary: '沿装配轴线拆解按摩头、外壳、电机和电池等内部部件。',
    tags: ['内部结构', '部件装配'],
  },
  {
    title: '包装设计',
    english: 'Packaging',
    summary: '圆筒包装延续产品的形态语言，内部分区收纳机身和配套部件。',
    tags: ['圆筒包装', '配件收纳'],
  },
].map((chapter, index) => ({
  ...chapter,
  images: [`/project-04/story/${index + 1}.webp`],
}))
