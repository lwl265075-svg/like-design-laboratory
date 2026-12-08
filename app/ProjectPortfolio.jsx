import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import SunLightDemo from './SunLightDemo'
import './neatpaw.css'

const neatpawPages = [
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
const neatpawPhotos = [
  '工作室内的团队协作',
  '围绕电脑讨论设计方案',
  '操作笔记本电脑检查设计细节',
  '团队围绕工作台讨论',
  '现场展示设计成果',
  '团队在展板前交流',
]

export const projectPortfolios = {
  2: {
    assetPath: '/project-03',
    pageDirectory: 'pages',
    pages: neatpawPages,
    photos: neatpawPhotos,
    photoWidth: 1706,
    photoHeight: 1279,
  },
  3: {
    assetPath: '/project-04',
    pageDirectory: 'story',
    pages: [
      'THERMO FLEX 多形态热敷便携筋膜枪',
      '运动后放松场景与产品痛点',
      '筋膜枪竞品对比',
      '设计意向与方案草图',
      '机身形态与按摩头组合',
      '产品设计说明',
      '转折结构与可替换部件',
      '功能分区与使用分镜',
      '产品结构爆炸图',
      '圆筒包装与配件收纳',
    ],
    photos: [
      '团队在工作台旁讨论',
      '团队围绕电脑查看设计方案',
      '工作室里的设计讲解',
      '团队在便签墙旁交流',
      '工作台上的产品原型',
    ],
    photoWidth: 1600,
    photoHeight: 1200,
  },
  4: {
    assetPath: '/project-05',
    pageDirectory: 'pages',
    demo: SunLightDemo,
    pages: [
      '向阳灯的闭合与展开形态',
      '项目背景、竞品分析与设计流程',
      '设计灵感与形态草图',
      '儿童睡眠陪伴场景',
      '产品细节与样机测试',
      '结构爆炸图与开合形态',
      '手持向阳灯的使用状态',
      '使用情境故事板',
      '模型制作与测试',
      '色彩与材质方案',
      '产品包装与配件',
    ],
    photos: Array.from({ length: 6 }, (_, index) => `向阳灯设计过程照片 ${index + 1}`),
    photoWidth: 1600,
    photoHeight: 1200,
  },
  5: {
    assetPath: '/project-06',
    pageDirectory: 'pages',
    pages: [
      'FOLDSTEAM 模块化折叠便携熨斗',
      '设计定位、灵感与形态草图',
      '手持熨斗的蒸汽护理场景',
      '蒸汽喷出效果',
      '机身与展开手柄侧视图',
      '蒸汽方向与功能分析',
      '模块拆分与折叠状态',
      '机身细节与结构展示',
      '衣物平铺熨烫场景',
      '产品收纳盒与配件',
      '旅行行李中的收纳场景',
    ],
    photos: [
      '在工作室展板上整理设计材料',
      '工作台与墙面的设计推演记录',
      '团队围绕工作台讨论方案',
      '团队用电脑推进设计',
      '团队查看屏幕上的设计方案',
      '工作室里的草图与设计展板',
    ],
    photoWidth: 1600,
    photoHeight: 1200,
  },
  6: {
    assetPath: '/project-07',
    pageDirectory: 'pages',
    pages: [
      'Curious Explorer 儿童自然探索相机',
      '儿童户外探索的用户调研与行为记录',
      '设计定位、灵感与形态草图',
      '手持相机在草地上探索的场景',
      '自然探索相机的静物渲染',
      '手柄旋转与不同使用形态',
      '机身拨轮与按键细节',
      '相机镜头与展开的手柄',
      '自然探索相机交互界面设计',
      '模型制作、装配与结构草图',
      '儿童在户外举起相机',
      '儿童在花丛中使用相机',
    ],
    photos: [
      '设计工作室全景',
      '团队在工作台上查阅设计资料',
      { description: '展板上的彩色调研便签', width: 1200, height: 1600 },
      '团队在展板前整理便签',
      '工作台上的参考图与手绘草图',
      '团队围绕便签展板交流',
    ],
    photoWidth: 1600,
    photoHeight: 1200,
  },
  7: {
    assetPath: '/project-08',
    pageDirectory: 'pages',
    pages: [
      'WARM DRYER 可烘衣取暖器',
      '设计灵感与支架形态草图',
      '可烘衣取暖器的整体形态与设计说明',
      '产品局部细节与样机测试',
      '产品结构爆炸图与不同组合形态',
      '配套应用交互界面',
      '使用情境分镜与产品参数',
      '客厅里的衣物烘干场景',
      '卧室里的夜间使用场景',
    ],
  },
  8: {
    assetPath: '/project-09',
    pageDirectory: 'pages',
    pages: [
      'POWSPUY 线机一体式户外电源',
      '户外用电的场景调研与需求分析',
      '户外电源的形态草图与设计推演',
      '从草地上的电源为露营桌供电',
      '傍晚草地上的电源与伸展的照明灯',
      '越野车旁的户外电源',
      '产品正反面与展开的部件',
      '产品细节与模块展示',
    ],
    photos: [
      '团队围绕工作台讨论设计',
      '从上方拍摄的设计工作室',
      '团队在工作室一角交流',
      '团队在电脑上查看设计方案',
      '工作台上的电脑与设计资料',
      '透过工作室的木架看团队协作',
    ],
    photoWidth: 1600,
    photoHeight: 1200,
  },
  9: {
    assetPath: '/project-10',
    pageDirectory: 'pages',
    pages: [
      'AROMA EXTRACTOR DIY 精油萃取机',
      '精油萃取市场、竞品与用户调研',
      '产品形态灵感与设计草图',
      '精油萃取机与植物原料',
      '萃取容器内的原料与配套应用界面',
      '手机端萃取操作与出液细节',
      '配套应用的控制界面',
      '三种配色的精油萃取机',
      '精油萃取的使用分镜与产品参数',
    ],
    photos: [
      '团队围绕彩色便签展板讨论',
      { description: '在电脑旁手写设计便签', width: 1200, height: 1600 },
      { description: '工作台上的设计资料与协作现场', width: 1200, height: 1600 },
      '团队在展板与屏幕前讨论方案',
      { description: '团队围在电脑旁查看设计进展', width: 1200, height: 1600 },
      '在屏幕前讲解设计方案',
    ],
    photoWidth: 1600,
    photoHeight: 1200,
  },
  10: {
    assetPath: '/project-11',
    pageDirectory: 'pages',
    pages: [
      'MOVE CHARGE 动感交互移动电源',
      '便携充电的用户场景与设计定位',
      '产品形态灵感与草图',
      '模型制作与装配过程',
      '斜挎移动电源的功能设计',
      '产品细节与手持样机测试',
      '手提与斜挎的使用场景',
    ],
    photos: [
      '设计工作室全景与桌面参考资料',
      '团队围在工作台前交流',
      '团队在展板前讨论方案',
      '工作室里的集体设计讨论',
      '成员在电脑旁查看设计进展',
      '团队在工作台上整理设计素材',
      '小组围绕电脑交流',
      '在草图展板前讲解设计',
    ],
    photoWidth: 1706,
    photoHeight: 1279,
  },
  11: {
    assetPath: '/project-12',
    pageDirectory: 'pages',
    pages: [
      'OUTASK+PUBLIC 公共空间物理灭蚊装置',
      '设计规划与项目阶段',
      '产品设计背景',
      '公共空间的灭蚊需求',
      '用户画像',
      '灭蚊方式与产品案例分析',
      '同类产品对比',
      '实地调研与设计记录',
      '相关人群与利益关系分析',
      '产品形态与材质灵感',
      '初步造型草图',
      '装置外壳与格栅形态推演',
      '方案对比与选择',
      '产品结构与多视图',
      '产品整体渲染图',
      '部件爆炸图',
      '外壳与集蚊部件细节',
      '安装方式与产品细节',
      '设计总结',
    ],
  },
  12: {
    assetPath: '/project-13',
    pageDirectory: 'pages',
    pages: [
      'Mintu 导盲鞍主视觉',
      '导盲出行的设计背景',
      '导盲犬协助通行的场景分镜',
      '日常出行场景观察',
      '设计调研与过程记录',
      '产品草图与设计推演',
      '材质、结构与造型参考',
      '导盲鞍的产品设计说明',
      '过街场景与信号灯提示',
      '城市道路上的同行场景',
      '导盲鞍部件与障碍提示',
      '室内通行场景',
      '导盲鞍配套手机界面',
      '连接件、把手与穿戴细节',
      '导盲出行场景分镜回顾',
      'Mintu 导盲鞍结尾页',
    ],
    photos: [
      '屏幕上的导盲鞍建模方案',
      '团队在工作室整理设计方案',
      { description: '工作台上的模型制作现场', width: 1200, height: 1600 },
      '团队在便签展板前讨论',
      '小组围坐在电脑和工作台旁',
      '团队在工作台上制作样机',
      '成员共同检查样机细节',
      { description: '在工作室手工制作样机', width: 1200, height: 1600 },
      { description: '在工作台旁检查模型部件', width: 1200, height: 1600 },
      { description: '白色样机部件特写', width: 1200, height: 1600 },
      '工作室全景与展板讨论',
      { description: '项目获奖证书', width: 1130, height: 1600 },
      { description: 'Mintu 导盲鞍样机实拍', width: 1200, height: 1601 },
      '在工作台上制作导盲鞍白色样机',
      { description: '手工上色与样机细节处理', width: 1200, height: 1600 },
    ],
    photoWidth: 1600,
    photoHeight: 1200,
  },
  13: {
    assetPath: '/project-14',
    pageDirectory: 'pages',
    pages: [
      { description: 'Yuunxi 排烟制冷一体集成设计总览', width: 1862, height: 668 },
      { description: '一体式排烟制冷设备正面主视觉', width: 1862, height: 783 },
      { description: '产品功能与烹饪场景概览', width: 1862, height: 933 },
      '厨房油烟场景与设计背景',
      '厨房温度分布热力图',
      '烹饪问题与功能需求分析',
      '同类排烟产品对比',
      '排烟制冷设备的布局方案',
      '结构组合与方案推演',
      '产品外观与材质参考',
      '排烟与送风结构展示',
      '配套手机界面设计',
      '设备控制面板与功能展示',
      '送风口与操作部件细节',
      '厨房中的送风与排烟场景',
      '设备安装场景与外观渲染',
      '产品建模与造型迭代',
      '样机制作过程',
    ],
    photos: [
      { description: '在工作台上给样机喷涂', width: 683, height: 513 },
      { description: '样机正面与制作现场', width: 810, height: 512 },
      { description: '在电脑旁查看设计资料', width: 849, height: 636 },
      { description: '团队围绕工作台协作', width: 482, height: 360 },
      { description: '团队共同组装样机', width: 683, height: 513 },
      { description: '手工修整样机面板', width: 767, height: 575 },
      { description: '完成后的排烟制冷设备样机', width: 767, height: 575 },
    ],
  },
  14: {
    assetPath: '/project-15',
    pageDirectory: 'pages',
    pages: [
      'miro 免淘米自动电饭煲',
      '自动电饭煲的设计背景',
      '电饭煲竞品分析',
      '用户旅程图',
      '用户画像与烹饪需求',
      '产品造型意向与参考',
      '产品设计定义',
      '产品造型草图与模型',
      '电饭煲正面渲染',
      '电饭煲底部与侧面渲染',
      '打开的盛饭抽屉与顶部控制面板',
      { description: '电饭煲顶部的蒸汽出口特写', width: 2880, height: 1785 },
      '电饭煲储米与储水部件细节',
      '顶部操作区与抽屉细节',
    ],
    photos: [
      '团队在草图墙旁讨论与绘制方案',
      { description: '在展板上绘制电饭煲草图', width: 2275, height: 1279 },
      { description: '展板上的产品造型草图特写', width: 1080, height: 608 },
      '团队在工作室查看设计资料',
      '成员围绕长桌交流设计方案',
      { description: '在展板上张贴产品草图', width: 2275, height: 1279 },
      '从工作台另一侧记录团队协作',
    ],
    photoWidth: 1706,
    photoHeight: 1279,
  },
  15: {
    assetPath: '/project-16',
    pageDirectory: 'pages',
    pageWidth: 3064,
    pageHeight: 1440,
    pages: [
      'LNM×NIV 冬日通勤高效融冰设备',
      '冬季车辆结冰的使用场景与调研',
      '用户观察与融冰工具对比',
      '融冰设备的造型与结构推演',
      '手持设备融化车窗冰层',
      '车窗、门把手与后视镜的融冰场景',
      '车身不同部位的使用方式与产品配色',
      '融冰设备的部件爆炸图',
      '样机测试与产品细节',
      '冬日通勤融冰流程分镜',
    ],
  },
  16: {
    assetPath: '/project-17',
    pageDirectory: 'pages',
    pages: [
      'Aquavad 便捷式负压口腔清洁设备',
      '口腔清洁产品对比',
      '形态、材质与结构参考',
      '面向老年用户的口腔清洁设计说明',
      '展开状态下的产品全貌',
      '机身背面与刷头角度',
      '透明液仓与手绳细节',
      '保护盖与机身顶部接口',
      '刷头与机身顶部',
      '刷头刷毛与吸入口细节',
      '顶部接口与可拆卸盖',
      '机身电源键与操作区',
      '收纳、开盖与使用状态对比',
    ],
  },
  17: {
    assetPath: '/project-18',
    pageDirectory: 'pages',
    pages: [
      'Aura 等离子美容仪主视觉',
      '设计定位、造型参考与草图',
      '美容仪整体形态与空间渲染',
      '美容仪正面与背面细节',
      '环形屏幕与机身侧面渲染',
      '美容仪的三种配色',
      '设备屏幕与操作界面设计',
      '美容护理使用场景',
    ],
    photos: [
      { description: '从工作台看设计工作室全景', width: 1706, height: 1279 },
      '小组在电脑与工作台旁交流',
      '从上方记录团队协作现场',
      '团队在工作室查看设计方案',
    ],
    photoWidth: 1600,
    photoHeight: 1200,
  },
  18: {
    assetPath: '/project-19',
    pageDirectory: 'pages',
    pages: [
      'NOMAD 单兵摄影师行李系统',
      '单人摄影出行的场景与设计背景',
      '摄影师用户画像',
      '行李系统的概念草图',
      '造型与材质意向',
      '行李系统的设计定位',
      '行李箱与器材箱的组合展示',
      '三层收纳结构',
      '前侧收纳区的开启方式',
      '箱体连接处的卡扣细节',
      '箱体分离与连接结构',
      '器材箱与行李箱的分离状态',
      '拉链与锁具特写',
      '行李箱脚轮特写',
      '打开的摄影器材收纳箱',
      '行李箱内部的分区收纳',
    ],
    photos: [
      '团队围坐在工作室长桌旁',
      '在草图墙旁讨论与绘制方案',
      { description: '在草图墙上绘制产品方案', width: 2275, height: 1279 },
      { description: '在展板上张贴设计草图', width: 2275, height: 1279 },
      '从工作台另一侧记录小组讨论',
      '团队在工作室查看电脑上的设计资料',
    ],
    photoWidth: 1706,
    photoHeight: 1279,
  },
  19: {
    assetPath: '/project-20',
    pageDirectory: 'pages',
    pageWidth: 2880,
    pageHeight: 1552,
    pages: [
      '骏岁如歌音乐月历主视觉',
      '音乐月历的不同月份展示',
      '转动把手切换月份',
      '月历转轴与八音盒的模块结构',
      '十二个月的月历版式',
    ],
    photos: [
      '团队在电脑旁讨论设计方案',
      '工作台上的设计协作',
      '团队在展板前交流',
      '团队在工作室整理设计资料',
      { description: '在工作台上手工制作样机', width: 1200, height: 1600 },
    ],
    photoWidth: 1600,
    photoHeight: 1200,
  },
  20: {
    assetPath: '/project-21',
    pageDirectory: 'pages',
    pageWidth: 1920,
    pageHeight: 1080,
    pages: [
      '丹霞微景艺产品与包装全览',
      '微缩景观系列与设计理念',
      '丹霞地貌原型与造型转译',
      '茶壶峰模型与包装',
      '微缩景观的摆放场景',
      { description: '景观模型、材质与基座细节', width: 1280, height: 720 },
      '透明罩上的地理坐标标识',
      '丹霞微景艺系列包装陈列',
      '四款丹霞地貌造型线稿',
    ],
    photos: [
      '团队在便签展板前讨论',
      '在电脑上整理设计资料',
      '小组围坐在设计工作台旁',
      '设计工作室全景',
      '团队围绕电脑协作',
      '团队在调研展板前交流',
    ],
    photoWidth: 1600,
    photoHeight: 1200,
  },
  22: {
    assetPath: '/project-23',
    pageDirectory: 'pages',
    pages: [
      { description: 'MoxiLife 电子艾灸仪整体与背面', width: 1011, height: 668 },
      { description: '艾灸仪局部形态渲染', width: 1014, height: 670 },
      { description: '产品灵感、形态草图与配色', width: 1085, height: 612 },
      { description: '艾灸模块的零部件结构', width: 1323, height: 459 },
      { description: '穿戴主体与连接带结构', width: 1274, height: 655 },
      { description: '艾灸模块的部件爆炸图', width: 955, height: 631 },
      { description: '佩戴与操作流程分镜', width: 1107, height: 663 },
    ],
  },
  23: {
    assetPath: '/project-24',
    pageDirectory: 'pages',
    pageWidth: 3064,
    pageHeight: 1440,
    pages: [
      'Luune 智能引路设备主视觉',
      '无障碍出行场景与问题调研',
      '引路设备的概念草图',
      '设备佩戴状态与设计说明',
      '产品功能与街道使用场景',
      '机身细节与交互结构',
      '出行路线与交互场景',
      '夜间佩戴与灯光效果',
      '智能引路的使用场景分镜',
    ],
  },
  24: {
    assetPath: '/project-25',
    pageDirectory: 'pages',
    pages: [
      'OceanFun 智能全脸浮潜面罩与水下场景',
      '面罩功能与水下拍摄体验',
      '水下定位与同伴位置提示',
      '三款面罩外观与部件细节',
      '海洋生物识别与水下提示界面',
      '面罩功能与浮潜使用场景总览',
    ],
  },
  25: {
    assetPath: '/project-26',
    pageDirectory: 'pages',
    pageWidth: 2000,
    pageHeight: 1124,
    pages: [
      'CompoSeq 社区厨余堆肥站主视觉',
      { description: '堆肥站在社区街道上的摆放场景', width: 1820, height: 1024 },
      { description: '居民在堆肥站前操作设备', width: 1448, height: 928 },
      { description: '向堆肥站投放厨余', width: 1672, height: 2508 },
      { description: '从设备收取兑换代币', width: 2110, height: 1332 },
      { description: '取用堆肥为植物添土', width: 1314, height: 998 },
      { description: '代币出口与机身细节', width: 1493, height: 839 },
      '打开的圆形交互面板与投放口',
      { description: '堆肥站底部结构特写', width: 674, height: 953 },
      { description: '打开的堆肥收集仓', width: 2730, height: 1535 },
    ],
    photos: [
      '团队在设计展板前交流',
      '在电脑旁整理作品资料',
      '从工作台上方记录团队讨论',
      '工作室内的协作现场',
      '团队围绕电脑推进设计',
      '在展板前交流设计方案',
    ],
    photoWidth: 1600,
    photoHeight: 1200,
  },
  26: {
    assetPath: '/project-27',
    pageDirectory: 'pages',
    pageWidth: 3064,
    pageHeight: 1440,
    pages: [
      'Legooor 模块化行李滑板车主视觉',
      '短途通勤与携带行李的场景调研',
      '模块化行李滑板车的造型草图',
      '在城市街道骑行的产品场景',
      '行李模块与城市出行场景',
      '滑板车轮组、拉杆与模块细节',
      '骑行视角与夜间出行场景',
      '拖行与骑行模式的使用分镜',
    ],
  },
}

export default function ProjectPortfolio({ portfolio }) {
  const processRef = useRef(null)
  const { assetPath, pageDirectory, pages, pageWidth = 2880, pageHeight = 1620, photos, photoWidth, photoHeight, demo: Demo } = portfolio
  const pagePath = `${assetPath}/${pageDirectory}`

  useGSAP(() => {
    const process = processRef.current
    if (!process) return

    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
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
      {Demo && <Demo />}
      {pages.map((page, index) => {
        const { description, width = pageWidth, height = pageHeight } =
          typeof page === 'string' ? { description: page } : page
        return (
          <figure className="neatpawPage" key={description}>
            <picture className="neatpawPage__visual" data-work-image>
              <source media="(max-width: 760px)" srcSet={`${pagePath}/${index + 1}-small.webp`} />
              <img src={`${pagePath}/${index + 1}.webp`} alt={description} width={width} height={height} loading={index === 0 ? 'eager' : 'lazy'} decoding="async" />
            </picture>
            <figcaption className="neatpawPage__number">{String(index + 1).padStart(2, '0')} / {String(pages.length).padStart(2, '0')}</figcaption>
          </figure>
        )
      })}
      {photos?.length > 0 && (
        <section className="neatpawProcess" ref={processRef} aria-labelledby="neatpaw-process-title">
          <h3 id="neatpaw-process-title">设计过程剪影</h3>
          <div className="neatpawProcess__grid">
            {photos.map((photo, index) => {
              const { description, width = photoWidth, height = photoHeight } =
                typeof photo === 'string' ? { description: photo } : photo
              return (
                <figure className="neatpawProcess__photo" key={description} style={{ aspectRatio: `${width} / ${height}` }} data-work-image>
                  <img src={`${assetPath}/process/${index + 1}.webp`} alt={description} width={width} height={height} loading="lazy" decoding="async" />
                </figure>
              )
            })}
          </div>
        </section>
      )}
    </>
  )
}
