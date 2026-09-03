/* ============================================================
 * 扶摇计划 · 数据文件：造物 Build（模拟实践 / 手工创作）+ 飞行 Fly（展会 / 体验 / 御剑）
 * ============================================================ */

window.DATA_BUILD = {

  /* ---------- 模拟实践 ---------- */
  sims: [
    { name: "FPV Freerider", kind: "FPV 模拟器", price: "Steam 约 22 元", desc: "最便宜的 FPV 入门模拟器，手感偏娱乐，适合第一张机票。", url: "https://store.steampowered.com/search/?term=FPV%20Freerider" },
    { name: "Liftoff", kind: "FPV 模拟器", price: "Steam 约 60-90 元", desc: "穿越机模拟器标杆之一，物理手感与画质均衡，赛道丰富。", url: "https://store.steampowered.com/search/?term=Liftoff" },
    { name: "VelociDrone", kind: "FPV 模拟器", price: "约 130 元", desc: "穿越机竞速标准模拟器，职业选手的训练场，物理最硬核。", url: "https://www.velocidrone.com/" },
    { name: "PX4 SITL + Gazebo", kind: "飞控仿真", price: "免费开源", desc: "在电脑里跑完整 PX4 飞控：改代码、跑任务、看炸机——工程师的核心训练场。", url: "https://docs.px4.io/main/en/simulation/" },
    { name: "RflySim", kind: "飞控仿真", price: "免费版够用", desc: "北航全权团队配套其教材的建模与半物理仿真平台，与《多旋翼飞行器设计与控制》课程联动。", url: "https://rfly.buaa.edu.cn/" },
    { name: "jMAVSim", kind: "飞控仿真", price: "免费开源", desc: "轻量级 PX4 SITL 仿真器，低配电脑也能跑，入门友好。", url: "https://docs.px4.io/main/en/sim_jmavsim/" }
  ],

  /* 第一年路线图（来自《第一年学习上手计划》） */
  roadmap: [
    {
      phase: "阶段 0", weeks: "第 1-4 周", budget: "约 450 元", title: "模拟器先行",
      goal: "在电脑上“炸机”100 次，比真机炸 1 次便宜得多。",
      tasks: ["入手 RadioMaster Pocket ELRS 遥控器（350-450 元），USB 连电脑", "模拟器三选一：FPV Freerider / Liftoff / VelociDrone", "同步看全权慕课第 1-2 章 + FAA PHAK 第 4-5 章"],
      pass: "Acro 模式手动起飞、悬停、八字飞行、降落不炸机（约 20-40 小时）"
    },
    {
      phase: "阶段 1", weeks: "第 5-10 周", budget: "约 600-900 元", title: "第一架真机",
      goal: "真机的手感、震动、风向、心理压力与模拟器完全不同，必须尽早摸真机。",
      tasks: ["路线 A（省钱安全）：Mobula6/7 室内小机套机约 500-700 元", "路线 B：闲鱼二手 3 寸穿越机整机 800-1200 元（先学会验机）", "完成 UOM 平台实名登记，学会查深圳适飞空域", "同步看全权慕课第 3-5 章"],
      pass: "目视稳定悬停与慢速航线；会换桨、焊电机线、用 Betaflight 改参数"
    },
    {
      phase: "阶段 2", weeks: "第 11-20 周", budget: "约 1200-1500 元", title: "自组一架 3/5 寸穿越机",
      goal: "第一年最核心的实践：亲手选每个零件、焊每根线、调每个参数。",
      tasks: ["F4/F7 飞塔（400-500 元）+ 1500-2300KV 电机×4 + 机架 + 电池×3 + 充电器", "全程 Betaflight：刷固件、校准、配端口、设模式、调 PID", "入门 STM32（正点原子板约 100 元），回头读 Betaflight 源码传感器驱动"],
      pass: "从零装出能飞的机器，能解释每个 PID 参数改变后手感为什么变化"
    },
    {
      phase: "阶段 3", weeks: "第 21-36 周", budget: "约 0 元", title: "飞控与仿真深入",
      goal: "从“玩家”转向“工程师”。",
      tasks: ["PX4 SITL + Gazebo 全免费仿真，跑通第一个自定义模块（如改混控器逻辑）", "全权慕课第 6-10 章 + RflySim 免费版做建模与半物理仿真", "看 Brian Douglas 的 KF 系列，在 STM32 上实现一维卡尔曼定高", "开始读 ArduPilot/PX4 的 GitHub issue 和论文（没有捷径）"],
      pass: "能在仿真里改飞控代码并验证；能写出互补滤波与一维卡尔曼滤波"
    },
    {
      phase: "阶段 4", weeks: "第 37-52 周", budget: "约 800-1000 元", title: "放大验证：1 米轴距载重机",
      goal: "向载重机型迈进的第一步，产出一整套设计文档。",
      tasks: ["用 eCalc 做动力选型计算", "机架：碳管 + 3D 打印连接件（拓竹 A1 mini 或代打印）", "飞控：Pixhawk 6C / CUAV 二手（500-800 元）刷 PX4", "全程写设计文档：重量预算、功率计算、失效模式分析——这就是未来的作品集"],
      pass: "完成载重机悬停测试（吊载先于自由飞），设计文档齐全"
    }
  ],
  budgetTable: [
    ["RadioMaster Pocket 遥控器", "350-450"],
    ["FPV 模拟器", "22-130"],
    ["室内小机或二手整机", "500-900"],
    ["自组穿越机（含电池充电器）", "1200-1500"],
    ["STM32 开发板", "50-100"],
    ["载重机（飞控+动力+机架，部分复用）", "800-1000"],
    ["第一年合计", "约 2900-4100"]
  ],
  budgetNote: "省钱技巧：闲鱼买二手（遥控器、眼镜、充电器最保值）、加本地 FPV 群捡漏、工具优先借用创客空间（柴火创客空间等）。每周时间分配：工作日晚上 1-1.5 小时理论，周末半天动手，理论:实践 ≈ 1:1。",

  /* ---------- 手工创作 ---------- */
  fpvGuide: {
    title: "穿越机装机指南",
    intro: "跟着 B 站教程走完全程，在 Betaflight 里完成刷固件、校准加速度计、设端口、配模式开关、调 PID——PID 环节正好把控制理论课上学的用起来。",
    steps: [
      { name: "选机架", detail: "3 寸室内/拍摄，5 寸花飞/竞速；碳板厚度 5mm 起步" },
      { name: "选动力", detail: "电机 KV 值与电池 S 数匹配；F4/F7 飞塔（飞控+电调一体）最省心" },
      { name: "焊接组装", detail: "电机线、电容、接收机、图传；焊点饱满、绝缘到位" },
      { name: "调参", detail: "Betaflight：端口→模式→滤波→PID；先默认再微调" },
      { name: "试飞", detail: "先目视后 FPV；先开阔地后复杂环境；查适飞空域" }
    ],
    bilibili: "https://search.bilibili.com/all?keyword=%E7%A9%BF%E8%B6%8A%E6%9C%BA%E8%A3%85%E6%9C%BA%E6%95%99%E7%A8%8B"
  },
  supplyChain: [
    { name: "T-Motor", kind: "电机/电调/桨", note: "南昌品牌，淘宝全有，多旋翼动力标杆", url: "https://www.tmotor.com/" },
    { name: "好盈 Hobbywing", kind: "电调/动力", note: "深圳本地，电调老牌大厂", url: "https://www.hobbywing.com/" },
    { name: "格氏 ACE / Tattu 格瑞普", kind: "电池", note: "Tattu 为深圳本地品牌，航模电池主流选择", url: "https://www.tattu.com.cn/" },
    { name: "Pixhawk / CUAV / Holybro", kind: "飞控硬件", note: "CUAV（广州雷迅）与 Holybro 是 PX4 生态主力硬件商", url: "https://docs.px4.io/main/en/flight_controller/" },
    { name: "拓竹 Bambu Lab", kind: "3D 打印", note: "深圳公司，PETG-CF 耗材打连接件/机架件", url: "https://bambulab.com/" },
    { name: "华强北 / 珠三角碳纤加工厂", kind: "综合采购", note: "电子件一站配齐；淘宝搜“碳纤维管”遍地珠三角加工厂", url: null }
  ],
  firmware: [
    { name: "PX4", desc: "工业级开源飞控，eVTOL 公司大量基于它开发；SITL 仿真生态完善", repo: "https://github.com/PX4/PX4-Autopilot", doc: "https://docs.px4.io/" },
    { name: "ArduPilot", desc: "功能最全的开源自驾仪，社区极大，机型覆盖从潜艇到直升机", repo: "https://github.com/ArduPilot/ardupilot", doc: "https://ardupilot.org/" },
    { name: "Betaflight", desc: "穿越机固件，代码量小，适合第一个读通的开源飞控", repo: "https://github.com/betaflight/betaflight", doc: "https://betaflight.com/" },
    { name: "Crazyflie", desc: "手掌大的全开源无人机（软硬件文档全开），教学神器", repo: "https://github.com/bitcraze", doc: "https://www.bitcraze.io/" }
  ]
};

window.DATA_FLY = {

  /* ---------- 展会日历（本地优先） ---------- */
  events: [
    { name: "2026 深圳 eVTOL 产业发展大会", date: "2026-09-16 至 09-17", location: "深圳国际会展中心（宝安）", distance: "本地", desc: "eVTOL 全产业链专业展：整机、供应链、基础设施、投融资，深圳低空经济主场秀。", url: "https://www.worldevtol.com/", hot: true },
    { name: "中国国际航空航天博览会（珠海航展）", date: "2026-11-10 至 11-15", location: "珠海国际航展中心", distance: "周边 · 车程约 2 小时", desc: "两年一届的中国最大航展，近年专设低空经济馆，eVTOL 整机云集。", url: "https://www.airshow.com.cn/", hot: true },
    { name: "世界无人机大会 / UASE 国际无人机展", date: "每年 5 月", location: "深圳会展中心（福田）", distance: "本地", desc: "全球无人机产业链最大展会之一，消费级到行业级全覆盖。", url: "https://www.china-drone.com.cn/", hot: false },
    { name: "中国国际高新技术成果交易会（高交会）", date: "每年 11 月", location: "深圳", distance: "本地", desc: "深圳主场综合科技展，低空经济已成固定板块。", url: "https://www.chtf.com/", hot: false }
  ],

  /* ---------- 体验飞行 ---------- */
  experiences: [
    { name: "动力伞 / 滑翔伞体验", where: "深圳 · 惠州 · 大鹏半岛", price: "约 300-600 元/次", desc: "离地最近的合法飞行体验：双人伞带飞，无需任何基础，当天可约。大众点评/美团搜“滑翔伞 惠州”“动力伞 深圳”。", url: null },
    { name: "小鹏汇天飞行营地", where: "全国多城巡展 + 广州总部", price: "以官方活动为准", desc: "汇天的用户飞行体验营，可近距离接触旅航者系列并报名试飞体验（需通过官方公众号报名）。", url: "https://www.aeroht.com/" },
    { name: "FPV 模拟器体验", where: "家里", price: "22-130 元", desc: "最便宜的“飞行”：一只 RadioMaster Pocket + FPV Freerider，今晚就能起飞。详见「造物 · 模拟实践」。", url: "#build" }
  ]
};
