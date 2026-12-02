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
      tag: "电机驱动旋翼，适合短时悬停",
      principle: "多个旋翼共同产生升力。常见电动定距桨机型通过调节各电机转速改变总推力和姿态。",
      pros: ["电机可分别调节，传动机构较少", "具备垂直起降和定点悬停能力"],
      cons: ["悬停时旋翼需持续承担整机重量", "缺少固定翼分担巡航升力，航时受载荷和电量影响"],
      scenes: "Jetson ONE 是单座实例，厂家标示航时约 20 分钟。亿航 EH216-S 采用多旋翼构型，面向双人短途飞行。",
      source: "https://jetson.com/jetson-one",
      sourceLabel: "Jetson ONE 参数"
    },
    {
      id: "liftcruise",
      name: "复合翼",
      en: "Lift + Cruise",
      tag: "起降与巡航分别提供推力",
      principle: "独立的两套动力系统：垂直旋翼负责起降，机翼+推进桨负责巡航，巡航时升力由机翼承担。",
      pros: ["巡航时机翼承担升力", "可分别为起降与前飞优化旋翼和推进桨"],
      cons: ["巡航时仍需携带垂直起降装置", "悬停失去升力时，建立机翼升力需要足够的空速和高度"],
      scenes: "峰飞盛世龙、沃兰特 VE25-100 和 BETA ALIA A250 都采用这一构型，适用于同时需要垂直起降和翼载巡航的任务。"
    },
    {
      id: "tiltrotor",
      name: "倾转旋翼",
      en: "Tilt-rotor / Tilt-prop",
      tag: "旋翼转向，兼顾悬停与巡航",
      principle: "倾转旋翼改变推力方向。悬停时主要向上托举机体，前飞时提供向前的推力，机翼逐渐承担升力。部分机型还保留固定旋翼。",
      pros: ["可在起降与巡航中复用倾转推进装置", "机翼在巡航阶段分担升力"],
      cons: ["倾转机构增加结构重量与维护工作", "过渡阶段须同时验证推力分配、机翼升力与姿态控制"],
      scenes: "典型机型包括 Joby S4、Archer Midnight、时的 E20 和沃飞长空 AE200。"
    },
    {
      id: "jet",
      name: "喷气式",
      en: "Jet / Micro-turbine",
      tag: "高速喷流直接产生推力",
      principle: "微型涡喷发动机直接喷流产生推力，或经矢量喷口分配推力实现垂直起降与悬停。",
      pros: ["功率密度高，结构紧凑", "速度潜力大", "不受电池能量密度限制"],
      cons: ["同等悬停推力下，高速小流量喷流通常需要更大功率", "涡轮推力响应、热喷流及噪声制约近地使用"],
      scenes: "喷气飞行服用于短时演示，任务持续时间、场地和地面保障条件均需单独评估。"
    },
    {
      id: "hydrogen",
      name: "氢燃料电池",
      en: "Hydrogen Fuel Cell",
      tag: "燃料电池向电机供电",
      principle: "氢与氧在燃料电池中反应，产生电、水和热。机载系统还包括储氢装置、电堆和辅助设备，部分机型配有缓冲电池。",
      pros: ["可携带燃料，在飞行中持续发电", "缓冲电池可分担起飞、爬升时的峰值功率"],
      cons: ["储氢装置和电堆占用质量及空间", "可用电量取决于储氢量、转换效率和辅助设备耗电，需计入热管理"],
      scenes: "Joby 披露，液氢电动验证机在 2024 年一次飞行中完成 523 英里（约 842 km）。这是特定验证机的单次试飞纪录。",
      source: "https://ir.jobyaviation.com/news-events/press-releases/detail/101/joby-demonstrates-potential-for-emissions-free-regional",
      sourceLabel: "Joby 试飞报告"
    },
    {
      id: "solidstate",
      name: "固态电池",
      en: "Solid-state Battery",
      tag: "电芯材料与结构",
      principle: "固态电解质可以承担电极之间的离子传导。电芯比能量还取决于电极材料、活性物质占比与封装。",
      pros: ["部分设计可搭配锂金属负极，提升电芯比能量", "可减少电芯中易燃有机液体的用量"],
      cons: ["电极和固态电解质的界面接触会影响内阻与循环寿命", "部分锂金属全固态电芯在滥用条件下仍存在燃烧风险"],
      scenes: "评估航空应用还需测量电池包的峰值功率、散热、循环寿命和故障隔离能力。",
      source: "https://www.sandia.gov/research/publications/details/unveiling-the-thermite-driven-lithium-fire-ignition-in-solid-state-batterie-2025-05-21/",
      sourceLabel: "桑迪亚国家实验室安全研究"
    },
    {
      id: "ductedfan",
      name: "涵道风扇",
      en: "Ducted Fan",
      tag: "在旋翼外设置涵道",
      principle: "环形涵道引导气流，涵道唇口在特定工况下可以产生附加升力，外壁也可为桨叶提供一定遮挡。",
      pros: ["可以改变桨尖流动和噪声传播方向", "可将桨叶与侧向接触部分隔开"],
      cons: ["涵道增重并引入气动阻力", "净推力、效率和噪声受直径、叶尖间隙与飞行速度影响"],
      scenes: "从小型无人机到载人原型机，选择涵道时都需在相同推力、质量和速度条件下比较其收益。"
    }
  ],

  /* 核心论点横幅 */
  routesVerdict: "先确定飞行任务：悬停时间、巡航距离和载荷分别是多少？多旋翼可直接依靠旋翼悬停，复合翼和倾转旋翼可在巡航中利用机翼升力。能源方案还要结合整机质量、可用功率和储备能量评估。",

  /* 比能量均以完整电芯质量为分母，附各自测量或披露口径。 */
  energyDensity: [
    { name: "Molicel P45B", value: 242, note: "21700 圆柱锂离子电芯，产品数据表给出的质量比能量。", source: "https://www.molicel.com/wp-content/uploads/INR21700P45B_1.4_Product-Data-Sheet-of-INR-21700-P45B-80109.pdf", sourceLabel: "电芯数据表" },
    { name: "QuantumScape QSE-5", value: 301, note: "2024 年公布的锂金属 B 样电芯，25 ℃、0.2 C 放电条件下测量。", source: "https://www.sec.gov/Archives/edgar/data/1811414/000095017024116656/qs-ex99_1.htm", sourceLabel: "样品测试数据" },
    { name: "盛世龙航空方壳电芯", value: 350, note: "2026 年 8 月，峰飞公布盛世龙验证用航空电池所配方壳电芯的最高比能量。", source: "https://www.autoflight.com/zh/news/v2000em350whkg/", sourceLabel: "峰飞验证公告" }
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
        { file: "assets/books/phak_25c_mosaic_addendum.pdf", title: "2025 年 MOSAIC 补遗", en: "FAA Addendum · 5 pages" },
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
    { title: "Airplane Flying Handbook（FAA-H-8083-3C）", url: "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook", note: "固定翼飞行教材，可按章节下载，官网另列补充材料。" },
    { title: "Risk Management Handbook（FAA-H-8083-2A）", url: "https://www.faa.gov/regulationspolicies/handbooksmanuals/risk-management-handbook-faa-h-8083-2a", note: "FAA 风险识别、评估与航空决策教材。" },
    { title: "Remote Pilot – sUAS Study Guide（FAA-G-8082-22）", url: "https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/remote_pilot_study_guide.pdf", note: "2016 年美国小型无人机驾驶员学习指南，用于了解考试主题与基础概念。国内飞行规定见本站政策栏。" },
    { title: "Quest for Performance（NASA SP-468）", url: "https://ntrs.nasa.gov/citations/19850023776", note: "NASA 技术报告库收录的航空设计史，可下载原书。" },
    { title: "Aviation Weather Handbook（FAA-H-8083-28B）", url: "https://www.faa.gov/regulationspolicies/handbooksmanuals/aviation/faa-h-8083-28b-aviation-weather-handbook", note: "FAA 于 2026 年 4 月更新的航空气象手册，涵盖天气系统与飞行气象资料。" }
  ],

  /* 购买书籍 */
  books: [
    { title: "《多旋翼飞行器设计与控制》", author: "全权（北航）", note: "中文教材，建模、传感、估计、控制到决策全覆盖，配套 RflySim 仿真平台与慕课" },
    { title: "《空气动力学基础》", author: "John D. Anderson", note: "空气动力学标准教材" },
    { title: "Introduction to Flight", author: "John D. Anderson", note: "英文教材，讲解飞机性能、气动和飞行力学。" },
    { title: "《自动控制原理》", author: "胡寿松", note: "国内控制理论标准教材（PID、频域分析）" },
    { title: "《惯性导航》", author: "秦永元", note: "从惯性测量理解姿态、速度和位置估计。" },
    { title: "Aircraft Design: A Conceptual Approach", author: "Daniel Raymer", note: "飞行器概念设计教材，可用于了解总体方案权衡。" }
  ],

  /* 公开课 */
  courses: [
    { title: "北航《多旋翼飞行器设计与控制》· 全权", org: "中国大学 MOOC", url: "https://www.icourse163.org/course/BUAA-1205700805", note: "北航课程，配套课件可在课程中心按章获取。", extra: [{ label: "课程中心（课件/仿真）", url: "https://rfly.buaa.edu.cn/course/" }] },
    { title: "MIT OCW 16.100 Aerodynamics", org: "MIT", url: "https://ocw.mit.edu/courses/16-100-aerodynamics-fall-2005/", note: "空气动力学，讲义作业全免费" },
    { title: "Introduction to Aeronautical Engineering I", org: "TU Delft OpenCourseWare", url: "https://ocw.tudelft.nl/courses/introduction-aeronautical-engineering/", note: "代尔夫特理工大学开放课件，从飞行史及基本气动原理入门，可自由浏览、下载。" },
    { title: "MIT OCW 16.06 Principles of Automatic Control", org: "MIT", url: "https://ocw.mit.edu/courses/16-06-principles-of-automatic-control-fall-2012/", note: "自动控制原理" },
    { title: "Brian Douglas 控制理论系列", org: "MathWorks", url: "https://www.mathworks.com/videos/tech-talks/controls.html", note: "按主题查找 PID、状态空间和卡尔曼滤波的视频与配套资料。" },
    { title: "Data-Driven Science & Engineering", org: "Steven Brunton / J. Nathan Kutz", url: "https://databookuw.com/", note: "教材作者维护的课程资源，包括数据、示例代码和讲课视频。" }
  ],

  /* 中文平台补充 */
  zhMedia: [
    { title: "北航可靠飞行控制研究组", url: "https://rfly.buaa.edu.cn/resources.html", note: "课程团队整理的教材介绍、中文课件和公开课入口。" },
    { title: "PX4 中文指南 · 仿真", url: "https://docs.px4.io/main/zh/simulation/", note: "按所用版本查阅飞控仿真说明，比较软件在环与硬件在环。" },
    { title: "RflySim 中文文档", url: "https://rflysim.com/doc/zh/1.Start/overview.html", note: "查找建模、仿真实验和版本适用范围。" }
  ],

  /* 开源项目 */
  opensource: [
    { name: "PX4", desc: "开源飞行控制软件，官方文档包括仿真、开发和发布说明。", url: "https://docs.px4.io/", repo: "https://github.com/PX4/PX4-Autopilot", kind: "飞控固件" },
    { name: "ArduPilot", desc: "面向多旋翼、固定翼等平台的开源自驾仪，支持软件在环仿真。", url: "https://ardupilot.org/", repo: "https://github.com/ArduPilot/ardupilot", kind: "飞控固件" },
    { name: "Betaflight", desc: "面向多旋翼的开源飞控。官方 Betaflight App 提供浏览器入口，按固件版本选用对应工具。", url: "https://betaflight.com/docs/wiki/app", repo: "https://github.com/betaflight/betaflight", kind: "飞控固件" },
    { name: "INAV", desc: "独立于 Betaflight 的导航飞控项目，配有自身的配置程序、文档和版本兼容说明。", url: "https://inavflight.github.io/", repo: "https://github.com/iNavFlight/inav", kind: "飞控固件" },
    { name: "Crazyflie（Bitcraze）", desc: "微型飞行机器人研究平台。可查阅固件结构、日志与仿真示例。", url: "https://www.bitcraze.io/documentation/repository/crazyflie-firmware/master/", repo: "https://github.com/bitcraze/crazyflie-firmware", kind: "飞控固件" },
    { name: "RflySim", desc: "飞行控制仿真工具链，设免费基础版；模型与配套软件要求见官方文档。", url: "https://rflysim.com/doc/zh/1.Start/overview.html", repo: null, kind: "仿真平台" },
    { name: "Gazebo + PX4 SITL", desc: "在电脑上模拟飞控与飞行环境。新项目可查阅现代 Gazebo 接口说明，旧版 Classic 使用不同接口。", url: "https://docs.px4.io/main/en/sim_gazebo_gz/", repo: null, kind: "仿真" },
    { name: "eCalc", desc: "面向电驱模型的在线估算工具，可用模型和功能依具体授权而异。", url: "https://www.ecalc.ch/", repo: null, kind: "在线计算工具" },
    { name: "flow5（XFLR5 的后续项目）", desc: "翼型和机翼的势流分析工具。开发者将第 7 代命名为 flow5，2026 年 1 月开源。旧版 XFLR5 停止代码更新。", url: "https://flow5.tech/", repo: "https://github.com/techwinder/flow5", kind: "气动分析" },
    { name: "OpenVSP", desc: "NASA 免费飞行器总体参数化设计工具", url: "https://openvsp.org/", repo: "https://github.com/OpenVSP/OpenVSP", kind: "工具" },
    { name: "QGroundControl", desc: "开源地面站", url: "https://qgroundcontrol.com/", repo: "https://github.com/mavlink/qgroundcontrol", kind: "工具" }
  ],

  /* 参考设计 */
  references: [
    "对照 FAA 风险管理手册和厂商试飞公告，区分设计目标、原型试飞和获批运行。",
    "在 VFS 的 World eVTOL Aircraft Directory 中按构型查找案例，再回到厂商机型资料核实性能口径。"
  ],

  /* 社区与资讯 */
  community: [
    { name: "ArduPilot Discourse", url: "https://discuss.ardupilot.org/", note: "ArduPilot 官方讨论区，可按平台和版本查找问题。" },
    { name: "PX4 Discuss", url: "https://discuss.px4.io/", note: "PX4 官方论坛" },
    { name: "DIY Drones", url: "https://diydrones.com/", note: "老牌 DIY 无人机社区" },
    { name: "eVTOL.news", url: "https://evtol.news/", note: "Vertical Flight Society 官方机型数据库，研究竞品用" },
    { name: "Vertical Flight Society", url: "https://vtol.org/", note: "垂直飞行学会出版 Vertiflite，并发布学生设计竞赛任务书。" }
  ],

  /* 竞赛 */
  competitions: [
    { name: "中国大学生飞行器设计创新大赛（CUADC）", note: "面向高校学生，组委会网站发布全国赛、赛区选拔和当届竞赛文件。", url: "https://www.cuadc.cn/" },
    { name: "中国国际大学生创新大赛", note: "教育部 2026 年通知公布了当届赛道、资格和报名方式。低空经济项目按项目类型选择相应赛道。", url: "https://www.moe.gov.cn/srcsite/A08/s5672/202607/t20260731_1445670.html" },
    { name: "VFS 第 44 届学生设计竞赛（2026–2027）", note: "任务是设计面向南美近海油气作业的垂直起降航空器。组委会于 2026 年 11 月 19 日发布修订版任务书。", url: "https://vtol.org/sdc" }
  ],

  /* ---------- 政策法规时间线 ---------- */
  policy: [
    { date: "2023-06", title: "《无人驾驶航空器飞行管理暂行条例》公布", tag: "国家法规", desc: "条例规定了分类管理、实名登记、操控员和飞行活动等要求，自 2024 年 1 月 1 日起施行。", link: "https://www.gov.cn/zhengce/content/202306/content_6888799.htm" },
    { date: "2023-12", title: "深圳发布支持低空经济高质量发展的措施", tag: "深圳地方", desc: "文件提出，对在深圳经营并取得相应型号合格证和生产许可证的企业给予奖励。当期 eVTOL 航空器奖励标准为 1500 万元，申请条件以主管部门当期文件为准。", link: "https://drc.sz.gov.cn/zcwj/zcfg/content/post_11119156.html" },
    { date: "2024-03", title: "低空经济写入政府工作报告", tag: "国家战略", desc: "2024 年政府工作报告将低空经济与生物制造、商业航天一起列入培育新增长引擎的任务。", link: "https://www.ndrc.gov.cn/fzggw/jgsj/zys/sjdt/202403/t20240320_1365089.html" },
    { date: "2025 年底", title: "深圳累计建成 1284 个低空起降点", tag: "深圳地方", desc: "深圳市政府公布的 2025 年计划执行情况显示，各类型低空起降点累计 1284 个，低空物流航线累计 310 条。该统计含多种用途的起降设施。", link: "https://www.sz.gov.cn/zfgb/2026/gb1409/content/post_12737870.html" },
    { date: "2026-05-01", title: "无人机实名登记和激活国家标准实施", tag: "国家标准", desc: "标准适用范围内的新生产航空器自实施之日满足要求，已售在用航空器按规定过渡至 2027 年 5 月 1 日执行。", link: "https://www.caac.gov.cn/XXGK/XXGK/ZCFBJD/202604/t20260421_230620.html" },
    { date: "2026-07-01", title: "修订后的《中华人民共和国民用航空法》施行", tag: "国家法律", desc: "第三十四条明确民用无人驾驶航空器适航许可的适用原则，生产机构应为其生产的民用无人驾驶航空器设置唯一产品识别码。", link: "https://www.caac.gov.cn/XXGK/XXGK/FLFG/202512/t20251227_229597.html" },
    { date: "2026-11", title: "民用航空产品和零部件合格审定规定修订", tag: "适航审定", desc: "交通运输部公布第 22 号令，修订适航证有效期及延续等规定。修改决定自 2027 年 1 月 1 日起施行。", link: "https://xxgk.mot.gov.cn/jigou/fgs/202611/t20261130_4228946.html" }
  ],

  /* 证照 */
  license: {
    title: "CAAC 民用无人机操控员执照",
    desc: "操控微型、轻型航空器通常无需操控员执照。轻型航空器进入管制空域还涉及培训和飞行批准。小型、中型、大型航空器按条例办理相应执照，常规农用作业等情形另有规定。",
    link: "https://uom.caac.gov.cn/",
    linkLabel: "UOM 平台（报名与实名登记）"
  }
};
