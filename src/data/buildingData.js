// 台灣電力公司 鹿港一次配電變電所(D/S) 土建統包改建工程
// 依據核定建築細部設計圖說 (1140224) A2-2 ~ A2-8、A3-1 ~ A3-2、A4-1 建立
// 座標系統：單位 公尺 (m)
// 原點 (0, 0) = 軸線 1 (西) × 軸線 A (北)
// +X 向東 (1→9 = 58.45m), +Z 向南 (A→E = 25.80m), +Y 向上 (GL = 0.00m)

export const BUILDING_META = {
  projectName: '鹿港一次配電變電所(D/S) 土建統包改建工程',
  drawingRef: '鹿港DS建築細部設計圖說 1140224 (A2-2~A2-8, A3-1~A3-2, A4-1)',
  totalWidth: 58.45,
  totalDepth: 25.8,
  gridX: [
    { label: '1', pos: 0.0 },
    { label: '2', pos: 10.9 },
    { label: '3', pos: 16.95 },
    { label: '4', pos: 20.95 },
    { label: '5', pos: 29.95 },
    { label: '6', pos: 34.95 },
    { label: '7', pos: 39.45 },
    { label: '8', pos: 49.45 },
    { label: '9', pos: 58.45 }
  ],
  gridZ: [
    { label: 'A', pos: 0.0 },
    { label: 'B', pos: 5.8 },
    { label: 'C', pos: 9.8 },
    { label: 'D', pos: 13.8 },
    { label: 'E', pos: 25.8 }
  ]
};

export const SAFETY_STANDARDS = {
  guardrail: {
    id: 'guardrail',
    label: '臨時施工護欄',
    shortLabel: '護欄',
    color: '#f97316',
    badgeBg: 'rgba(249, 115, 22, 0.18)',
    regulationTitle: '《營造安全衛生設施標準》第 20 條',
    specs: [
      '上欄杆高度 95 cm（法定 90 cm 以上），中欄杆高度 50 cm（上下淨距 ≤ 55 cm）',
      '底部密接設 12 cm 黃黑警示腳趾板（法定 10 cm 以上、厚度 ≥ 1 cm）',
      '鋼管直徑 ≥ 3.8 cm，立柱間距 ≤ 2.0 m，可承受任意方向 75 kgw 荷重',
      '護欄前方 2 m 內樓板不得堆放物料、設備或架設梯子',
      '原圖永久欄杆及樓梯側邊均於施工階段先以臨時性安全護欄防護'
    ]
  },
  safety_net: {
    id: 'safety_net',
    label: '電梯井護欄 ＋ 防墜安全網',
    shortLabel: '安全網+護欄',
    color: '#10b981',
    badgeBg: 'rgba(16, 185, 129, 0.18)',
    regulationTitle: '《營造安全衛生設施標準》第 20 條、第 22 條',
    specs: [
      '各樓層電梯井出入口設置 95 cm 以上標準施工護欄（含中欄杆、腳趾板與危險警示牌）',
      '電梯井內部張掛符合 CNS 14252 / CNS 16079 標準之防墜安全網',
      '工作面至安全網攔截高度不得超過 7 m（本案每 2 層樓張掛一道，並維持網下淨空）',
      '每週定期檢查並隨時清除網上雜物碎片'
    ]
  },
  cover: {
    id: 'cover',
    label: '防墜覆蓋板（護蓋）',
    shortLabel: '覆蓋板',
    color: '#eab308',
    badgeBg: 'rgba(234, 179, 8, 0.2)',
    regulationTitle: '《營造安全衛生設施標準》第 21 條',
    specs: [
      '適用於小型預留孔洞、管道間與電纜穿孔，具人員安全通行強度',
      '四角以防位移角鋼／膨脹螺絲固定，防止滑溜、掉落、掀出或移動',
      '表面漆以警示黃色並標示黑色警告文字「開口危險 嚴禁掀開」',
      '護蓋上方嚴禁放置機動設備或重物（柵狀構造柵條間距 ≤ 3 cm）'
    ]
  }
};

export const FLOORS = [
  {
    id: 'B1F',
    name: 'B1F 地下一層',
    elevation: -4.4,
    height: 5.0,
    slabThickness: 0.3,
    officialArea: 945.12,
    description: '地下一層電纜整理室 B01、甲梯 B03、緩衝室 B02/B04、乙梯 B05、下沉電梯機坑 B06 (-105cm) 及儲水池 B07（下方為 -640cm 筏基層）',
    slabs: [
      // 甲梯 B03 + 緩衝室 B02 (一整塊)
      { id: 'B1F-stairA', x1: 16.95, z1: 5.8, x2: 20.95, z2: 13.8, yOffset: 0 },
      // 北側 儲水池 B07 + 北段電纜整理室
      { id: 'B1F-north', x1: 20.95, z1: 0.0, x2: 36.8, z2: 13.8, yOffset: 0 },
      // 主體 B01 電纜整理室 (軸線 2~7, D~E)
      { id: 'B1F-south', x1: 10.9, z1: 13.8, x2: 39.45, z2: 25.8, yOffset: 0 },
      // 東中核心 緩衝室 B04 + 電梯機坑 B06 + 乙梯 B05 + 電纜室 (一整塊包覆機坑不切縫)
      { id: 'B1F-eastcore', x1: 39.45, z1: 9.8, x2: 49.45, z2: 25.8, yOffset: 0 },
      // 東側電纜整理室
      { id: 'B1F-east', x1: 49.45, z1: 9.8, x2: 58.45, z2: 25.8, yOffset: 0 }
    ],
    // 地下室 RC 擋土外牆 (厚 30cm，深灰混凝土質感)
    exteriorWalls: [
      { x1: 10.9, z1: 25.8, x2: 58.45, z2: 25.8, height: 5.0, style: 'mid_grey' },
      { x1: 58.45, z1: 9.8, x2: 58.45, z2: 25.8, height: 5.0, style: 'mid_grey' },
      { x1: 36.8, z1: 9.8, x2: 58.45, z2: 9.8, height: 5.0, style: 'mid_grey' },
      { x1: 36.8, z1: 0.0, x2: 36.8, z2: 9.8, height: 5.0, style: 'mid_grey' },
      { x1: 20.95, z1: 0.0, x2: 36.8, z2: 0.0, height: 5.0, style: 'mid_grey' },
      { x1: 20.95, z1: 0.0, x2: 20.95, z2: 5.8, height: 5.0, style: 'mid_grey' },
      { x1: 16.95, z1: 5.8, x2: 20.95, z2: 5.8, height: 5.0, style: 'mid_grey' },
      { x1: 16.95, z1: 5.8, x2: 16.95, z2: 13.8, height: 5.0, style: 'mid_grey' },
      { x1: 10.9, z1: 13.8, x2: 16.95, z2: 13.8, height: 5.0, style: 'mid_grey' },
      { x1: 10.9, z1: 13.8, x2: 10.9, z2: 25.8, height: 5.0, style: 'mid_grey' }
    ],
    interiorWalls: [
      { x1: 20.95, z1: 5.8, x2: 20.95, z2: 13.8, doorAt: 0.72 },
      { x1: 39.45, z1: 9.8, x2: 39.45, z2: 17.5, doorAt: 0.65 },
      { x1: 39.45, z1: 17.5, x2: 49.45, z2: 17.5, doorAt: 0.2 }
    ],
    spaces: [
      {
        id: 'B1F-B01',
        code: 'B01',
        name: 'B1F 地下電纜整理室',
        bounds: { x1: 10.9, z1: 5.8, x2: 58.45, z2: 25.8 },
        area: 752.0,
        spawn: { x: 26.5, z: 18.5, yaw: -Math.PI * 0.25 },
        note: '全棟地下電纜匯整核心空間 (FL -4.40m，樓高 5.0m)，含集水坑、地下室水位監測人孔及南側電纜涵洞開口'
      },
      {
        id: 'B1F-B02',
        code: 'B02/B03',
        name: 'B1F 甲梯及緩衝室',
        bounds: { x1: 16.95, z1: 5.8, x2: 20.95, z2: 13.8 },
        area: 42.0,
        spawn: { x: 18.8, z: 12.6, yaw: 0 },
        note: '西側地下逃生梯 (往 1F 上 25 階) 與緩衝室，樓梯側邊設臨時安全護欄'
      },
      {
        id: 'B1F-B04',
        code: 'B04/B05/B06',
        name: 'B1F 緩衝室、電梯機坑及乙梯',
        bounds: { x1: 39.45, z1: 9.8, x2: 49.45, z2: 17.5 },
        area: 86.0,
        spawn: { x: 42.6, z: 11.4, yaw: Math.PI },
        note: '電梯機坑 B06 下沉 -105cm (FL -5.45m)，坑口圍設標準施工護欄；乙梯上通 1F'
      },
      {
        id: 'B1F-B07',
        code: 'B07',
        name: 'B1F 儲水池 (3T) 區',
        bounds: { x1: 20.95, z1: 0.0, x2: 36.8, z2: 5.8 },
        area: 65.1,
        spawn: { x: 28.5, z: 4.5, yaw: Math.PI * 0.5 },
        note: '北側地下儲水池區 (3T)，原圖註記設護欄、爬梯及檢修人孔'
      }
    ],
    openings: [
      {
        id: 'B1F-OP-01',
        spaceId: 'B1F-B04',
        name: 'B1F 電梯機坑 B06 (320×340，下沉 -105cm 深坑)',
        kind: 'hole',
        protection: 'guardrail',
        x: 42.7, z: 14.4, w: 3.2, d: 3.4,
        fallHeight: 1.05,
        note: 'A2-2 圖示「電梯機坑 B06 (-105)」，大面積下沉機坑四周設 95cm 臨時施工護欄'
      },
      {
        id: 'B1F-OP-02',
        spaceId: 'B1F-B04',
        name: 'B1F 乙梯 B05 上樓梯段側邊 (往 1F 上 25 階，北側進出)',
        kind: 'edge',
        protection: 'guardrail',
        area: 5.4,
        fallHeight: 2.5,
        segments: [
          { x1: 44.55, z1: 16.2, x2: 47.85, z2: 16.2 },
          { x1: 47.85, z1: 12.6, x2: 47.85, z2: 16.2 }
        ],
        note: '乙梯北側進出面向電梯廳、南側為休息平台，取消實牆時三面改設臨時施工護欄'
      },
      {
        id: 'B1F-OP-03',
        spaceId: 'B1F-B02',
        name: 'B1F 甲梯 B03 上樓梯段側邊 (往 1F 上 25 階)',
        kind: 'edge',
        protection: 'guardrail',
        area: 4.8,
        fallHeight: 2.5,
        segments: [
          { x1: 17.65, z1: 8.15, x2: 20.35, z2: 8.15 },
          { x1: 20.35, z1: 8.15, x2: 20.35, z2: 11.4 }
        ],
        note: '甲梯下端起跑及中段梯側臨邊，原圖欄杆改設臨時施工護欄'
      },
      {
        id: 'B1F-OP-04',
        spaceId: 'B1F-B01',
        name: 'B1F 中段集水坑 (100×100)',
        kind: 'hole',
        protection: 'cover',
        x: 27.6, z: 11.2, w: 1.0, d: 1.0,
        fallHeight: 1.5,
        note: 'A2-2 圖示「集水坑」(中央管道區旁)，原圖附蓋板，施工期設黃色防位移覆蓋板'
      },
      {
        id: 'B1F-OP-05',
        spaceId: 'B1F-B01',
        name: 'B1F 東側集水坑 (100×100)',
        kind: 'hole',
        protection: 'cover',
        x: 50.8, z: 16.8, w: 1.0, d: 1.0,
        fallHeight: 1.5,
        note: 'A2-2 圖示「集水坑」(乙梯東側)，設黃色防位移警示覆蓋板'
      },
      {
        id: 'B1F-OP-06',
        spaceId: 'B1F-B01',
        name: '地下室水位監測人孔 A (70×70)',
        kind: 'hole',
        protection: 'cover',
        x: 24.4, z: 10.6, w: 0.7, d: 0.7,
        fallHeight: 2.0,
        note: 'A2-2 圖示「地下室水位監測人孔蓋板」，下通筏基層 (-640cm)，設警示黃色覆蓋板'
      },
      {
        id: 'B1F-OP-07',
        spaceId: 'B1F-B01',
        name: '地下室水位監測人孔 B (70×70)',
        kind: 'hole',
        protection: 'cover',
        x: 45.6, z: 10.6, w: 0.7, d: 0.7,
        fallHeight: 2.0,
        note: 'A2-2 圖示「70×70 地下室水位監測人孔蓋板」(乙梯北側)，設警示黃色覆蓋板'
      },
      {
        id: 'B1F-OP-08',
        spaceId: 'B1F-B01',
        name: '南側西段電纜涵洞預留口 (240×120)',
        kind: 'hole',
        protection: 'guardrail',
        x: 27.6, z: 24.9, w: 2.4, d: 1.2,
        fallHeight: 1.8,
        note: 'A2-2 圖示「電纜涵洞 (240×600cm)」南側進線坑口，大開口圍設臨時施工護欄'
      },
      {
        id: 'B1F-OP-09',
        spaceId: 'B1F-B01',
        name: '南側東段電纜涵洞預留口 (240×120)',
        kind: 'hole',
        protection: 'guardrail',
        x: 47.4, z: 24.9, w: 2.4, d: 1.2,
        fallHeight: 1.8,
        note: 'A2-2 圖示「電纜涵洞 (240×600cm)」南側東段進線坑口，圍設臨時施工護欄'
      },
      {
        id: 'B1F-OP-10',
        spaceId: 'B1F-B07',
        name: 'B07 儲水池 (3T) 旁檢修人孔開口 (80×80)',
        kind: 'hole',
        protection: 'cover',
        x: 26.2, z: 2.8, w: 0.8, d: 0.8,
        fallHeight: 2.0,
        note: 'A2-2 圖示「儲水池 (3T) 護欄及爬梯」，檢修人孔設黃色警示覆蓋板'
      }
    ]
  },

  {
    id: '1F',
    name: '1F 一層',
    elevation: 0.6,
    height: 4.0,
    slabThickness: 0.25,
    officialArea: 1100.41,
    description: '配電變壓器室(1/2號)、161kV GIS 室、文康室、緊急發電機室、電梯及甲乙梯（下方為 B1F 地下電纜整理室，深 5.0m）',
    slabs: [
      // 西側文康室區 (FL +0.30)
      { id: '1F-west', x1: 0.0, z1: 13.8, x2: 10.9, z2: 25.8, yOffset: -0.3 },
      // 北側 甲梯/男廁 (一整塊完整包覆甲梯井，不切縫)
      { id: '1F-stairA', x1: 16.95, z1: 5.8, x2: 20.95, z2: 13.8, yOffset: 0 },
      // 北側 二號變壓器室 + 冷卻器區 + 管道間 105
      { id: '1F-north', x1: 20.95, z1: 0.0, x2: 39.45, z2: 13.8, yOffset: 0 },
      // 主棟 161kV GIS 室
      { id: '1F-gis', x1: 10.9, z1: 13.8, x2: 39.45, z2: 25.8, yOffset: 0 },
      // 東中核心 電梯 107 + 乙梯 108 + 緊急發電機室 + 所內用電 (一整塊完整包覆電梯與乙梯，不切縫)
      { id: '1F-eastcore', x1: 39.45, z1: 9.8, x2: 49.45, z2: 25.8, yOffset: 0 },
      // 東側 一號配電變壓器室
      { id: '1F-tr1', x1: 49.45, z1: 9.8, x2: 58.45, z2: 25.8, yOffset: 0 }
    ],
    // 外牆輪廓段（具外觀配色標記：1F 為紅磚基座）
    exteriorWalls: [
      // 文康室 1F 外牆 (高 3.8m 至 2F 露台，地坪 yOffset -0.3)
      { x1: 0.0, z1: 13.8, x2: 10.9, z2: 13.8, height: 3.8, yOffset: -0.3, style: 'red_brick', windows: 2 },
      { x1: 0.0, z1: 13.8, x2: 0.0, z2: 25.8, height: 3.8, yOffset: -0.3, style: 'red_brick', windows: 3 },
      { x1: 0.0, z1: 25.8, x2: 10.9, z2: 25.8, height: 3.8, yOffset: -0.3, style: 'red_brick', doorAt: 0.65, windows: 2 },
      // 南向主外牆 (軸線 2~9, Z=25.8)
      { x1: 10.9, z1: 25.8, x2: 58.45, z2: 25.8, height: 4.0, style: 'red_brick', windows: 6 },
      // 東向主外牆 (軸線 9, Z=9.8~25.8)
      { x1: 58.45, z1: 9.8, x2: 58.45, z2: 25.8, height: 4.0, style: 'red_brick', doorAt: 0.35, louver: true },
      // 北向東段 (軸線 7~9, Z=9.8)
      { x1: 39.45, z1: 9.8, x2: 58.45, z2: 9.8, height: 4.0, style: 'red_brick', doorAt: 0.35 },
      // 冷卻器區東側 (軸線 7, Z=0~9.8)
      { x1: 39.45, z1: 0.0, x2: 39.45, z2: 9.8, height: 4.0, style: 'red_brick', louver: true },
      // 北向最北段 (軸線 4~7, Z=0)
      { x1: 20.95, z1: 0.0, x2: 39.45, z2: 0.0, height: 4.0, style: 'red_brick', windows: 2 },
      // 二號變壓器室西側 (軸線 4, Z=0~5.8)
      { x1: 20.95, z1: 0.0, x2: 20.95, z2: 5.8, height: 4.0, style: 'red_brick' },
      // 甲梯北側 (軸線 3~4, Z=5.8)
      { x1: 16.95, z1: 5.8, x2: 20.95, z2: 5.8, height: 4.0, style: 'red_brick' },
      // 甲梯西側 (軸線 3, Z=5.8~13.8)
      { x1: 16.95, z1: 5.8, x2: 16.95, z2: 13.8, height: 4.0, style: 'red_brick', doorAt: 0.78 },
      // 軸線 2~3 北側 (Z=13.8)
      { x1: 10.9, z1: 13.8, x2: 16.95, z2: 13.8, height: 4.0, style: 'red_brick', doorAt: 0.65 }
    ],
    // 室內隔間牆（均留門洞供漫遊自由通行）
    interiorWalls: [
      { x1: 10.9, z1: 13.8, x2: 10.9, z2: 25.8, doorAt: 0.25 },
      { x1: 20.95, z1: 5.8, x2: 20.95, z2: 13.8, doorAt: 0.72 },
      { x1: 34.95, z1: 0.0, x2: 34.95, z2: 9.8, doorAt: 0.82 },
      { x1: 20.95, z1: 9.8, x2: 39.45, z2: 9.8, doorAt: 0.2 },
      { x1: 20.95, z1: 13.8, x2: 39.45, z2: 13.8, doorAt: 0.15 },
      { x1: 39.45, z1: 9.8, x2: 39.45, z2: 25.8, doorAt: 0.18 },
      { x1: 49.45, z1: 9.8, x2: 49.45, z2: 25.8, doorAt: 0.35 },
      { x1: 39.45, z1: 17.5, x2: 49.45, z2: 17.5, doorAt: 0.25 },
      { x1: 44.35, z1: 17.5, x2: 44.35, z2: 25.8, doorAt: 0.25 }
    ],
    spaces: [
      {
        id: '1F-112',
        code: '112/114',
        name: '文康室、茶水間及無障礙廁所',
        bounds: { x1: 0.0, z1: 13.8, x2: 10.9, z2: 25.8 },
        area: 130.8,
        spawn: { x: 4.5, z: 20.0, yaw: -Math.PI * 0.45 },
        note: '1F 西側單層區（FL +0.30m），含多處通往地下室管井地板開口'
      },
      {
        id: '1F-103',
        code: '102/103',
        name: '甲梯及男廁區',
        bounds: { x1: 16.95, z1: 5.8, x2: 20.95, z2: 13.8 },
        area: 32.0,
        spawn: { x: 18.8, z: 12.6, yaw: 0 },
        note: '通往 B1F（下25階）與 2F 之西側主樓梯間，含樓梯側邊及管井開口'
      },
      {
        id: '1F-101',
        code: '101',
        name: '二號配電變壓器室 (NO.2 D.TR 室)',
        bounds: { x1: 20.95, z1: 0.0, x2: 34.95, z2: 9.8 },
        area: 137.2,
        spawn: { x: 27.5, z: 4.8, yaw: Math.PI * 0.15 },
        note: '挑空二層高大型變壓器室，鄰接冷卻器區與管道間'
      },
      {
        id: '1F-104',
        code: '104',
        name: '1F 冷卻器區',
        bounds: { x1: 34.95, z1: 0.0, x2: 39.45, z2: 9.8 },
        area: 44.1,
        spawn: { x: 37.2, z: 7.8, yaw: 0 },
        note: '東北側冷卻設備區，具通往 B1F 之大型電纜風井預留開口'
      },
      {
        id: '1F-105',
        code: '105',
        name: '1F 管道間 (電纜開孔區)',
        bounds: { x1: 20.95, z1: 9.8, x2: 39.45, z2: 13.8 },
        area: 74.0,
        spawn: { x: 22.8, z: 11.8, yaw: -Math.PI / 2 },
        note: '集中佈設雙排電力電纜地板開孔，直通下方 5m 深 B1F 電纜整理室'
      },
      {
        id: '1F-106',
        code: '106',
        name: '161 kV 氣體絕緣開關設備室 (GIS 室)',
        bounds: { x1: 10.9, z1: 13.8, x2: 39.45, z2: 25.8 },
        area: 342.6,
        spawn: { x: 18.6, z: 18.5, yaw: -Math.PI * 0.45 },
        note: '挑空二層高主設備大廳（詳 A7-4A）：含 10 處控制電纜孔(40×40)、14 處電力電纜孔(60×60)、西側進氣大開口及南側管井，下臨 5m 深 B1F 電纜室'
      },
      {
        id: '1F-107',
        code: '107/108',
        name: '1F 電梯廳、乙梯及走道',
        bounds: { x1: 39.45, z1: 9.8, x2: 49.45, z2: 17.5 },
        area: 77.0,
        spawn: { x: 42.8, z: 11.4, yaw: Math.PI },
        note: '電梯井下臨 B1F 機坑深達 6.05m，乙梯通往 B1F 與 2F'
      },
      {
        id: '1F-109',
        code: '109/110',
        name: '緊急發電機室及所內用電設備室',
        bounds: { x1: 39.45, z1: 17.5, x2: 49.45, z2: 25.8 },
        area: 83.0,
        spawn: { x: 46.8, z: 19.5, yaw: Math.PI },
        note: '所內用電設備室地板留設多處通往地下電纜室之小型穿孔'
      },
      {
        id: '1F-111',
        code: '111',
        name: '一號配電變壓器室 (NO.1 D.TR 室)',
        bounds: { x1: 49.45, z1: 9.8, x2: 58.45, z2: 25.8 },
        area: 144.0,
        spawn: { x: 52.8, z: 17.5, yaw: -Math.PI / 2 },
        note: '挑空二層高變壓器室，東側具大型排風管道地板預留開口'
      }
    ],
    openings: [
      {
        id: '1F-OP-01',
        spaceId: '1F-112',
        name: '文康室北側管道地板開口 (140×60)',
        kind: 'hole',
        protection: 'cover',
        yOffset: -0.3,
        x: 9.8, z: 14.4, w: 1.4, d: 0.6,
        fallHeight: 5.0,
        note: '圖示「管道140*60(地板開口)」，下通 B1F'
      },
      {
        id: '1F-OP-02',
        spaceId: '1F-112',
        name: '茶水間南側管道地板開口 (140×60)',
        kind: 'hole',
        protection: 'cover',
        yOffset: -0.3,
        x: 9.5, z: 21.8, w: 1.4, d: 0.6,
        fallHeight: 5.0,
        note: '圖示「管道140*60(地板開口)」，小開口設警示黃色覆蓋板'
      },
      {
        id: '1F-OP-03',
        spaceId: '1F-112',
        name: '無障礙廁所管道間 (25×70)',
        kind: 'hole',
        protection: 'cover',
        yOffset: -0.3,
        x: 8.1, z: 18.2, w: 0.35, d: 0.7,
        fallHeight: 5.0,
        note: '圖示「管道間 25×70」'
      },
      {
        id: '1F-OP-04',
        spaceId: '1F-103',
        name: '甲梯梯井及上下樓側邊 (往 B1F/2F)',
        kind: 'stair',
        protection: 'guardrail',
        x: 19.0, z: 9.8, w: 2.8, d: 3.4,
        fallHeight: 5.0,
        note: '甲梯 103 梯井與上下樓側邊，原圖欄杆改以臨時施工護欄防護'
      },
      {
        id: '1F-OP-05',
        spaceId: '1F-103',
        name: '甲梯北側 RC 管道地板開口 (80×320)',
        kind: 'hole',
        protection: 'guardrail',
        x: 19.8, z: 4.0, w: 0.8, d: 3.2,
        fallHeight: 5.0,
        note: '圖示「管道80×320(地板開口)」，長邊超過 3m 屬大開口，採護欄圍設'
      },
      {
        id: '1F-OP-06',
        spaceId: '1F-103',
        name: '甲梯西側管道間 (20×250)',
        kind: 'hole',
        protection: 'cover',
        x: 17.25, z: 10.0, w: 0.3, d: 2.5,
        fallHeight: 5.0,
        note: '圖示「管道間 20×250」，狹長小開口設固定式覆蓋板'
      },
      {
        id: '1F-OP-07',
        spaceId: '1F-104',
        name: '冷卻器區電纜風井開口 (220×220)',
        kind: 'hole',
        protection: 'guardrail',
        x: 37.2, z: 4.2, w: 2.2, d: 2.2,
        fallHeight: 5.0,
        note: '對應 B1F「電纜洞洞 220×220cm」，大開口設標準 95cm 護欄'
      },
      {
        id: '1F-OP-08',
        spaceId: '1F-105',
        name: '管道間北排電纜開孔群 A (150×30 ×2 + 50×30)',
        kind: 'hole',
        protection: 'cover',
        x: 26.8, z: 10.6, w: 3.5, d: 0.45,
        fallHeight: 5.0,
        note: '圖示 150/50/150 電纜地板開孔（原設計附壓花鋁蓋板，施工中以黃色護蓋覆蓋）'
      },
      {
        id: '1F-OP-09',
        spaceId: '1F-105',
        name: '管道間南排電纜開孔群 B (150×30 ×2 + 50×30)',
        kind: 'hole',
        protection: 'cover',
        x: 26.8, z: 13.0, w: 3.5, d: 0.45,
        fallHeight: 5.0,
        note: '對應 B1F 電纜整理室之南排預留電纜穿孔'
      },
      {
        id: '1F-OP-10',
        spaceId: '1F-105',
        name: '管道間東段北排電纜開孔群 C (75/70/70)',
        kind: 'hole',
        protection: 'cover',
        x: 32.2, z: 10.6, w: 3.0, d: 0.45,
        fallHeight: 5.0,
        note: '圖示 75/70/70 多組電纜地板開孔，通往地下室'
      },
      {
        id: '1F-OP-11',
        spaceId: '1F-105',
        name: '管道間東段南排電纜開孔群 D (75/70/50/70)',
        kind: 'hole',
        protection: 'cover',
        x: 32.2, z: 13.0, w: 3.0, d: 0.45,
        fallHeight: 5.0,
        note: '圖示 75/70/50/70 電纜地板開孔，設固定式黃色覆蓋板'
      },
      {
        id: '1F-OP-12',
        spaceId: '1F-106',
        name: 'GIS 室西側進氣格柵大開口 (200×130)',
        kind: 'hole',
        protection: 'guardrail',
        x: 12.2, z: 23.6, w: 1.3, d: 2.0,
        fallHeight: 5.0,
        note: '圖示「不鏽鋼安全格柵 200×130」，格柵安裝前屬大開口，設施工護欄'
      },
      {
        id: '1F-OP-13',
        spaceId: '1F-106',
        name: 'GIS 室南側管道間開口 A (60×30)',
        kind: 'hole',
        protection: 'cover',
        x: 18.8, z: 25.3, w: 0.6, d: 0.35,
        fallHeight: 5.0,
        note: '圖示「管道間 60×30」，設黃色覆蓋板'
      },
      {
        id: '1F-OP-14',
        spaceId: '1F-106',
        name: 'GIS 室南側管道間開口 B (190×20)',
        kind: 'hole',
        protection: 'cover',
        x: 31.8, z: 25.3, w: 1.9, d: 0.3,
        fallHeight: 5.0,
        note: '圖示「管道間 190×20」，狹長管井設固定覆蓋板'
      },
      {
        id: '1F-OP-15',
        spaceId: '1F-106',
        name: 'GIS 室東側地板開孔 (60×15)',
        kind: 'hole',
        protection: 'cover',
        x: 37.6, z: 14.3, w: 0.6, d: 0.25,
        fallHeight: 5.0,
        note: '圖示「地板開孔 60×15」'
      },
      // --- 161kV GIS 室預留地板開孔（依修訂詳圖 A7-4A：10 處控制電纜 40×40cm + 14 處電力電纜 60×60cm）---
      ...[21.6, 23.0, 24.4, 25.8, 27.2, 28.6, 30.85, 32.25, 33.65, 35.05].map((cx, i) => ({
        id: `1F-GIS-C${String(i + 1).padStart(2, '0')}`,
        spaceId: '1F-106',
        name: `161kV GIS 控制電纜開孔 #${i + 1} (40×40cm)`,
        kind: 'hole',
        protection: 'cover',
        x: cx,
        z: 15.25,
        w: 0.4,
        d: 0.4,
        fallHeight: 5.0,
        note: '詳圖 A7-4A 開孔資料：控制電纜用 400×400mm（共 10 處），下通 B1F 電纜整理室，設備安裝前設黃色防位移覆蓋板'
      })),
      ...[22.1, 23.6, 25.1, 26.6, 28.1, 32.3, 34.3].flatMap((px, colIdx) => [
        {
          id: `1F-GIS-P${String(colIdx * 2 + 1).padStart(2, '0')}`,
          spaceId: '1F-106',
          name: `161kV GIS 電力電纜開孔 #${colIdx * 2 + 1} (60×60cm 北排)`,
          kind: 'hole',
          protection: 'cover',
          x: px,
          z: 20.8,
          w: 0.6,
          d: 0.6,
          fallHeight: 5.0,
          note: '詳圖 A7-4A 開孔資料：電力電纜用 600×600mm（共 14 處），下通 B1F 電纜整理室，設備安裝前設黃色防位移覆蓋板'
        },
        {
          id: `1F-GIS-P${String(colIdx * 2 + 2).padStart(2, '0')}`,
          spaceId: '1F-106',
          name: `161kV GIS 電力電纜開孔 #${colIdx * 2 + 2} (60×60cm 南排)`,
          kind: 'hole',
          protection: 'cover',
          x: px,
          z: 22.0,
          w: 0.6,
          d: 0.6,
          fallHeight: 5.0,
          note: '詳圖 A7-4A 開孔資料：電力電纜用 600×600mm（共 14 處），下通 B1F 電纜整理室，設備安裝前設黃色防位移覆蓋板'
        }
      ]),
      {
        id: '1F-OP-16',
        spaceId: '1F-107',
        name: '1F 電梯井 107 (320×360，下通 B1F 機坑)',
        kind: 'elevator',
        protection: 'safety_net',
        x: 42.7, z: 14.4, w: 3.2, d: 3.6,
        fallHeight: 6.05,
        note: '電梯井下臨 B1F 機坑 (-105cm)，井口設 95cm 護欄＋井內設防墜安全網'
      },
      {
        id: '1F-OP-17',
        spaceId: '1F-107',
        name: '1F 乙梯 108 梯井及上下樓側邊',
        kind: 'stair',
        protection: 'guardrail',
        x: 46.2, z: 14.4, w: 3.4, d: 3.6,
        fallHeight: 5.0,
        note: '乙梯通往 B1F 與 2F，原圖欄杆於施工期均設臨時安全護欄'
      },
      {
        id: '1F-OP-18',
        spaceId: '1F-107',
        name: '電梯北側管道間 (120×30)',
        kind: 'hole',
        protection: 'cover',
        x: 44.5, z: 10.3, w: 1.2, d: 0.35,
        fallHeight: 5.0,
        note: '圖示「管道間 120×30」'
      },
      {
        id: '1F-OP-19',
        spaceId: '1F-109',
        name: '所內用電設備室電纜開孔群 (50×35 ×2 + 50×20 ×2)',
        kind: 'hole',
        protection: 'cover',
        x: 46.9, z: 22.8, w: 2.2, d: 1.2,
        fallHeight: 5.0,
        note: '設備盤下多處小型電纜孔，集中鋪設防位移黃色覆蓋板'
      },
      {
        id: '1F-OP-20',
        spaceId: '1F-111',
        name: '一號變壓器室東側排風管道大開口 (470×120)',
        kind: 'hole',
        protection: 'guardrail',
        x: 57.5, z: 18.8, w: 1.2, d: 4.7,
        fallHeight: 5.0,
        note: '圖示「排風管道 470×120」通往 B1F RC 管道，大開口圍設標準施工護欄'
      }
    ]
  },

  {
    id: '2F',
    name: '2F 二層',
    elevation: 4.6,
    height: 4.2,
    slabThickness: 0.25,
    officialArea: 334.77,
    description: '高挑空核心層：含 2F 露台/儲水池、管道間連絡通道、三面懸空「吊車維修平台 205」、消防器材室、電梯及甲乙梯',
    slabs: [
      // 西側 2F 露台與儲水池 207 (FL +4.40)
      { id: '2F-terrace', x1: 0.0, z1: 13.8, x2: 10.9, z2: 25.8, yOffset: -0.2 },
      // 甲梯 201 (軸線 3~4, B~D)
      { id: '2F-stairA', x1: 16.95, z1: 5.8, x2: 20.95, z2: 13.8, yOffset: 0 },
      // 中間管道間 202 & 連絡通道 (軸線 4~7, C~D)
      { id: '2F-pipe', x1: 20.95, z1: 9.8, x2: 39.45, z2: 13.8, yOffset: 0 },
      // 吊車維修平台 205 (軸線 6~7 之間伸入 161kV GIS 室挑空！FL +5.30)
      { id: '2F-crane', x1: 35.8, z1: 13.8, x2: 39.45, z2: 23.2, yOffset: 0.4 },
      // 電梯 203 + 乙梯 204 + 消防器材室 206 (軸線 7~8, C~E)
      { id: '2F-eastcore', x1: 39.45, z1: 9.8, x2: 49.45, z2: 25.8, yOffset: 0 }
    ],
    exteriorWalls: [
      // 2F 起外牆改為淺灰/米灰二丁掛磚，局部中灰跳色（參照渲染圖）
      { x1: 10.9, z1: 25.8, x2: 58.45, z2: 25.8, height: 4.2, style: 'light_grey', windows: 4 },
      { x1: 58.45, z1: 9.8, x2: 58.45, z2: 25.8, height: 4.2, style: 'light_grey', louver: true },
      { x1: 39.45, z1: 9.8, x2: 58.45, z2: 9.8, height: 4.2, style: 'light_grey' },
      { x1: 39.45, z1: 0.0, x2: 39.45, z2: 9.8, height: 4.2, style: 'mid_grey', louver: true },
      { x1: 20.95, z1: 0.0, x2: 39.45, z2: 0.0, height: 4.2, style: 'light_grey' },
      { x1: 20.95, z1: 0.0, x2: 20.95, z2: 5.8, height: 4.2, style: 'light_grey' },
      { x1: 16.95, z1: 5.8, x2: 20.95, z2: 5.8, height: 4.2, style: 'mid_grey' },
      { x1: 16.95, z1: 5.8, x2: 16.95, z2: 13.8, height: 4.2, style: 'mid_grey', windows: 1 },
      { x1: 10.9, z1: 13.8, x2: 16.95, z2: 13.8, height: 4.2, style: 'light_grey' },
      { x1: 10.9, z1: 13.8, x2: 10.9, z2: 25.8, height: 4.2, style: 'light_grey', doorAt: 0.12 }
    ],
    interiorWalls: [
      { x1: 20.95, z1: 5.8, x2: 20.95, z2: 13.8, doorAt: 0.72 },
      { x1: 39.45, z1: 9.8, x2: 39.45, z2: 25.8, doorAt: 0.25 },
      { x1: 39.45, z1: 17.5, x2: 49.45, z2: 17.5, doorAt: 0.15 }
    ],
    spaces: [
      {
        id: '2F-207',
        code: '207',
        name: '2F 露台及儲水池區 (文康室上方)',
        bounds: { x1: 0.0, z1: 13.8, x2: 10.9, z2: 25.8 },
        area: 130.8,
        spawn: { x: 5.5, z: 19.5, yaw: Math.PI * 0.75 },
        note: '開放式屋頂露台 (FL +4.40m)，三面外緣原圖花台/護欄改臨時安全護欄'
      },
      {
        id: '2F-201',
        code: '201',
        name: '2F 甲梯間',
        bounds: { x1: 16.95, z1: 5.8, x2: 20.95, z2: 13.8 },
        area: 32.0,
        spawn: { x: 18.8, z: 12.6, yaw: 0 },
        note: '連接 1F 與 3F 之樓梯間，含上下樓梯井及管井開孔'
      },
      {
        id: '2F-202',
        code: '202',
        name: '2F 管道間及中央連絡道',
        bounds: { x1: 20.95, z1: 9.8, x2: 39.45, z2: 13.8 },
        area: 74.0,
        spawn: { x: 25.0, z: 11.8, yaw: -Math.PI * 0.35 },
        note: '南北兩側分別俯瞰 1F 二號變壓器室與 161kV GIS 室大挑空（落差 4.0m）！'
      },
      {
        id: '2F-205',
        code: '205',
        name: '吊車維修平台 (三面懸空挑空區)',
        bounds: { x1: 35.8, z1: 13.8, x2: 39.45, z2: 23.2 },
        area: 34.3,
        spawn: { x: 37.6, z: 16.5, yaw: Math.PI * 0.65 },
        note: '伸入 161kV GIS 室上空 (FL +5.30m)，三面臨空落差 4.7m，原圖不鏽鋼欄杆改設臨時護欄'
      },
      {
        id: '2F-203',
        code: '203/204',
        name: '2F 電梯廳及乙梯間',
        bounds: { x1: 39.45, z1: 9.8, x2: 49.45, z2: 17.5 },
        area: 77.0,
        spawn: { x: 42.8, z: 11.4, yaw: Math.PI },
        note: '電梯井下臨 10m 深井道，乙梯通往 1F/3F'
      },
      {
        id: '2F-206',
        code: '206',
        name: '2F 消防器材室',
        bounds: { x1: 39.45, z1: 17.5, x2: 49.45, z2: 25.8 },
        area: 83.0,
        spawn: { x: 44.5, z: 21.5, yaw: -Math.PI / 2 },
        note: '東側緊鄰一號變壓器室二層高挑空（落差 4.0m），設臨邊施工護欄'
      }
    ],
    openings: [
      {
        id: '2F-OP-01',
        spaceId: '2F-207',
        name: '2F 露台三側樓板臨界邊緣 (北/西/南)',
        kind: 'edge',
        protection: 'guardrail',
        yOffset: -0.2,
        area: 17.0,
        fallHeight: 4.4,
        segments: [
          { x1: 0.15, z1: 13.95, x2: 10.75, z2: 13.95 },
          { x1: 0.15, z1: 13.95, x2: 0.15, z2: 25.65 },
          { x1: 0.15, z1: 25.65, x2: 10.75, z2: 25.65 }
        ],
        note: '原圖花台及屋頂欄杆處，施工階段全段設置 95cm 臨時施工護欄（總長 33.8m）'
      },
      {
        id: '2F-OP-02',
        spaceId: '2F-201',
        name: '2F 甲梯 201 梯井及上下樓側邊',
        kind: 'stair',
        protection: 'guardrail',
        x: 19.0, z: 9.8, w: 2.8, d: 3.4,
        fallHeight: 4.0,
        note: '上下樓梯側邊設臨時性斜向及水平施工護欄'
      },
      {
        id: '2F-OP-03',
        spaceId: '2F-201',
        name: '甲梯旁地板開口 (120×30) 與管道間 (20×250)',
        kind: 'hole',
        protection: 'cover',
        x: 20.3, z: 12.6, w: 0.4, d: 1.2,
        fallHeight: 4.0,
        note: '圖示「地板開口 120×30」，設黃色固定覆蓋板'
      },
      {
        id: '2F-OP-04',
        spaceId: '2F-202',
        name: '管道間北側挑空邊緣 (俯瞰 NO.2 變壓器室)',
        kind: 'edge',
        protection: 'guardrail',
        area: 137.2,
        fallHeight: 4.0,
        segments: [
          { x1: 21.1, z1: 9.95, x2: 39.3, z2: 9.95 }
        ],
        note: '北側大面積二層挑空邊緣 (長 18.2m)，高墜風險區設標準施工護欄'
      },
      {
        id: '2F-OP-05',
        spaceId: '2F-202',
        name: '管道間南側挑空邊緣 (俯瞰 161kV GIS 室)',
        kind: 'edge',
        protection: 'guardrail',
        area: 118.0,
        fallHeight: 4.0,
        segments: [
          { x1: 21.1, z1: 13.65, x2: 35.8, z2: 13.65 }
        ],
        note: '南側緊臨 161kV GIS 室大型挑空邊緣 (長 14.7m)，設標準施工護欄'
      },
      {
        id: '2F-OP-06',
        spaceId: '2F-202',
        name: '2F 管道間雙排電纜地板開孔群 (8組)',
        kind: 'hole',
        protection: 'cover',
        x: 28.8, z: 11.8, w: 7.2, d: 0.7,
        fallHeight: 4.0,
        note: '對應 1F 管道間正上方電纜穿孔，施工階段全面鋪設防滑黃色護蓋'
      },
      {
        id: '2F-OP-07',
        spaceId: '2F-205',
        name: '吊車維修平台臨空懸空邊緣 (西側＋南側，原圖不鏽鋼欄杆改臨時護欄)',
        kind: 'edge',
        protection: 'guardrail',
        yOffset: 0.4,
        area: 185.0,
        fallHeight: 4.7,
        segments: [
          { x1: 35.95, z1: 13.95, x2: 35.95, z2: 23.05 },
          { x1: 35.95, z1: 23.05, x2: 39.3, z2: 23.05 }
        ],
        note: '伸入 161kV GIS 室上方 4.7m 之懸空平台，東側緊貼消防器材室牆面不重複設護欄，西側與南側臨空邊緣設 95cm 護欄＋腳趾板'
      },
      {
        id: '2F-OP-08',
        spaceId: '2F-203',
        name: '2F 電梯井 203 (320×360)',
        kind: 'elevator',
        protection: 'safety_net',
        x: 42.7, z: 14.4, w: 3.2, d: 3.6,
        fallHeight: 10.05,
        note: '電梯井口設臨時施工護欄，井內設防墜安全網（攔截高度 ≤ 7m）'
      },
      {
        id: '2F-OP-09',
        spaceId: '2F-203',
        name: '2F 乙梯 204 梯井及上下樓側邊',
        kind: 'stair',
        protection: 'guardrail',
        x: 46.2, z: 14.4, w: 3.4, d: 3.6,
        fallHeight: 4.0,
        note: '乙梯梯井與梯段臨空側邊設臨時施工護欄'
      },
      {
        id: '2F-OP-10',
        spaceId: '2F-203',
        name: '2F 電梯北側管道間 (120×30)',
        kind: 'hole',
        protection: 'cover',
        x: 44.5, z: 10.3, w: 1.2, d: 0.35,
        fallHeight: 4.0,
        note: '圖示「管道間 120×30」'
      },
      {
        id: '2F-OP-11',
        spaceId: '2F-206',
        name: '消防器材室東側挑空邊緣 (俯瞰 NO.1 變壓器室)',
        kind: 'edge',
        protection: 'guardrail',
        area: 144.0,
        fallHeight: 4.0,
        segments: [
          { x1: 49.3, z1: 17.6, x2: 49.3, z2: 25.6 }
        ],
        note: '東側隔牆封砌前緊臨 NO.1 變壓器室挑空 (落差 4.0m)，設臨時施工護欄'
      }
    ]
  },

  {
    id: '3F',
    name: '3F 三層',
    elevation: 8.8,
    height: 4.2,
    slabThickness: 0.25,
    officialArea: 911.31,
    description: 'NO.1/NO.2 SC 室、大面積電纜整理室 305、冷卻器區 309、電梯及甲乙梯',
    slabs: [
      { id: '3F-stairA', x1: 16.95, z1: 5.8, x2: 20.95, z2: 13.8, yOffset: 0 },
      { id: '3F-north', x1: 20.95, z1: 0.0, x2: 36.8, z2: 9.8, yOffset: 0 },
      { id: '3F-mid', x1: 20.95, z1: 9.8, x2: 39.45, z2: 13.8, yOffset: 0 },
      { id: '3F-south', x1: 10.9, z1: 13.8, x2: 39.45, z2: 25.8, yOffset: 0 },
      { id: '3F-eastcore', x1: 39.45, z1: 9.8, x2: 49.45, z2: 25.8, yOffset: 0 },
      { id: '3F-cooler', x1: 49.45, z1: 9.8, x2: 58.45, z2: 25.8, yOffset: 0 }
    ],
    exteriorWalls: [
      { x1: 10.9, z1: 25.8, x2: 58.45, z2: 25.8, height: 4.2, style: 'light_grey', windows: 10 },
      { x1: 58.45, z1: 9.8, x2: 58.45, z2: 25.8, height: 4.2, style: 'light_grey', louver: true },
      { x1: 39.45, z1: 9.8, x2: 58.45, z2: 9.8, height: 4.2, style: 'light_grey', louver: true },
      { x1: 36.8, z1: 0.0, x2: 36.8, z2: 9.8, height: 4.2, style: 'mid_grey', louver: true },
      { x1: 20.95, z1: 0.0, x2: 36.8, z2: 0.0, height: 4.2, style: 'light_grey' },
      { x1: 20.95, z1: 0.0, x2: 20.95, z2: 5.8, height: 4.2, style: 'light_grey' },
      { x1: 16.95, z1: 5.8, x2: 20.95, z2: 5.8, height: 4.2, style: 'mid_grey' },
      { x1: 16.95, z1: 5.8, x2: 16.95, z2: 13.8, height: 4.2, style: 'mid_grey', windows: 1 },
      { x1: 10.9, z1: 13.8, x2: 16.95, z2: 13.8, height: 4.2, style: 'light_grey' },
      { x1: 10.9, z1: 13.8, x2: 10.9, z2: 25.8, height: 4.2, style: 'light_grey', windows: 2 }
    ],
    interiorWalls: [
      { x1: 20.95, z1: 5.8, x2: 20.95, z2: 13.8, doorAt: 0.72 },
      { x1: 20.95, z1: 5.2, x2: 35.0, z2: 5.2, doorAt: 0.15 },
      { x1: 20.95, z1: 9.8, x2: 39.45, z2: 9.8, doorAt: 0.15 },
      { x1: 39.45, z1: 9.8, x2: 39.45, z2: 17.5, doorAt: 0.78 },
      { x1: 39.45, z1: 17.5, x2: 49.45, z2: 17.5, doorAt: 0.18 },
      { x1: 49.45, z1: 9.8, x2: 49.45, z2: 17.5, doorAt: 0.35 }
    ],
    spaces: [
      {
        id: '3F-301',
        code: '301/304',
        name: '3F 甲梯及緩衝室',
        bounds: { x1: 16.95, z1: 5.8, x2: 20.95, z2: 13.8 },
        area: 38.0,
        spawn: { x: 18.8, z: 12.6, yaw: 0 },
        note: '連接 2F 與 4F 之西側主梯間與緩衝室'
      },
      {
        id: '3F-302',
        code: '302',
        name: 'NO.1 SC 室 (3F 北側)',
        bounds: { x1: 20.95, z1: 0.0, x2: 36.8, z2: 5.2 },
        area: 72.8,
        spawn: { x: 27.5, z: 2.8, yaw: -Math.PI / 2 },
        note: '東側排風道含 2 處 90×90 地板開孔（詳 A4-2 剖面示意）'
      },
      {
        id: '3F-303',
        code: '303',
        name: 'NO.2 SC 室 (3F 中北側)',
        bounds: { x1: 20.95, z1: 5.2, x2: 36.8, z2: 9.8 },
        area: 64.4,
        spawn: { x: 27.5, z: 7.5, yaw: -Math.PI / 2 },
        note: '東側排風道含 2 處 90×90 地板開孔'
      },
      {
        id: '3F-305',
        code: '305',
        name: '3F 電纜整理室 (大跨距主樓層)',
        bounds: { x1: 10.9, z1: 9.8, x2: 49.45, z2: 25.8 },
        area: 518.0,
        spawn: { x: 28.0, z: 19.0, yaw: 0 },
        note: '全棟最大樓層室內空間，北側佈設成排電纜地板開孔，東側有兩處 90×90 排風管道'
      },
      {
        id: '3F-307',
        code: '306/307/308',
        name: '3F 緩衝室、電梯廳及乙梯',
        bounds: { x1: 39.45, z1: 9.8, x2: 49.45, z2: 17.5 },
        area: 77.0,
        spawn: { x: 42.8, z: 11.4, yaw: Math.PI },
        note: '電梯井下臨 14.2m 垂直貫穿井道，需雙重護欄＋安全網防護'
      },
      {
        id: '3F-309',
        code: '309',
        name: '3F 冷卻器區 (東北側半露天)',
        bounds: { x1: 49.45, z1: 9.8, x2: 58.45, z2: 25.8 },
        area: 141.0,
        spawn: { x: 53.5, z: 14.5, yaw: -Math.PI * 0.3 },
        note: '東側排風道設 2 處 90×90 地板開孔+FSD，外緣百葉未安裝前具高處墜落風險'
      }
    ],
    openings: [
      {
        id: '3F-OP-01',
        spaceId: '3F-301',
        name: '3F 甲梯 301 梯井及上下樓側邊',
        kind: 'stair',
        protection: 'guardrail',
        x: 19.0, z: 9.8, w: 2.8, d: 3.4,
        fallHeight: 4.2,
        note: '甲梯上下樓側邊設 95cm 臨時施工護欄'
      },
      {
        id: '3F-OP-02',
        spaceId: '3F-301',
        name: '甲梯西側管道間 (20×250)',
        kind: 'hole',
        protection: 'cover',
        x: 17.25, z: 10.0, w: 0.3, d: 2.5,
        fallHeight: 4.2,
        note: '圖示「管道間 20×250」'
      },
      {
        id: '3F-OP-03',
        spaceId: '3F-302',
        name: 'NO.1 SC 室東側排風地板開孔 A (90×90)',
        kind: 'hole',
        protection: 'cover',
        x: 35.8, z: 2.0, w: 0.9, d: 0.9,
        fallHeight: 4.2,
        note: '圖示「地板開孔 90×90」，小開口設黃色防位移覆蓋板'
      },
      {
        id: '3F-OP-04',
        spaceId: '3F-302',
        name: 'NO.1 SC 室東側排風地板開孔 B (90×90)',
        kind: 'hole',
        protection: 'cover',
        x: 35.8, z: 4.1, w: 0.9, d: 0.9,
        fallHeight: 4.2,
        note: '圖示「地板開孔 90×90」'
      },
      {
        id: '3F-OP-05',
        spaceId: '3F-303',
        name: 'NO.2 SC 室東側排風地板開孔 C (90×90)',
        kind: 'hole',
        protection: 'cover',
        x: 35.8, z: 6.4, w: 0.9, d: 0.9,
        fallHeight: 4.2,
        note: '圖示「地板開孔 90×90」'
      },
      {
        id: '3F-OP-06',
        spaceId: '3F-303',
        name: 'NO.2 SC 室東側排風地板開孔 D (90×90)',
        kind: 'hole',
        protection: 'cover',
        x: 35.8, z: 8.4, w: 0.9, d: 0.9,
        fallHeight: 4.2,
        note: '圖示「地板開孔 90×90」'
      },
      {
        id: '3F-OP-07',
        spaceId: '3F-305',
        name: '電纜整理室北排電纜開孔群 (150/50/150/75/70)',
        kind: 'hole',
        protection: 'cover',
        x: 28.8, z: 10.6, w: 7.2, d: 0.45,
        fallHeight: 4.2,
        note: '原設計附壓花鋁蓋板，施工階段覆蓋黃色警示護蓋'
      },
      {
        id: '3F-OP-08',
        spaceId: '3F-305',
        name: '電纜整理室南排電纜開孔群 (150/50/150/75/70)',
        kind: 'hole',
        protection: 'cover',
        x: 28.8, z: 13.0, w: 7.2, d: 0.45,
        fallHeight: 4.2,
        note: '對應下層 2F 管道間之電纜穿孔群'
      },
      {
        id: '3F-OP-09',
        spaceId: '3F-305',
        name: '電纜整理室東北排風管道 (90×90)',
        kind: 'hole',
        protection: 'cover',
        x: 38.4, z: 16.5, w: 0.9, d: 0.9,
        fallHeight: 4.2,
        note: '圖示「排風管道 90×90」'
      },
      {
        id: '3F-OP-10',
        spaceId: '3F-305',
        name: '電纜整理室東南排風管道 (90×90)',
        kind: 'hole',
        protection: 'cover',
        x: 38.4, z: 24.7, w: 0.9, d: 0.9,
        fallHeight: 4.2,
        note: '圖示「排風管道 90×90」'
      },
      {
        id: '3F-OP-11',
        spaceId: '3F-305',
        name: '南側管道間 A (60×30) 與 B (190×20)',
        kind: 'hole',
        protection: 'cover',
        x: 31.8, z: 25.3, w: 1.9, d: 0.35,
        fallHeight: 4.2,
        note: '南側外牆沿線管井貫穿孔'
      },
      {
        id: '3F-OP-12',
        spaceId: '3F-307',
        name: '3F 電梯井 307 (320×360)',
        kind: 'elevator',
        protection: 'safety_net',
        x: 42.7, z: 14.4, w: 3.2, d: 3.6,
        fallHeight: 14.25,
        note: '3F 電梯井口設 95cm 護欄＋井內設防墜安全網'
      },
      {
        id: '3F-OP-13',
        spaceId: '3F-307',
        name: '3F 乙梯 308 梯井及上下樓側邊',
        kind: 'stair',
        protection: 'guardrail',
        x: 46.2, z: 14.4, w: 3.4, d: 3.6,
        fallHeight: 4.2,
        note: '乙梯側邊設臨時安全護欄'
      },
      {
        id: '3F-OP-14',
        spaceId: '3F-307',
        name: '3F 電梯北側管道間 (120×30)',
        kind: 'hole',
        protection: 'cover',
        x: 44.5, z: 10.3, w: 1.2, d: 0.35,
        fallHeight: 4.2,
        note: '圖示「管道間 120×30」'
      },
      {
        id: '3F-OP-15',
        spaceId: '3F-309',
        name: '冷卻器區東側地板開孔 + FSD (90×90 ×2)',
        kind: 'hole',
        protection: 'cover',
        x: 57.5, z: 16.0, w: 0.9, d: 0.9,
        fallHeight: 4.2,
        note: '圖示「地板開孔+FSD 90×90」北孔'
      },
      {
        id: '3F-OP-16',
        spaceId: '3F-309',
        name: '冷卻器區東南側地板開孔 + FSD (90×90)',
        kind: 'hole',
        protection: 'cover',
        x: 57.5, z: 21.0, w: 0.9, d: 0.9,
        fallHeight: 4.2,
        note: '圖示「地板開孔+FSD 90×90」南孔'
      },
      {
        id: '3F-OP-17',
        spaceId: '3F-309',
        name: '冷卻器區外圍烤漆百葉開口前臨邊防護',
        kind: 'edge',
        protection: 'guardrail',
        requiresNoExteriorWall: true,
        area: 18.0,
        fallHeight: 8.2,
        segments: [
          { x1: 49.8, z1: 10.0, x2: 58.2, z2: 10.0 }
        ],
        note: '3F 冷卻器區百葉外牆未安裝（外牆取消）時之高處樓板邊緣（距地 8.8m），設臨時施工護欄'
      }
    ]
  },

  {
    id: '4F',
    name: '4F 四層',
    elevation: 13.0,
    height: 4.0,
    slabThickness: 0.25,
    officialArea: 893.71,
    description: 'NO.3/NO.4 SC 室、控制室 415、23kV GIS 室 416、通信室/直流電源室、走道、電梯及甲乙梯',
    slabs: [
      { id: '4F-stairA', x1: 16.95, z1: 5.8, x2: 20.95, z2: 13.8, yOffset: 0 },
      { id: '4F-north', x1: 20.95, z1: 0.0, x2: 36.8, z2: 9.8, yOffset: 0 },
      { id: '4F-mid', x1: 20.95, z1: 9.8, x2: 39.45, z2: 13.8, yOffset: 0 },
      { id: '4F-south', x1: 10.9, z1: 13.8, x2: 39.45, z2: 25.8, yOffset: 0 },
      { id: '4F-eastcore', x1: 39.45, z1: 9.8, x2: 49.45, z2: 25.8, yOffset: 0 },
      { id: '4F-gis-east', x1: 49.45, z1: 16.8, x2: 58.45, z2: 25.8, yOffset: 0 }
    ],
    exteriorWalls: [
      { x1: 10.9, z1: 25.8, x2: 58.45, z2: 25.8, height: 4.0, style: 'light_grey', windows: 10 },
      { x1: 58.45, z1: 16.8, x2: 58.45, z2: 25.8, height: 4.0, style: 'light_grey', windows: 2 },
      { x1: 49.45, z1: 16.8, x2: 58.45, z2: 16.8, height: 4.0, style: 'light_grey' },
      { x1: 49.45, z1: 9.8, x2: 49.45, z2: 16.8, height: 4.0, style: 'mid_grey' },
      { x1: 39.45, z1: 9.8, x2: 49.45, z2: 9.8, height: 4.0, style: 'light_grey', windows: 1 },
      { x1: 36.8, z1: 0.0, x2: 36.8, z2: 9.8, height: 4.0, style: 'mid_grey', louver: true },
      { x1: 20.95, z1: 0.0, x2: 36.8, z2: 0.0, height: 4.0, style: 'light_grey' },
      { x1: 20.95, z1: 0.0, x2: 20.95, z2: 5.8, height: 4.0, style: 'light_grey' },
      { x1: 16.95, z1: 5.8, x2: 20.95, z2: 5.8, height: 4.0, style: 'mid_grey' },
      { x1: 16.95, z1: 5.8, x2: 16.95, z2: 13.8, height: 4.0, style: 'mid_grey', windows: 1 },
      { x1: 10.9, z1: 13.8, x2: 16.95, z2: 13.8, height: 4.0, style: 'light_grey' },
      { x1: 10.9, z1: 13.8, x2: 10.9, z2: 25.8, height: 4.0, style: 'light_grey', windows: 2 }
    ],
    interiorWalls: [
      { x1: 20.95, z1: 5.8, x2: 20.95, z2: 25.8, doorAt: 0.35 },
      { x1: 20.95, z1: 5.2, x2: 35.0, z2: 5.2, doorAt: 0.15 },
      { x1: 20.95, z1: 9.8, x2: 39.45, z2: 9.8, doorAt: 0.15 },
      { x1: 20.95, z1: 13.8, x2: 39.45, z2: 13.8, doorAt: 0.85 },
      { x1: 39.45, z1: 9.8, x2: 39.45, z2: 25.8, doorAt: 0.45 },
      { x1: 39.45, z1: 16.8, x2: 49.45, z2: 16.8, doorAt: 0.2 },
      { x1: 15.3, z1: 13.8, x2: 15.3, z2: 25.8, doorAt: 0.2 }
    ],
    spaces: [
      {
        id: '4F-401',
        code: '401/409',
        name: '4F 甲梯及緩衝室',
        bounds: { x1: 16.95, z1: 5.8, x2: 20.95, z2: 17.5 },
        area: 48.0,
        spawn: { x: 18.8, z: 12.6, yaw: 0 },
        note: '連接 3F 與 RF 屋頂層之西側主梯間'
      },
      {
        id: '4F-402',
        code: '402',
        name: 'NO.3 SC 室 (4F 北側)',
        bounds: { x1: 20.95, z1: 0.0, x2: 36.8, z2: 5.2 },
        area: 72.8,
        spawn: { x: 28.0, z: 2.8, yaw: -Math.PI / 2 },
        note: '含電力電纜地板開孔 (30×40) 及東側 2 處 90×90 地板開孔'
      },
      {
        id: '4F-403',
        code: '403',
        name: 'NO.4 SC 室 (4F 中北側)',
        bounds: { x1: 20.95, z1: 5.2, x2: 36.8, z2: 9.8 },
        area: 64.4,
        spawn: { x: 28.0, z: 7.5, yaw: -Math.PI / 2 },
        note: '含電力電纜地板開孔 (30×40) 及東側 2 處 90×90 地板開孔'
      },
      {
        id: '4F-404',
        code: '404/405/406',
        name: '4F 中央走道、電梯廳及乙梯',
        bounds: { x1: 20.95, z1: 9.8, x2: 49.45, z2: 16.8 },
        area: 152.0,
        spawn: { x: 37.0, z: 11.8, yaw: -Math.PI * 0.45 },
        note: '電梯井下臨 18.4m 全高垂直井道，為全棟最深直井風險點'
      },
      {
        id: '4F-407',
        code: '407~414',
        name: '通信室、直流電源室、資料室、女廁及茶水間',
        bounds: { x1: 10.9, z1: 13.8, x2: 20.95, z2: 25.8 },
        area: 120.6,
        spawn: { x: 13.2, z: 18.5, yaw: Math.PI },
        note: '4F 西南側機房與輔助空間群，南側設貫穿管井'
      },
      {
        id: '4F-415',
        code: '415',
        name: '4F 控制室',
        bounds: { x1: 20.95, z1: 13.8, x2: 39.45, z2: 25.8 },
        area: 222.0,
        spawn: { x: 29.0, z: 20.0, yaw: -Math.PI / 2 },
        note: '變電所中樞控制室，東側有 2 處 90×90 排風管道及南側管井'
      },
      {
        id: '4F-416',
        code: '416',
        name: '23 kV 氣體絕緣開關設備室 (23kV GIS 室)',
        bounds: { x1: 39.45, z1: 16.8, x2: 58.45, z2: 25.8 },
        area: 171.0,
        spawn: { x: 48.0, z: 21.3, yaw: -Math.PI * 0.1 },
        note: '設備盤體安裝前，地板留設 4 道超長型電纜溝預留大開口（7.0m / 7.7m × 0.8m）！'
      }
    ],
    openings: [
      {
        id: '4F-OP-01',
        spaceId: '4F-401',
        name: '4F 甲梯 401 梯井及上下樓側邊',
        kind: 'stair',
        protection: 'guardrail',
        x: 19.0, z: 9.8, w: 2.8, d: 3.4,
        fallHeight: 4.2,
        note: '甲梯通往 3F 與 RF 屋頂層，設臨時安全護欄'
      },
      {
        id: '4F-OP-02',
        spaceId: '4F-401',
        name: '4F 甲梯西側管道間 (20×250)',
        kind: 'hole',
        protection: 'cover',
        x: 17.25, z: 10.0, w: 0.3, d: 2.5,
        fallHeight: 4.2,
        note: '圖示「管道間 20×250」'
      },
      {
        id: '4F-OP-03',
        spaceId: '4F-402',
        name: 'NO.3 SC 室電力電纜孔 (30×40) 與排風地板開孔 A/B (90×90 ×2)',
        kind: 'hole',
        protection: 'cover',
        x: 35.8, z: 2.0, w: 0.9, d: 0.9,
        fallHeight: 4.2,
        note: '圖示「地板開孔 90×90」北孔'
      },
      {
        id: '4F-OP-04',
        spaceId: '4F-402',
        name: 'NO.3 SC 室排風地板開孔 B (90×90)',
        kind: 'hole',
        protection: 'cover',
        x: 35.8, z: 4.1, w: 0.9, d: 0.9,
        fallHeight: 4.2,
        note: '圖示「地板開孔 90×90」南孔'
      },
      {
        id: '4F-OP-05',
        spaceId: '4F-402',
        name: 'NO.3 SC 室電力電纜地板開孔 (30×40)',
        kind: 'hole',
        protection: 'cover',
        x: 33.4, z: 0.8, w: 0.4, d: 0.3,
        fallHeight: 4.2,
        note: '圖示「電力電纜孔 30×40 (地板開孔)」'
      },
      {
        id: '4F-OP-06',
        spaceId: '4F-403',
        name: 'NO.4 SC 室排風地板開孔 C (90×90)',
        kind: 'hole',
        protection: 'cover',
        x: 35.8, z: 6.4, w: 0.9, d: 0.9,
        fallHeight: 4.2,
        note: '圖示「地板開孔 90×90」'
      },
      {
        id: '4F-OP-07',
        spaceId: '4F-403',
        name: 'NO.4 SC 室排風地板開孔 D (90×90) 與電力電纜孔 (30×40)',
        kind: 'hole',
        protection: 'cover',
        x: 35.8, z: 8.4, w: 0.9, d: 0.9,
        fallHeight: 4.2,
        note: '圖示「地板開孔 90×90」'
      },
      {
        id: '4F-OP-08',
        spaceId: '4F-404',
        name: '4F 電梯井 405 (320×360，垂直貫穿 18.4m)',
        kind: 'elevator',
        protection: 'safety_net',
        x: 42.7, z: 14.4, w: 3.2, d: 3.6,
        fallHeight: 18.45,
        note: '最高樓層電梯井口！設 95cm 護欄＋井內張掛防墜安全網'
      },
      {
        id: '4F-OP-09',
        spaceId: '4F-404',
        name: '4F 乙梯 406 梯井及上下樓側邊',
        kind: 'stair',
        protection: 'guardrail',
        x: 46.2, z: 14.4, w: 3.4, d: 3.6,
        fallHeight: 4.2,
        note: '乙梯通往 3F 與 RF 屋突，原圖欄杆改臨時安全護欄'
      },
      {
        id: '4F-OP-10',
        spaceId: '4F-404',
        name: '4F 走道北側管道間 (120×30)',
        kind: 'hole',
        protection: 'cover',
        x: 44.5, z: 10.3, w: 1.2, d: 0.35,
        fallHeight: 4.2,
        note: '圖示「管道間 120×30」'
      },
      {
        id: '4F-OP-11',
        spaceId: '4F-407',
        name: '茶水間南側管道間 (60×30)',
        kind: 'hole',
        protection: 'cover',
        x: 18.8, z: 25.3, w: 0.6, d: 0.35,
        fallHeight: 4.2,
        note: '圖示「管道間 60×30」'
      },
      {
        id: '4F-OP-12',
        spaceId: '4F-415',
        name: '控制室東北排風管道 (90×90)',
        kind: 'hole',
        protection: 'cover',
        x: 38.4, z: 16.5, w: 0.9, d: 0.9,
        fallHeight: 4.2,
        note: '圖示「排風管道 90×90」'
      },
      {
        id: '4F-OP-13',
        spaceId: '4F-415',
        name: '控制室東南排風管道 (90×90)',
        kind: 'hole',
        protection: 'cover',
        x: 38.4, z: 24.7, w: 0.9, d: 0.9,
        fallHeight: 4.2,
        note: '圖示「排風管道 90×90」'
      },
      {
        id: '4F-OP-14',
        spaceId: '4F-415',
        name: '控制室南側管道間 (190×20)',
        kind: 'hole',
        protection: 'cover',
        x: 31.8, z: 25.3, w: 1.9, d: 0.3,
        fallHeight: 4.2,
        note: '圖示「管道間 190×20」'
      },
      {
        id: '4F-OP-15',
        spaceId: '4F-416',
        name: '23kV GIS 室北排西段設備預留長條開口 (700×80)',
        kind: 'hole',
        protection: 'guardrail',
        x: 45.2, z: 19.3, w: 7.0, d: 0.8,
        fallHeight: 4.2,
        note: 'GIS 盤體下方大型電纜預留開口 (5.6 m²)，設備就位前圍設臨時施工護欄'
      },
      {
        id: '4F-OP-16',
        spaceId: '4F-416',
        name: '23kV GIS 室北排東段設備預留長條開口 (770×80)',
        kind: 'hole',
        protection: 'guardrail',
        x: 53.5, z: 19.3, w: 7.7, d: 0.8,
        fallHeight: 4.2,
        note: 'GIS 盤體下方大型電纜預留開口 (6.16 m²)，圍設施工護欄'
      },
      {
        id: '4F-OP-17',
        spaceId: '4F-416',
        name: '23kV GIS 室南排西段設備預留長條開口 (770×80)',
        kind: 'hole',
        protection: 'guardrail',
        x: 45.2, z: 23.1, w: 7.7, d: 0.8,
        fallHeight: 4.2,
        note: 'GIS 盤體下方大型電纜預留開口 (6.16 m²)，圍設施工護欄'
      },
      {
        id: '4F-OP-18',
        spaceId: '4F-416',
        name: '23kV GIS 室南排東段設備預留長條開口 (700×80)',
        kind: 'hole',
        protection: 'guardrail',
        x: 53.5, z: 23.1, w: 7.0, d: 0.8,
        fallHeight: 4.2,
        note: 'GIS 盤體下方大型電纜預留開口 (5.6 m²)，圍設施工護欄'
      }
    ]
  },

  {
    id: 'RF',
    name: 'RF 屋頂層',
    elevation: 17.0,
    height: 3.5,
    slabThickness: 0.25,
    officialArea: 89.26,
    description: '屋頂平台 R02、甲梯屋突 R01、儲水池 R08、太陽能機房 R03、電梯機房 R04、乙梯屋突 R05（原圖屋頂鋼管欄杆全段改臨時護欄）',
    slabs: [
      { id: 'RF-stairA', x1: 16.95, z1: 5.8, x2: 20.95, z2: 13.8, yOffset: 0 },
      { id: 'RF-north', x1: 20.95, z1: 0.0, x2: 36.8, z2: 9.8, yOffset: 0 },
      { id: 'RF-mid', x1: 20.95, z1: 9.8, x2: 39.45, z2: 13.8, yOffset: 0 },
      { id: 'RF-south', x1: 10.9, z1: 13.8, x2: 39.45, z2: 25.8, yOffset: 0 },
      { id: 'RF-eastcore', x1: 39.45, z1: 9.8, x2: 49.45, z2: 25.8, yOffset: 0 },
      { id: 'RF-east', x1: 49.45, z1: 16.8, x2: 58.45, z2: 25.8, yOffset: 0 }
    ],
    // 屋突外牆 (甲梯 R01、太陽能/電梯機房/乙梯 R03-R05) + 屋頂低矮女兒牆/橘紅收邊
    exteriorWalls: [
      // 甲梯屋突 R01
      { x1: 16.95, z1: 5.8, x2: 20.95, z2: 5.8, height: 3.5, style: 'mid_grey' },
      { x1: 16.95, z1: 5.8, x2: 16.95, z2: 13.8, height: 3.5, style: 'mid_grey' },
      { x1: 16.95, z1: 13.8, x2: 20.95, z2: 13.8, height: 3.5, style: 'mid_grey' },
      { x1: 20.95, z1: 5.8, x2: 20.95, z2: 13.8, height: 3.5, style: 'mid_grey', doorAt: 0.8 },
      // 太陽能機房 + 電梯機房 + 乙梯屋突 R03/R04/R05
      { x1: 40.8, z1: 10.2, x2: 49.45, z2: 10.2, height: 3.5, style: 'mid_grey' },
      { x1: 49.45, z1: 10.2, x2: 49.45, z2: 17.5, height: 3.5, style: 'mid_grey' },
      { x1: 40.8, z1: 17.5, x2: 49.45, z2: 17.5, height: 3.5, style: 'mid_grey' },
      { x1: 40.8, z1: 10.2, x2: 40.8, z2: 17.5, height: 3.5, style: 'mid_grey', doorAt: 0.25 }
    ],
    interiorWalls: [
      { x1: 44.5, z1: 10.2, x2: 44.5, z2: 17.5, doorAt: 0.3 }
    ],
    spaces: [
      {
        id: 'RF-R02',
        code: 'R02/R08',
        name: 'RF 屋頂平台及儲水池區',
        bounds: { x1: 10.9, z1: 0.0, x2: 58.45, z2: 25.8 },
        area: 800.7,
        spawn: { x: 28.0, z: 18.0, yaw: -Math.PI * 0.25 },
        note: '高程 +17.00m！原圖全周緣設「屋頂鋼管欄杆」改設臨時安全護欄，並含多處排氣口樓板開口'
      },
      {
        id: 'RF-R01',
        code: 'R01',
        name: '甲梯屋突層',
        bounds: { x1: 16.95, z1: 5.8, x2: 20.95, z2: 13.8 },
        area: 28.0,
        spawn: { x: 18.8, z: 12.6, yaw: 0 },
        note: '西側樓梯屋突，梯井下通 4F'
      },
      {
        id: 'RF-R04',
        code: 'R03/R04/R05',
        name: '電梯機房、太陽能機房及乙梯屋突',
        bounds: { x1: 40.8, z1: 10.2, x2: 49.45, z2: 17.5 },
        area: 61.3,
        spawn: { x: 42.6, z: 11.4, yaw: Math.PI },
        note: '電梯機房地板設 80×60 安全格柵開孔，乙梯屋突通往 4F'
      }
    ],
    openings: [
      {
        id: 'RF-OP-01',
        spaceId: 'RF-R02',
        name: '屋頂平台全周緣臨界邊緣 (原圖屋頂鋼管欄杆改臨時護欄)',
        kind: 'edge',
        protection: 'guardrail',
        area: 74.0,
        fallHeight: 17.0,
        segments: [
          { x1: 11.05, z1: 25.65, x2: 58.3, z2: 25.65 },
          { x1: 58.3, z1: 25.65, x2: 58.3, z2: 16.95 },
          { x1: 58.3, z1: 16.95, x2: 49.6, z2: 16.95 },
          { x1: 36.65, z1: 9.8, x2: 36.65, z2: 0.15 },
          { x1: 36.65, z1: 0.15, x2: 21.1, z2: 0.15 },
          { x1: 21.1, z1: 0.15, x2: 21.1, z2: 5.8 },
          { x1: 16.95, z1: 13.95, x2: 11.05, z2: 13.95 },
          { x1: 11.05, z1: 13.95, x2: 11.05, z2: 25.65 }
        ],
        note: '高空 17.0m 屋頂全周緣！原圖「屋頂鋼管欄杆」施工階段均設 95cm 臨時安全護欄（總長約 125m）'
      },
      {
        id: 'RF-OP-02',
        spaceId: 'RF-R02',
        name: '屋頂東北排氣口樓板開口 A/B (90×90 ×2)',
        kind: 'hole',
        protection: 'cover',
        x: 35.4, z: 2.8, w: 0.9, d: 0.9,
        fallHeight: 4.0,
        note: '圖示「樓板開口 90×90 (排氣口墩座施作前)」'
      },
      {
        id: 'RF-OP-03',
        spaceId: 'RF-R02',
        name: '屋頂東中排氣口樓板開口 C/D (90×90 ×2)',
        kind: 'hole',
        protection: 'cover',
        x: 35.4, z: 6.8, w: 0.9, d: 0.9,
        fallHeight: 4.0,
        note: '圖示「樓板開口 90×90 (排氣口墩座施作前)」'
      },
      {
        id: 'RF-OP-04',
        spaceId: 'RF-R02',
        name: '甲梯東側排氣口樓板開口 E/F (90×90 ×2)',
        kind: 'hole',
        protection: 'cover',
        x: 22.8, z: 3.5, w: 0.9, d: 0.9,
        fallHeight: 4.0,
        note: '圖示「樓板開口 90×90」'
      },
      {
        id: 'RF-OP-05',
        spaceId: 'RF-R02',
        name: '屋頂中東排風口樓板開口 G (90×90)',
        kind: 'hole',
        protection: 'cover',
        x: 38.4, z: 16.5, w: 0.9, d: 0.9,
        fallHeight: 4.0,
        note: '圖示「樓板開口 90×90」'
      },
      {
        id: 'RF-OP-06',
        spaceId: 'RF-R02',
        name: '屋頂中南排氣口樓板開口 H/I (75×75 ×2)',
        kind: 'hole',
        protection: 'cover',
        x: 40.0, z: 20.5, w: 0.75, d: 0.75,
        fallHeight: 4.0,
        note: '圖示「樓板開口 75×75」'
      },
      {
        id: 'RF-OP-07',
        spaceId: 'RF-R02',
        name: '屋頂東南排氣口樓板開口 J (90×90)',
        kind: 'hole',
        protection: 'cover',
        x: 38.4, z: 24.4, w: 0.9, d: 0.9,
        fallHeight: 4.0,
        note: '圖示「樓板開口 90×90」'
      },
      {
        id: 'RF-OP-08',
        spaceId: 'RF-R02',
        name: '屋頂西側通信室上方排氣口群 (50×50 ×3 & 45×45)',
        kind: 'hole',
        protection: 'cover',
        x: 13.8, z: 21.8, w: 0.75, d: 0.75,
        fallHeight: 4.0,
        note: '圖示「樓板開口 50×50 / 45×45 / 75×75」，均設固定式黃色覆蓋板'
      },
      {
        id: 'RF-OP-09',
        spaceId: 'RF-R02',
        name: '屋頂南側通氣管道大開口 (220×90)',
        kind: 'hole',
        protection: 'guardrail',
        x: 31.8, z: 24.8, w: 2.2, d: 0.9,
        fallHeight: 4.0,
        note: '圖示「屋頂通氣管道 220×90」，大開口設標準施工護欄'
      },
      {
        id: 'RF-OP-10',
        spaceId: 'RF-R01',
        name: 'RF 甲梯屋突梯井及上下樓側邊',
        kind: 'stair',
        protection: 'guardrail',
        x: 19.0, z: 9.8, w: 2.8, d: 3.4,
        fallHeight: 4.0,
        note: '甲梯頂層出口，梯井設 95cm 臨時護欄'
      },
      {
        id: 'RF-OP-11',
        spaceId: 'RF-R04',
        name: '電梯機房地板安全格柵開口 (80×60) 及井道吊孔',
        kind: 'hole',
        protection: 'cover',
        x: 42.6, z: 14.4, w: 0.8, d: 0.6,
        fallHeight: 18.4,
        note: '圖示「地板安全格柵 80×60(SUS)」，格柵就位前設防位移警示覆蓋板'
      },
      {
        id: 'RF-OP-12',
        spaceId: 'RF-R04',
        name: 'RF 乙梯屋突梯井及上下樓側邊',
        kind: 'stair',
        protection: 'guardrail',
        x: 46.2, z: 14.4, w: 3.4, d: 3.6,
        fallHeight: 4.0,
        note: '乙梯頂層出口，梯井與樓梯側邊設臨時施工護欄'
      }
    ]
  }
];

// 輔助函式：計算開口面積 (m²)
export function getOpeningArea(op) {
  if (typeof op.area === 'number') return op.area;
  return Number(((op.w || 0) * (op.d || 0)).toFixed(2));
}

// 輔助函式：計算某空間的開口統計
export function getSpaceStats(floorId, spaceId) {
  const floor = FLOORS.find((f) => f.id === floorId);
  if (!floor) return null;
  const space = floor.spaces.find((s) => s.id === spaceId);
  if (!space) return null;
  const openings = floor.openings.filter((o) => o.spaceId === spaceId);
  const totalOpeningArea = openings.reduce((acc, o) => acc + getOpeningArea(o), 0);
  const byType = {
    guardrail: openings.filter((o) => o.protection === 'guardrail').length,
    safety_net: openings.filter((o) => o.protection === 'safety_net').length,
    cover: openings.filter((o) => o.protection === 'cover').length
  };
  return {
    floor,
    space,
    openings,
    count: openings.length,
    totalOpeningArea: Number(totalOpeningArea.toFixed(2)),
    byType
  };
}

// 輔助函式：計算全棟統計
export function getBuildingSummary() {
  let totalSpaces = 0;
  let totalSpaceArea = 0;
  let totalOpenings = 0;
  let totalOpeningArea = 0;
  const byType = { guardrail: 0, safety_net: 0, cover: 0 };

  const perFloor = FLOORS.map((f) => {
    const fOpenings = f.openings.length;
    const fOpArea = f.openings.reduce((s, o) => s + getOpeningArea(o), 0);
    const fSpaceArea = f.spaces.reduce((s, sp) => s + sp.area, 0);
    totalSpaces += f.spaces.length;
    totalSpaceArea += fSpaceArea;
    totalOpenings += fOpenings;
    totalOpeningArea += fOpArea;
    f.openings.forEach((o) => {
      if (byType[o.protection] !== undefined) byType[o.protection] += 1;
    });
    return {
      id: f.id,
      name: f.name,
      elevation: f.elevation,
      officialArea: f.officialArea,
      spaceCount: f.spaces.length,
      openingCount: fOpenings,
      openingArea: Number(fOpArea.toFixed(2))
    };
  });

  return {
    totalSpaces,
    totalSpaceArea: Number(totalSpaceArea.toFixed(1)),
    totalOpenings,
    totalOpeningArea: Number(totalOpeningArea.toFixed(2)),
    byType,
    perFloor
  };
}
