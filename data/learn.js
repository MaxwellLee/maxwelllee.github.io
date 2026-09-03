/* ============================================================
 * 扶摇计划 · 数据文件：学理 Learn（技术路线 / 学习资源 / 政策法规）
 * 维护说明：新增条目只需在对应数组里追加对象，页面自动渲染。
 * ============================================================ */

window.DATA_LEARN = {

  /* ---------- 技术路线 ---------- */
  routes: [
    {
      id: "multirotor",
      name: "多旋翼",
      en: "Multirotor",
      tag: "当前唯一现实的单人悬停路线",
      principle: "多个电机直驱螺旋桨，通过差速改变各旋翼转速来控制姿态与升力，无机械周期变距，结构极简。",
      pros: ["机械结构最简单，无复杂传动", "控制律成熟（PX4/ArduPilot 开源可用）", "电机响应毫秒级，悬停稳定", "冗余度高，可多电机容错", "供应链成熟、成本最低"],
      cons: ["纯悬停能耗高，无机翼升力", "航程/航时受电池限制最严重（典型 20-40 分钟）", "前飞效率低、速度低"],
      scenes: "单人/双人短途飞行器、观光体验、场内飞行。Jetson One、亿航 EH216-S、小鹏汇天 X2 均为多旋翼路线——这不是巧合，而是当前电池技术水平下的工程必然。"
    },
    {
      id: "liftcruise",
      name: "复合翼",
      en: "Lift + Cruise",
      tag: "航程与安全的折中",
      principle: "独立的两套动力系统：垂直旋翼负责起降，机翼+推进桨负责巡航，巡航时升力由机翼承担。",
      pros: ["巡航效率高，航程远（100-250km 级）", "起降与巡航动力解耦，控制逻辑简单", "悬停失效后可靠机翼滑翔/迫降"],
      cons: ["死重：巡航时垂直旋翼成为纯负担", "两套动力系统成本高", "过渡段（悬停↔巡航）虽比倾转简单，仍需精细控制"],
      scenes: "城际空中出行、海岛/山区摆渡。代表：峰飞盛世龙、沃飞长空 AE200、BETA ALIA（部分构型）。适合远程载人，但单人轻小飞行器上两套系统不划算。"
    },
    {
      id: "tiltrotor",
      name: "倾转旋翼",
      en: "Tilt-rotor / Tilt-prop",
      tag: "性能天花板最高，控制最难",
      principle: "旋翼短舱整体倾转：垂直时当直升机，水平时当螺旋桨飞机，一套动力系统覆盖起降与巡航。",
      pros: ["速度与航程最优（200-320km/h）", "巡航时旋翼效率远高于多旋翼", "无复合翼的死重问题"],
      cons: ["过渡段气动复杂，是事故高发区", "倾转机构增加重量与故障点", "飞控开发难度与适航审定成本最高"],
      scenes: "城际/城市群空中出租车。代表：Joby S4、Archer Midnight（倾转+固定混合）、时的 E20。对个人玩家而言机械复杂度超出车库级制造能力。"
    },
    {
      id: "jet",
      name: "喷气式",
      en: "Jet / Micro-turbine",
      tag: "看起来很酷，物理上吃亏",
      principle: "微型涡喷发动机直接喷流产生推力，或经矢量喷口分配推力实现垂直起降与悬停。",
      pros: ["功率密度高，结构紧凑", "速度潜力大", "不受电池能量密度限制"],
      cons: ["悬停效率极差：喷气悬停比旋翼悬停多耗数倍功率", "微型涡喷耗油率高（SFC 远差于大发动机）", "油门响应慢（秒级），姿态控制困难", "噪音 120dB+，城市环境不可用", "高温喷流对地面/人员危险"],
      scenes: "军事/表演（Jetpack Aviation、Gravity Industries 喷气飞行服）。马丁喷气背包的失败证明：这条路线难以走向大众化个人交通。"
    },
    {
      id: "hydrogen",
      name: "氢燃料电池",
      en: "Hydrogen Fuel Cell",
      tag: "下一代变量（系统层面）",
      principle: "氢气在燃料电池中与氧反应发电，电机驱动旋翼；排放只有水。系统含储氢瓶+燃料电池堆+缓冲电池。",
      pros: ["系统有效能量密度 800-1500 Wh/kg（计入储氢瓶与电堆后），3-5 倍于锂电", "加注快（5-10 分钟 vs 充电 1 小时+）", "低温性能好"],
      cons: ["储氢瓶体积大、系统复杂", "氢基础设施缺失", "系统总效率（电→氢→电）仅约 30%，低于纯电的 90%", "适航审定无先例，成本高"],
      scenes: "中长航程 eVTOL、支线电动飞机（Joby 已试飞氢电验证机）。对单人飞行器：体积与复杂度仍是障碍，属观察项。"
    },
    {
      id: "solidstate",
      name: "固态电池",
      en: "Solid-state Battery",
      tag: "下一代变量（电芯层面）",
      principle: "以固态电解质替代液态电解液，允许更高电压与金属锂负极，本质仍是锂电体系的能量密度跃迁。",
      pros: ["能量密度 400-500 Wh/kg（当前锂电 250-300 Wh/kg）", "不起火不爆炸，本征安全性大幅提升", "快充潜力大"],
      cons: ["量产工艺未成熟，成本极高", "循环寿命与界面问题仍在攻关", "航空级一致性验证尚无标准"],
      scenes: "一旦量产，所有纯电飞行器航程直接 +60% 以上，eVTOL 商业化的时间表将整体改写。宁德时代、丰田等密集投入中。"
    },
    {
      id: "ductedfan",
      name: "涵道风扇",
      en: "Ducted Fan",
      tag: "旋翼的效率与安全的改良项",
      principle: "在螺旋桨外加环形涵道：涵道唇口产生附加升力、约束尾流，同时物理隔离桨叶。",
      pros: ["降噪 10-15dB，城市运行的关键指标", "防伤人、防桨叶打物，安全性本质提升", "小尺度下可提升悬停效率 30-60%", "视觉上有科技感，易获公众接受"],
      cons: ["涵道自身重量与气动阻力", "前飞时涵道效率下降", "大尺度（载人级）涵道增重超过收益，Lilium 的 36 涵道方案即在此翻车"],
      scenes: "Jetson One 等单人小机未采用（重量敏感），城市空中出租车更关注降噪收益。对小尺度单人机是值得实验的方向。"
    }
  ],

  /* 核心论点横幅 */
  routesVerdict: "单人悬停飞行器，当前唯一现实的路线是纯电分布式多旋翼。复合翼/倾转旋翼赢在远程载人，但过渡段控制难；喷气式悬停效率差、噪音 120dB+，难入城市。真正的瓶颈是电池：锂电 250-300 Wh/kg，对煤油 12000 Wh/kg——差了近 50 倍。固态电池（400-500 Wh/kg）与氢能（系统有效 800-1500 Wh/kg）是改写游戏规则的下一个变量。",

  /* 能量密度对比（Wh/kg） */
  energyDensity: [
    { name: "锂离子电池（当前）", value: 275, note: "250-300 Wh/kg，eVTOL 的现实约束" },
    { name: "固态电池（在研）", value: 450, note: "400-500 Wh/kg，量产后航程 +60% 以上" },
    { name: "氢燃料电池（系统有效）", value: 1150, note: "800-1500 Wh/kg，含储氢瓶与电堆" },
    { name: "航空煤油", value: 12000, note: "物理极限参照系，差近 50 倍" }
  ],

  /* ---------- 学习资源：在线书库（本地 PDF） ---------- */
  library: [
    {
      id: "phak",
      title: "飞行员航空知识手册",
      en: "Pilot's Handbook of Aeronautical Knowledge",
      code: "FAA-H-8083-25C",
      desc: "FAA 官方全彩入门百科：空气动力学、飞行原理、气象、发动机、法规，全球飞行员标准教材。美国政府作品，公有领域。",
      source: "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/phak",
      chapters: [
        { file: "assets/books/phak_01_phak_front.pdf", title: "前言与致谢", en: "Front Matter" },
        { file: "assets/books/phak_02_phak_toc.pdf", title: "目录", en: "Table of Contents" },
        { file: "assets/books/phak_03_phak_ch1.pdf", title: "第 1 章 · 飞行入门", en: "Introduction to Flying" },
        { file: "assets/books/phak_04_phak_ch2.pdf", title: "第 2 章 · 航空决策", en: "Aeronautical Decision-Making" },
        { file: "assets/books/phak_05_phak_ch3_0.pdf", title: "第 3 章 · 航空器构造", en: "Aircraft Construction" },
        { file: "assets/books/phak_06_phak_ch4_0.pdf", title: "第 4 章 · 飞行原理", en: "Principles of Flight" },
        { file: "assets/books/phak_07_phak_ch5_0.pdf", title: "第 5 章 · 飞行空气动力学", en: "Aerodynamics of Flight" },
        { file: "assets/books/phak_08_phak_ch6.pdf", title: "第 6 章 · 飞行操纵", en: "Flight Controls" },
        { file: "assets/books/phak_09_phak_ch7.pdf", title: "第 7 章 · 航空器系统", en: "Aircraft Systems" },
        { file: "assets/books/phak_10_phak_ch8.pdf", title: "第 8 章 · 飞行仪表", en: "Flight Instruments" },
        { file: "assets/books/phak_11_phak_ch9.pdf", title: "第 9 章 · 飞行手册与文件", en: "Flight Manuals and Other Documents" },
        { file: "assets/books/phak_12_phak_ch10.pdf", title: "第 10 章 · 重量与平衡", en: "Weight and Balance" },
        { file: "assets/books/phak_13_phak_ch11.pdf", title: "第 11 章 · 航空器性能", en: "Aircraft Performance" },
        { file: "assets/books/phak_14_phak_ch12.pdf", title: "第 12 章 · 航空气象理论", en: "Weather Theory" },
        { file: "assets/books/phak_15_phak_ch13.pdf", title: "第 13 章 · 航空气象服务", en: "Aviation Weather Services" },
        { file: "assets/books/phak_16_phak_ch14_0.pdf", title: "第 14 章 · 机场运行", en: "Airport Operations" },
        { file: "assets/books/phak_17_phak_ch15.pdf", title: "第 15 章 · 空域", en: "Airspace" },
        { file: "assets/books/phak_18_phak_ch16.pdf", title: "第 16 章 · 领航", en: "Navigation" },
        { file: "assets/books/phak_19_phak_ch17.pdf", title: "第 17 章 · 航空医学因素", en: "Aeromedical Factors" },
        { file: "assets/books/phak_20_phak_appendices.pdf", title: "附录", en: "Appendices" },
        { file: "assets/books/phak_21_phak_glossary.pdf", title: "术语表", en: "Glossary" },
        { file: "assets/books/phak_22_phak_index.pdf", title: "索引", en: "Index" }
      ]
    },
    {
      id: "hfh",
      title: "直升机飞行手册",
      en: "Helicopter Flying Handbook",
      code: "FAA-H-8083-21B",
      desc: "旋翼空气动力学、悬停与过渡飞行原理——理解旋翼类飞行器最直接的一本，eVTOL 自学者必读。美国政府作品，公有领域。",
      source: "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/helicopter_flying_handbook",
      chapters: [
        { file: "assets/books/hfh_front.pdf", title: "前言", en: "Front Matter" },
        { file: "assets/books/hfh_contents.pdf", title: "目录", en: "Table of Contents" },
        { file: "assets/books/hfh_ch01.pdf", title: "第 1 章 · 直升机导论", en: "Introduction to the Helicopter" },
        { file: "assets/books/hfh_ch02.pdf", title: "第 2 章 · 飞行空气动力学", en: "Aerodynamics of Flight" },
        { file: "assets/books/hfh_ch03.pdf", title: "第 3 章 · 直升机飞行操纵", en: "Helicopter Flight Controls" },
        { file: "assets/books/hfh_ch04.pdf", title: "第 4 章 · 部件与系统", en: "Components, Sections, and Systems" },
        { file: "assets/books/hfh_ch05.pdf", title: "第 5 章 · 旋翼机飞行手册", en: "Rotorcraft Flight Manual" },
        { file: "assets/books/hfh_ch06.pdf", title: "第 6 章 · 重量与平衡", en: "Weight and Balance" },
        { file: "assets/books/hfh_ch07.pdf", title: "第 7 章 · 直升机性能", en: "Helicopter Performance" },
        { file: "assets/books/hfh_ch08.pdf", title: "第 8 章 · 地面程序与飞行准备", en: "Ground Procedures and Flight Preparations" },
        { file: "assets/books/hfh_ch09.pdf", title: "第 9 章 · 基本飞行机动", en: "Basic Flight Maneuvers" },
        { file: "assets/books/hfh_ch10.pdf", title: "第 10 章 · 高级飞行机动", en: "Advanced Flight Maneuvers" },
        { file: "assets/books/hfh_ch11.pdf", title: "第 11 章 · 特情与危险", en: "Emergencies and Hazards" },
        { file: "assets/books/hfh_ch12.pdf", title: "第 12 章 · 姿态仪表飞行", en: "Attitude Instrument Flying" },
        { file: "assets/books/hfh_ch13.pdf", title: "第 13 章 · 夜间运行", en: "Night Operations" },
        { file: "assets/books/hfh_gloss_index.pdf", title: "术语表与索引", en: "Glossary & Index" }
      ]
    }
  ],

  /* 在线免费书（外链） */
  freeBooks: [
    { title: "Airplane Flying Handbook (FAA-H-8083-3C)", url: "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation", note: "FAA 官网免费下载" },
    { title: "Risk Management Handbook (FAA-H-8083-2A)", url: "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation", note: "搞载人飞行前必读" },
    { title: "Remote Pilot – sUAS Study Guide (FAA-G-8082-22)", url: "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation", note: "无人机法规入门" },
    { title: "Quest for Performance (NASA SP-468)", url: "https://history.nasa.gov/SP-468/sp468.htm", note: "飞机气动演进史，网页版免费" },
    { title: "NASA e-Books 总入口", url: "https://www.nasa.gov/ebooks/", note: "NASA 官方免费电子书库" }
  ],

  /* 购买书籍 */
  books: [
    { title: "《多旋翼飞行器设计与控制》", author: "全权（北航）", note: "最对口的中文教材：建模、传感、估计、控制到决策全覆盖，配套 RflySim 仿真平台与慕课" },
    { title: "《空气动力学基础》", author: "Anderson 著 · 航空工业出版社中译本", note: "空气动力学标准教材" },
    { title: "Introduction to Flight", author: "John D. Anderson", note: "英文原版，比中译本更好读，航空入门第一书" },
    { title: "《自动控制原理》", author: "胡寿松", note: "国内控制理论标准教材（PID、频域分析）" },
    { title: "《卡尔曼滤波与组合导航原理》", author: "秦永元", note: "状态估计进阶" },
    { title: "《小型无人机设计与制作》类实操书", author: "当当/京东自选", note: "配合动手实践" },
    { title: "Aircraft Design: A Conceptual Approach", author: "Daniel Raymer", note: "飞行器总体设计圣经（进阶）" }
  ],

  /* 公开课 */
  courses: [
    { title: "北航《多旋翼飞行器设计与控制》· 全权", org: "中国大学 MOOC", url: "https://www.icourse163.org/course/BUAA-1205700805", note: "最对口的中文系统课", extra: [{ label: "课程中心（课件/仿真）", url: "https://rfly.buaa.edu.cn/course.html" }, { label: "B 站完整版", url: "https://www.bilibili.com/list/ml2627255793" }] },
    { title: "MIT OCW 16.100 Aerodynamics", org: "MIT", url: "https://ocw.mit.edu/courses/16-100-aerodynamics-fall-2005/", note: "空气动力学，讲义作业全免费" },
    { title: "Introduction to Aeronautical Engineering", org: "DelftX · edX", url: "https://www.edx.org/learn/aerospace-engineering/delft-university-of-technology-introduction-to-aeronautical-engineering", note: "代尔夫特理工，edX 免费旁听" },
    { title: "MIT OCW 16.06 Principles of Automatic Control", org: "MIT", url: "https://ocw.mit.edu/courses/16-06-principles-of-automatic-control-fall-2012/", note: "自动控制原理" },
    { title: "Brian Douglas 控制理论系列", org: "YouTube", url: "https://www.youtube.com/@BrianBDouglas", note: "公认最好的控制入门视频：PID、状态空间、卡尔曼滤波" },
    { title: "Steve Brunton · Data-Driven Science & Engineering", org: "YouTube", url: "https://www.youtube.com/@Eigensteve", note: "控制与机器学习的现代视角" }
  ],

  /* 中文平台补充 */
  zhMedia: [
    { title: "中国大学 MOOC", url: "https://www.icourse163.org/", note: "搜“空气动力学”，北航/西工大版本都有" },
    { title: "B 站关键词：PX4 开发教程", url: "https://search.bilibili.com/all?keyword=PX4%20%E5%BC%80%E5%8F%91%E6%95%99%E7%A8%8B", note: "阿木实验室系列质量不错，有配套知乎专栏" },
    { title: "B 站关键词：穿越机装机教程", url: "https://search.bilibili.com/all?keyword=%E7%A9%BF%E8%B6%8A%E6%9C%BA%E8%A3%85%E6%9C%BA%E6%95%99%E7%A8%8B", note: "搜“化骨龙 FPV”“KZ FPV”等 UP 主系列" },
    { title: "B 站关键词：碳纤维手工成型", url: "https://search.bilibili.com/all?keyword=%E7%A2%B3%E7%BA%A4%E7%BB%B4%E6%89%8B%E5%B7%A5%E6%88%90%E5%9E%8B", note: "机架自制基本功" }
  ],

  /* 开源项目 */
  opensource: [
    { name: "PX4", desc: "工业级开源飞控，eVTOL 公司大量基于它开发", url: "https://docs.px4.io/", repo: "https://github.com/PX4/PX4-Autopilot", kind: "飞控固件" },
    { name: "ArduPilot", desc: "功能最全的开源自驾仪，社区极大", url: "https://ardupilot.org/", repo: "https://github.com/ArduPilot/ardupilot", kind: "飞控固件" },
    { name: "Betaflight / INAV", desc: "穿越机固件，代码量小，适合第一个读通", url: "https://betaflight.com/", repo: "https://github.com/betaflight/betaflight", kind: "飞控固件" },
    { name: "Crazyflie (Bitcraze)", desc: "手掌大的开源无人机，软硬件文档全开源，教学神器", url: "https://www.bitcraze.io/", repo: "https://github.com/bitcraze", kind: "飞控固件" },
    { name: "RflySim", desc: "北航全权团队配套仿真平台，免费版够用", url: "https://rfly.buaa.edu.cn/", repo: null, kind: "仿真" },
    { name: "Gazebo + PX4 SITL", desc: "软件在环仿真，不花钱就能“炸机”练习", url: "https://docs.px4.io/main/en/simulation/", repo: null, kind: "仿真" },
    { name: "eCalc", desc: "多旋翼动力选型计算器，选型必备", url: "https://www.ecalc.ch/", repo: null, kind: "工具" },
    { name: "XFLR5", desc: "免费翼型/气动分析", url: "https://www.xflr5.tech/", repo: null, kind: "工具" },
    { name: "OpenVSP", desc: "NASA 免费飞行器总体参数化设计工具", url: "https://openvsp.org/", repo: "https://github.com/OpenVSP/OpenVSP", kind: "工具" },
    { name: "QGroundControl", desc: "开源地面站", url: "https://qgroundcontrol.com/", repo: "https://github.com/mavlink/qgroundcontrol", kind: "工具" }
  ],

  /* 参考设计 */
  references: [
    "搜 \"DIY manned multicopter\"：OpenDrone / DIY eVTOL 社区",
    "YouTube 搜 \"Jetson One engineering\"：Jetson One 公开的技术访谈与拆解",
    "亿航 / Volocopter / Joby 的适航审定公开文件（FAA/EASA/CAAC 官网可查 G-1 审定基础），学习“载人级”安全设计要求"
  ],

  /* 社区与资讯 */
  community: [
    { name: "ArduPilot Discourse", url: "https://discuss.ardupilot.org/", note: "提问质量最高的飞控社区" },
    { name: "PX4 Discuss", url: "https://discuss.px4.io/", note: "PX4 官方论坛" },
    { name: "DIY Drones", url: "https://diydrones.com/", note: "老牌 DIY 无人机社区" },
    { name: "eVTOL.news", url: "https://evtol.news/", note: "Vertical Flight Society 官方机型数据库，研究竞品用" },
    { name: "Vertical Flight Society", url: "https://vtol.org/", note: "免费 Vertiflite 杂志 + 学生设计竞赛" },
    { name: "知乎话题", url: "https://www.zhihu.com/topic/19560840/hot", note: "“无人机”“多旋翼”“eVTOL”“低空经济”" },
    { name: "微信公众号", url: null, note: "无人机、通航在线、电动航空报道、eVTOL 通社" }
  ],

  /* 竞赛 */
  competitions: [
    "全国大学生飞行器设计创新大赛（CADC）",
    "“挑战杯” / “互联网+”低空经济赛道",
    "Vertical Flight Society 学生设计竞赛（国际）",
    "iFlight / 穿越机竞速赛（练手控飞行）"
  ],

  /* ---------- 政策法规时间线 ---------- */
  policy: [
    { date: "2023-06", title: "《无人驾驶航空器飞行管理暂行条例》发布", tag: "国家法规", desc: "国务院、中央军委发布，是我国无人驾驶航空器管理的首部行政法规。", link: "https://www.gov.cn/zhengce/content/202306/content_6888799.htm" },
    { date: "2024-01-01", title: "《暂行条例》正式施行", tag: "国家法规", desc: "微型/轻型/小型无人机分类管理，适飞空域与实名登记制度落地。自学飞行者的必读法规。", link: "https://www.gov.cn/zhengce/content/202306/content_6888799.htm" },
    { date: "2024-03", title: "“低空经济”首次写入政府工作报告", tag: "国家战略", desc: "2024 年全国两会，低空经济被列为新增长引擎，自此进入国家战略性新兴产业序列。", link: null },
    { date: "进行中", title: "民航局适航审定体系（TC / PC / AC）", tag: "适航审定", desc: "载人 eVTOL 须依次取得型号合格证 TC、生产许可证 PC、单机适航证 AC。民航局对 eVTOL 采用专用条件（SC）逐案审定——亿航 EH216-S 的审定过程公开文件是最好的学习案例。", link: "https://www.caac.gov.cn/" },
    { date: "2023-12", title: "深圳：低空经济 20 条措施", tag: "深圳地方", desc: "《深圳市支持低空经济高质量发展的若干措施》：对载人 eVTOL 取得适航证给予最高 1500 万元奖励。", link: "https://www.sz.gov.cn/" },
    { date: "目标 2025 年底", title: "深圳：1000 个起降平台 + SILAS", tag: "深圳地方", desc: "深圳规划到 2025 年底建成 1000 个以上低空起降平台，并上线 SILAS 智能融合低空系统（Smart Integrated Lower Airspace System），实现低空数字化管理。深圳另有全国首部低空经济地方立法《深圳经济特区低空经济产业促进条例》。", link: "https://www.sz.gov.cn/" }
  ],

  /* 证照 */
  license: {
    title: "CAAC 民用无人机操控员执照",
    desc: "视距内/超视距驾驶员，考点全国都有，深圳多家培训机构，费用约 5000–10000 元。注意：微型/轻型无人机在适飞空域飞行不需要执照，建议第二年做载重机型时再考。",
    link: "https://uom.caac.gov.cn/",
    linkLabel: "UOM 平台（报名与实名登记）"
  }
};
