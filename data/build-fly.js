/* ============================================================
 * 扶摇计划 · 数据文件：造物 Build（模拟实践 / 手工创作）+ 飞行 Fly（展会 / 体验 / 御剑）
 * ============================================================ */

window.DATA_BUILD = {

  /* ---------- 模拟实践 ---------- */
  sims: [
    { name: "FPV Freerider", kind: "FPV 模拟器", price: "Steam 国区 ¥26", desc: "用电脑练习第一人称视角（FPV）飞行。控制器支持与系统要求见商店页。", url: "https://store.steampowered.com/app/854250/?cc=cn" },
    { name: "Liftoff: FPV Drone Racing", kind: "FPV 模拟器", price: "Steam 国区 ¥139", desc: "面向竞速和自由飞行的桌面模拟器，可在虚拟赛道上练习控速与转弯。", url: "https://store.steampowered.com/app/410340/?cc=cn" },
    { name: "VelociDrone", kind: "FPV 模拟器", price: "基础许可 £16.99", desc: "官网分别列出基础许可和可选内容，购买前可核对适用平台及所需项目。", url: "https://www.velocidrone.com/shop" },
    { name: "PX4 SITL + Gazebo", kind: "飞控仿真", price: "免费开源", desc: "软件在环（SITL）让飞控与虚拟环境一起在电脑上运行。PX4 将现代 Gazebo 列为主要仿真环境。", url: "https://docs.px4.io/main/en/sim_gazebo_gz/" },
    { name: "RflySim", kind: "飞控仿真", price: "基础版免费", desc: "北航课程配套的仿真工具链。按实验核对所需版本，以及 MATLAB、Simulink 等依赖和授权。", url: "https://rflysim.com/doc/zh/1.Start/overview.html" },
    { name: "jMAVSim", kind: "社区支持的仿真器", price: "免费开源", desc: "可用来复现采用它的旧版四旋翼教学案例。PX4 v1.18 文档将其列为社区支持的仿真器，依赖和可用性随版本而异。", url: "https://docs.px4.io/v1.18/en/simulation/community_supported_simulators" }
  ],

  /* 原学习方案的预算样例，阶段分组与下表逐项对应。 */
  roadmap: [
    {
      phase: "阶段 0", weeks: "第 1–4 周", budget: "376–589 元", title: "模拟器先行",
      goal: "熟悉姿态控制和遥控输入，记录自己的练习基线。",
      tasks: ["先确认手边控制器与模拟器兼容，再决定是否采购", "从三款 FPV 模拟器中选择一款，在同一虚拟场地重复练习", "配合阅读 FAA PHAK 第 4、5 章，梳理作用力与飞行姿态"],
      pass: "在模拟器中稳定完成起飞、八字航线和降落"
    },
    {
      phase: "阶段 1", weeks: "第 5–10 周", budget: "500–900 元", title: "第一架真机",
      goal: "将模拟器里练习的动作与小型航模的实际表现对照。",
      tasks: ["比较室内小机套装与二手整机，按实际配置询价", "通过 UOM 平台核对实名登记和空域要求", "记录目视悬停和慢速航线练习，对比实飞与模拟记录"],
      pass: "能完成小机的基本操作，并说明两项与仿真不同的现象"
    },
    {
      phase: "阶段 2", weeks: "第 11–20 周", budget: "1250–1600 元", title: "自组一架小型穿越机",
      goal: "把控制理论用到自己的航模上，理解机架、动力和飞控各自的作用。",
      tasks: ["对照所选机型手册列出器材与兼容条件", "记录装配过程中遇到的问题和实际支出", "对照 Betaflight 文档和日志解释一次输入与反馈"],
      pass: "完成小型航模作品，能根据记录解释飞行姿态的变化"
    },
    {
      phase: "阶段 3", weeks: "第 21–36 周", budget: "0 元新增硬件", title: "飞控与仿真",
      goal: "通过可重复的仿真实验理解状态估计和反馈控制。",
      tasks: ["在 PX4 与 Gazebo 的同一场景中保存两次飞行日志", "对照北航公开课的模型与状态估计章节", "用图表解释模拟高度与估计高度之间的偏差"],
      pass: "能复现实验条件，并给出误差来源与证据"
    },
    {
      phase: "阶段 4", weeks: "第 37–52 周", budget: "800–1000 元（选配）", title: "载重机型的设计评估",
      goal: "评估放大机型后的质量与能耗变化，完成原方案中的设计文档。",
      tasks: ["在虚拟机型中比较不同载荷假设对航时的影响", "分别记录部件质量、整机质量与能源储备", "列出模型假设和需进一步验证的结果"],
      pass: "提交仿真日志、质量预算表和测试结论"
    }
  ],
  budgetTable: [
    ["遥控器", "350–450"],
    ["FPV 模拟器（两款 Steam 选项）", "26–139"],
    ["室内小机或二手整机", "500–900"],
    ["模型套件、电池与充电器", "1200–1500"],
    ["开发板", "50–100"],
    ["原方案后期机型与复用件", "800–1000"],
    ["六项全部购入的合计", "2926–4089"]
  ],
  budgetNote: "硬件沿用原学习方案的估算；模拟器取 2026 年 12 月 1 日核对的两款 Steam 中国区价格，合计按六项各买一次计算。英镑计价的 VelociDrone 单列在模拟器卡片。已有器材和只做软件仿真的项目可扣除对应项。电脑、图传眼镜、运费及付费软件授权另计；采购时按所在地区、型号和套装内容询价。",

  /* ---------- 手工创作 ---------- */
  fpvGuide: {
    title: "小型穿越机制作记录",
    intro: "动手前核对具体机型的手册，制作中记录选型、装配和测试结果，方便回头排查问题。",
    steps: [
      { name: "选机型", detail: "记录机架尺寸、用途和参考手册的版本。" },
      { name: "核对部件", detail: "在结构图中标注实际使用的机架、电源、传感器与控制器。" },
      { name: "记录装配", detail: "保留装配照片和检查记录，写明与手册示例的差异。" },
      { name: "对照日志", detail: "挑选一段模拟记录，对齐目标姿态与测量姿态。" },
      { name: "整理证据", detail: "标注资料出处与版本，列出尚待验证的问题。" }
    ],
    source: "https://betaflight.com/docs/wiki/app", sourceLabel: "Betaflight 官方工具说明"
  },
  supplyChain: [
    { name: "T-MOTOR", kind: "动力系统", note: "厂商官网提供按产品系列整理的技术参数与资料。", url: "https://en.tmotor.com/" },
    { name: "好盈 Hobbywing", kind: "电调与动力系统", note: "产品手册分别列出不同系列的电气参数、接口和适用范围。", url: "https://www.hobbywing.com/" },
    { name: "格瑞普 Grepow", kind: "电池", note: "Gens ace 与 Tattu 是格瑞普旗下品牌，可从厂商目录核对产品系列。", url: "https://www.grepow.com/brands/index.html" },
    { name: "Pixhawk 系列", kind: "飞控硬件资料", note: "PX4 文档按具体板型列出厂商和支持情况，CUAV、Holybro 等为不同供应商。", url: "https://docs.px4.io/main/en/flight_controller/" },
    { name: "拓竹 Bambu Lab", kind: "3D 打印", note: "用于课堂模型外形和结构展示。材料与打印机兼容性可查厂商指南。", url: "https://bambulab.com/" }
  ],
  firmware: [
    { name: "PX4", desc: "开源飞控。官方文档、仿真环境与版本说明可配合学习。", repo: "https://github.com/PX4/PX4-Autopilot", doc: "https://docs.px4.io/" },
    { name: "ArduPilot", desc: "开源飞行控制平台，支持在电脑中运行软件在环仿真。", repo: "https://github.com/ArduPilot/ardupilot", doc: "https://ardupilot.org/dev/docs/simulation-2.html" },
    { name: "Betaflight", desc: "开源飞控。官方工具文档说明浏览器应用和版本兼容性。", repo: "https://github.com/betaflight/betaflight", doc: "https://betaflight.com/docs/wiki/app" },
    { name: "Crazyflie", desc: "Bitcraze 的微型飞行机器人固件，配有代码文档和模拟案例。", repo: "https://github.com/bitcraze/crazyflie-firmware", doc: "https://www.bitcraze.io/documentation/repository/crazyflie-firmware/master/" }
  ]
};

window.DATA_FLY = {

  /* ---------- 展会日历（本地优先） ---------- */
  events: [
    { name: "第十六届中国国际航空航天博览会", start: "2026-12-07", end: "2026-12-13", location: "珠海国际航展中心（金湾）", distance: "珠海", desc: "本届展期调整至 12 月 7–13 日。专业观众日为 8–10 日，公众日为 11–13 日，购票前请核对票种。", url: "https://www.airshow.com.cn/Category_1432/Index_1.aspx" },
    { name: "第十一届世界无人机大会暨国际低空经济与无人系统博览会", start: "2027-05-20", end: "2027-05-23", location: "深圳会展中心（福田）", distance: "本地", desc: "展会涵盖通用航空、eVTOL 和无人系统。论坛安排和观众报名以组委会公布为准。", url: "https://droneworldcongress.com/" },
    { name: "第二十八届中国国际高新技术成果交易会", start: "2026-11-26", end: "2026-11-28", location: "深圳国际会展中心（宝安）", distance: "本地", desc: "本届高交会设低空经济与空天展区，可查阅主办方公布的展期安排。", url: "https://www.chtf.com/canzhanzhiyin/schedule/" },
    { name: "第四届未来空中交通发展大会暨 eVTOL 产业展览会", start: "2026-09-16", end: "2026-09-17", location: "深圳国际会展中心（宝安）", distance: "本地", desc: "深圳 eVTOL 专题展，议题涵盖飞行器研发、适航与供应链。", url: "https://worldevtol.com/zh" }
  ],

  /* ---------- 体验飞行 ---------- */
  experiences: [
    { name: "动力伞 / 滑翔伞体验", where: "深圳及惠州周边", price: "由营地按项目报价", desc: "双人伞由教练带飞。预约时向营地核实当天开放情况、飞行场地、天气条件和退改规则。", url: null },
    { name: "小鹏汇天飞行营地", where: "广州等地", price: "以官方活动为准", desc: "汇天官网提供飞行营地介绍和预约咨询。请向营地确认开放日期、参与资格及体验项目。", url: "https://cn.aridge.com/" },
    { name: "FPV 模拟器体验", where: "家里", price: "依所选软件与地区定价", desc: "先核对电脑系统与控制器支持情况。模拟器的商店页和仿真文档见「造物 · 模拟实践」。", url: "#build" }
  ]
};
