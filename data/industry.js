/* ============================================================
 * 扶摇计划 · 数据文件：观业 Industry（公司图鉴 / 失败案例馆 / 大佬名录）
 * img: { src, source, license } —— source 为原始来源 URL，license 为许可说明
 * x: { url, note } —— note 注明是个人账号还是公司官方账号
 * ============================================================ */

window.DATA_INDUSTRY = {

  /* ---------- 公司图鉴 ---------- */
  companies: [
    {
      id: "joby",
      name: "Joby Aviation",
      country: "美国",
      status: "上市公司（NYSE: JOBY）",
      route: "倾转旋翼",
      products: "Joby S4",
      specs: { seats: "1 飞行员 + 4 乘客", range: "约 160 km", speed: "约 320 km/h", price: "待定（空中出租车运营制）" },
      features: "倾转旋翼标杆：6 个可倾转旋翼，噪音目标仅为直升机百分之一；丰田重仓投资，已获 FAA 认证大部分阶段，迪拜 6 年独家空中出租车权；氢电验证机曾创 840km 续航纪录。",
      limits: "倾转过渡段控制复杂，适航审定周期长；至今未大规模商业运营，持续烧钱。",
      img: { src: "assets/img/companies/joby_s4.jpg", source: "https://commons.wikimedia.org/wiki/File:Joby_Aviation_S4_experimental_eVTOL_aircraft_at_Edwards_AFB.jpg", license: "公有领域（美国空军摄于 Edwards AFB，Wikimedia Commons）" },
      link: "https://www.jobyaviation.com/"
    },
    {
      id: "archer",
      name: "Archer Aviation",
      country: "美国",
      status: "上市公司（NYSE: ACHR）",
      route: "倾转旋翼（部分倾转）",
      products: "Midnight",
      specs: { seats: "1 飞行员 + 4 乘客", range: "约 160 km", speed: "约 240 km/h", price: "待定" },
      features: "12 旋翼（前 6 倾转、后 6 固定），冗余度高；与美联航、Stellantis 深度绑定；目标城市 10-50 英里短途高频摆渡，噪音目标为直升机百分之一。",
      limits: "同样处于取证烧钱期；12 电机系统维护复杂度存疑。",
      img: { src: "assets/img/companies/archer_midnight.jpg", source: "https://www.archer.com/", license: "Archer 官网媒体图，版权归 Archer Aviation，仅作学习展示" },
      link: "https://www.archer.com/"
    },
    {
      id: "beta",
      name: "Beta Technologies",
      country: "美国",
      status: "初创（已 IPO 辅导/融资超 10 亿美元）",
      route: "复合翼（Lift + Cruise）",
      products: "ALIA A250（eVTOL）/ ALIA CX300（eCTOL）",
      specs: { seats: "1 飞行员 + 5 乘客（或货运）", range: "约 400 km", speed: "约 270 km/h", price: "未公开" },
      features: "先做常规起降的 CX300 积累运营数据，再推垂直起降版——“电动赛斯纳”务实路线；自建充电网络，客户含 UPS、空军、新西兰航空。",
      limits: "复合翼巡航时垂起旋翼为死重；货运优先策略意味着载人运营更晚。",
      img: { src: "assets/img/companies/beta_alia.jpg", source: "https://commons.wikimedia.org/wiki/File:BETA_ALIA_at_Duke_Field.jpg", license: "公有领域（美国空军，Wikimedia Commons）" },
      link: "https://www.beta.team/"
    },
    {
      id: "vertical",
      name: "Vertical Aerospace",
      country: "英国",
      status: "上市公司（NYSE: EVTL）",
      route: "倾转旋翼",
      products: "VX4",
      specs: { seats: "1 飞行员 + 4 乘客", range: "约 160 km", speed: "约 240 km/h", price: "约 400-500 万美元/架（目录价）" },
      features: "欧洲倾转旋翼代表，罗罗电推进合作方；2024 年起完成多轮有人推力试飞。",
      limits: "资金链长期紧张，多次濒临断粮；英国航空产业链萎缩放大其供应链风险。",
      img: { src: "assets/img/companies/vertical_vx4.jpg", source: "https://commons.wikimedia.org/wiki/File:Vertical_Aerospace_VX4_(scale_model)_front_top_view_in_event_space_of_Daimaru_Umeda_October_23,_2024.jpg", license: "CC BY-SA 4.0（Wikimedia Commons，图为大阪展出的比例模型）" },
      link: "https://vertical-aerospace.com/"
    },
    {
      id: "jetson",
      name: "Jetson",
      country: "瑞典 / 美国",
      status: "初创",
      route: "多旋翼（八旋翼）",
      products: "Jetson One",
      specs: { seats: "1 人", range: "约 32 km（飞行约 20 分钟）", speed: "约 102 km/h", price: "约 9.2 万美元起（近年涨至 12.8 万美元）" },
      features: "唯一真正开卖的单人 eVTOL：按美国 Part 103 超轻机规则无需执照；铝合金+碳纤维机身，整机约 86kg；创始人亲自做竞速演示，交付排到数年之后。",
      limits: "航时仅 20 分钟级，本质是大玩具/工具；Part 103 路线在其他国家不通用；单人是性能上限也是市场天花板。",
      img: { src: "assets/img/companies/jetson_one.jpg", source: "https://www.jetson.com/", license: "Jetson 官网媒体图，版权归 Jetson AB，仅作学习展示" },
      link: "https://jetson.com/"
    },
    {
      id: "ehang",
      name: "亿航智能 EHang",
      country: "中国（广州）",
      status: "上市公司（NASDAQ: EH）",
      route: "多旋翼（16 旋翼）",
      products: "EH216-S",
      specs: { seats: "2 乘客（无人驾驶）", range: "约 30-35 km", speed: "约 130 km/h", price: "约 239 万元人民币/架" },
      features: "全球首个集齐 TC/PC/AC 三证的载人 eVTOL（2023-2024，中国民航局）；无人驾驶+指挥调度中心模式，主打低空文旅观光。",
      limits: "航程仅 30km 级，城市内摆渡勉强、城际无望；无人驾驶的公众接受度与保险体系仍需时间。",
      img: { src: "assets/img/companies/ehang_216.jpg", source: "https://commons.wikimedia.org/wiki/File:Ehang_216.jpg", license: "CC BY-SA 4.0（Wikimedia Commons）" },
      link: "https://www.ehang.com/"
    },
    {
      id: "xpeng",
      name: "小鹏汇天",
      country: "中国（广州）",
      status: "初创（小鹏汽车生态，已获大额融资）",
      route: "多旋翼",
      products: "旅航者 X2 / 陆地航母（模块化飞行汽车）",
      specs: { seats: "X2：2 人；陆地航母飞行器：2 人", range: "X2 约 35 分钟航时", speed: "X2 约 130 km/h", price: "陆地航母预售价约 200 万元以内" },
      features: "“陆地航母”把车+飞行器打包：车是飞行器的母舰、充电桩与运输工具，预订量数千；创始人赵德力从航模玩家出身，是最“个人飞行器”气质的中国公司。",
      limits: "飞行体仍是多旋翼，航时/航程受电池约束；C 照驾驶的“车+机”法规组合无前例，运营场景待验证。",
      img: { src: "assets/img/companies/xpeng_x2.jpg", source: "https://commons.wikimedia.org/wiki/File:XPeng_X2_at_Auto_Guangzhou_2023_20231126-A.jpg", license: "CC BY-SA 4.0（Wikimedia Commons，2023 广州车展实拍）" },
      link: "https://www.aeroht.com/"
    },
    {
      id: "autoflight",
      name: "峰飞航空 AutoFlight",
      country: "中国（上海/昆山）",
      status: "初创",
      route: "复合翼（Lift + Cruise）",
      products: "盛世龙 Prosperity（载人）/ 大白鲨、凯瑞鸥 CarryAll（货运）",
      specs: { seats: "盛世龙：1 飞行员 + 4 乘客", range: "约 250 km", speed: "约 200 km/h", price: "未公开" },
      features: "曾创 250.3km 单次充电飞行世界纪录；货运版凯瑞鸥已获型号合格证并实现跨城/跨海载货飞行，货运先行积累数据。",
      limits: "载人版取证仍在途；复合翼方案悬停死重带来的商载折扣明显。",
      img: { src: "assets/img/companies/autoflight_carryall.jpg", source: "https://commons.wikimedia.org/wiki/File:AutoFlight._eVTOL._%D0%93%D1%80%D1%83%D0%B7%D0%BE%D0%B2%D0%BE%D0%B9_(CARRYALL).jpg", license: "CC BY 4.0（Wikimedia Commons，图为货运版 CarryAll）" },
      link: "https://www.autoflight.com/"
    },
    {
      id: "volant",
      name: "沃兰特航空",
      country: "中国（上海）",
      status: "初创",
      route: "复合翼（Lift + Cruise）",
      products: "VE25",
      specs: { seats: "1 飞行员 + 5 乘客", range: "约 200-400 km（不同版本）", speed: "约 235 km/h", price: "未公开" },
      features: "客运级复合翼代表，VE25 定位城市群空中出行，已获南航通航等数百架意向订单，团队多来自商飞/航空体制内。",
      limits: "起步晚于头部，取证进度与资金厚度均待观察。",
      img: { src: "assets/img/companies/volant_ve25.jpg", source: "https://www.aamshanghai.com/zigong-changqi-ziben-wolante-qifei2026.html", license: "VE25-100 原型机下线仪式照片（自贡创发集团/沃兰特，经 AAM Shanghai 转载），仅作学习展示" },
      link: "https://www.volantaerotech.com/"
    },
    {
      id: "tcab",
      name: "时的科技 TCab Tech",
      country: "中国（上海）",
      status: "初创",
      route: "倾转旋翼",
      products: "E20",
      specs: { seats: "1 飞行员 + 4 乘客", range: "约 200 km", speed: "约 260 km/h", price: "未公开" },
      features: "中国倾转旋翼路线的代表，E20 对标 Joby/Archer 级别性能；已进入民航局型号合格审定程序。",
      limits: "倾转路线的过渡段控制与适航审定难度在中国供应链体系下同样存在。",
      img: { src: "assets/img/companies/tcab_e20.jpg", source: "https://commons.wikimedia.org/wiki/File:TCab_Tech_1.jpg", license: "CC BY-SA 4.0（Wikimedia Commons）" },
      link: "https://www.tcabtech.com/"
    },
    {
      id: "aerofugia",
      name: "沃飞长空 Aerofugia",
      country: "中国（成都）",
      status: "初创（吉利科技集团旗下）",
      route: "复合翼",
      products: "AE200",
      specs: { seats: "1 飞行员 + 5 乘客", range: "约 200 km", speed: "约 230 km/h", price: "未公开" },
      features: "背靠吉利集团（收购美国 Terrafugia 的资产与经验），AE200 为全国首个获民航局适航审定受理的有人驾驶载人 eVTOL，已获华龙航空 100 架订单。",
      limits: "复合翼构型的商载-航程权衡；集团资源是优势也是路径依赖。",
      img: { src: "assets/img/companies/aerofugia_ae200.jpg", source: "https://www.aerofugia.com/businesscenter/uam", license: "沃飞长空官网媒体图（AE200 场景渲染图），版权归沃飞长空，仅作学习展示" },
      link: "https://www.aerofugia.com/"
    }
  ],

  /* ---------- 失败案例馆 ---------- */
  failures: [
    {
      name: "Lilium",
      country: "德国",
      years: "2015 - 2024",
      route: "涵道风扇（36 个电动涵道喷气）",
      funding: "融资超 10 亿美元，SPAC 上市",
      story: "2024 年 10 月申请破产：涵道风扇在小尺度效率增益明显，但 Lilium 把它放大到 7 座载人机——涵道结构增重与悬停功率需求吃掉了所有商载与航程余量，纸面航程持续缩水，资金链先于技术断裂。",
      lessons: ["涵道效率增益随尺度增大而衰减，小机型的账不能算到大飞机上", "融资额不能替代物理学：悬停功率是硬约束", "先造能飞的简化验证机，而不是先画完美整机"],
      img: { src: "assets/img/companies/lilium_jet.jpg", source: "https://commons.wikimedia.org/wiki/File:Lilium_Jet.jpg", license: "CC0（Wikimedia Commons）" }
    },
    {
      name: "Volocopter",
      country: "德国",
      years: "2011 - 2025",
      route: "多旋翼（18 旋翼 VoloCity）",
      funding: "融资超 6 亿美元（吉利、戴姆勒等）",
      story: "多旋翼路线的欧洲旗手，2024 年 12 月申请破产重整：德国政府拒绝贷款担保成为最后一根稻草；2025 年被中国万丰集团收购资产。技术路线本身没错——错在载人取证的烧钱速度远超融资速度。",
      lessons: ["多旋翼航程短决定了它只能是“空中摆渡”，商业模型撑不起载人取证成本", "适航审定时间表不可控，现金流必须按最坏情况准备", "创始于 2011 年的先发优势，在 13 年里被耗尽"],
      img: { src: "assets/img/companies/volocopter_2x.jpg", source: "https://commons.wikimedia.org/wiki/File:Volocopter_2X_at_IAA_2017_2.jpg", license: "CC BY-SA 4.0（Wikimedia Commons）" }
    },
    {
      name: "Kitty Hawk",
      country: "美国",
      years: "2010 - 2022",
      route: "多条路线并行（Flyer 多旋翼 / Cora 复合翼 / Heaviside 倾转）",
      funding: "Larry Page 个人注资超 1 亿美元",
      story: "Google 联合创始人 Larry Page 出资、Sebastian Thrun 领衔的明星公司，2022 年 9 月宣布关停。单座 Flyer 因监管与商用前景有限于 2020 年停产；Cora 项目 2019 年并入与波音的合资公司 Wisk 后，Kitty Hawk 本体失去存在意义。",
      lessons: [" billionaire 个人资助的项目没有“必须盈利”的外部约束，也缺乏活下去的进化压力", "多机型并行摊薄了工程火力", "单人娱乐飞行器的市场天花板比想象中低"],
      img: { src: "assets/img/companies/kittyhawk_cora.jpg", source: "https://commons.wikimedia.org/wiki/File:Wisk_Generation_5_Cora_(10-20-2022).jpg", license: "CC BY-SA 4.0（Wikimedia Commons，图为 Cora 后继机型 Wisk Gen 5）" }
    },
    {
      name: "Martin Jetpack",
      country: "新西兰",
      years: "1981 - 2019",
      route: "涵道风扇 + 活塞发动机（喷气背包）",
      funding: "多次融资并借壳上市（后退市）",
      story: "创始人 Glenn Martin 从车库起步，曾被誉为“最接近量产的喷气背包”，2015 年在澳洲借壳上市时风光无限。但活塞发动机驱动的双涵道风扇：续航半小时、操控难度高、安全冗余不足，始终找不到真实买家，2019 年公司清算退市。",
      lessons: ["“能飞”和“能卖”之间隔着安全、法规、保险三座大山", "单点故障即坠毁的构型，不可能通过载人市场的安全审查", "38 年死磕一个构型，技术代际（电动化）从旁边超了车"],
      img: { src: "assets/img/companies/martin_jetpack.jpg", source: "https://commons.wikimedia.org/wiki/File:Martin_Jetpack_-_AirVenture_2008_02.jpg", license: "CC BY 2.0（Wikimedia Commons，2008 年 AirVenture 实拍）" }
    },
    {
      name: "Zunum Aero",
      country: "美国",
      years: "2013 - 2019",
      route: "混动电动支线飞机（12 座）",
      funding: "获波音、捷蓝风投支持，融资数千万美元",
      story: "不是 eVTOL，而是电动化支线航空的先驱：计划用混动电推进把 12 座支线飞行成本砍半，波音与捷蓝都投了钱。2018 年资金链断裂、公司停摆，与波音还爆发了技术窃取诉讼。",
      lessons: ["混动系统的复杂度可能吃掉电推进的所有收益", "绑定产业资本是双刃剑：战略转向时初创公司最先被牺牲", "“先货运/先支线”的曲线救国，同样需要穿越资本寒冬"],
      img: { src: "assets/img/companies/zunum_za10.jpg", source: "https://www.ainonline.com/aviation-news/air-transport/2017-10-05/zunum-details-plans-first-hybrid-electric-regional-aircraft", license: "Zunum ZA10 概念渲染图（图：Zunum Aero，经 AINonline 报道），仅作学习展示" }
    },
    {
      name: "AeroMobil",
      country: "斯洛伐克",
      years: "2010 - 2023",
      route: "飞行汽车（可变形固定翼，汽油发动机）",
      funding: "融资数千万欧元",
      story: "“飞行汽车”美学的巅峰之作：机翼折叠上路、展开起飞，拿过红点设计奖。但能在路上开的车和能安全飞的飞机，对重量与结构的要求根本矛盾——妥协的产物是 both worse。多次延期后公司 2023 年前后停止运营。",
      lessons: ["“既是车又是飞机”是伪需求叠加两套最差约束", "设计奖不等于产品力", "飞行汽车的可行形态更可能是小鹏汇天式“车+机分离”，而不是一体化变形"],
      img: { src: "assets/img/companies/aeromobil.jpg", source: "https://commons.wikimedia.org/wiki/File:AEROMOBIL,_SRO_(27448580834).jpg", license: "CC0（Wikimedia Commons）" }
    }
  ],

  /* ---------- 大佬名录 ---------- */
  people: [
    {
      name: "JoeBen Bevirt",
      org: "Joby Aviation 创始人 / CEO",
      bio: "连续创业者，斯坦福机械工程硕士，持有 160+ 项美国专利。2009 年创立 Joby，eVTOL 领域第一位亿万富翁。极度低调的工程师型 CEO。",
      img: { src: "assets/img/people/joeben_bevirt.jpg", source: "https://commons.wikimedia.org/wiki/File:CES_2026_-_JoeBen_Bevirt_02.jpg", license: "CC BY-SA 4.0（Wikimedia Commons）" },
      x: { url: "https://x.com/jobyaviation", note: "未找到可核实的个人 X 账号，此为 Joby 公司官方账号" }
    },
    {
      name: "Adam Goldstein",
      org: "Archer Aviation 联合创始人 / CEO",
      bio: "与 Brett Adcock 共同创办人才平台 Vettery（1 亿美元售出）后，2018 年跨界创办 Archer。前对冲基金背景，擅长资本运作与叙事。",
      img: { src: "assets/img/people/adam_goldstein.jpg", source: "https://www.wallpaper.com/transportation/archer-aviation-interview-midnight-evtol-aircraft", license: "Wallpaper* 专访配图（图注：Archer CEO Adam Goldstein 与 Midnight），仅作学习展示" },
      x: { url: "https://x.com/ArcherAviation", note: "未找到可核实的个人 X 账号，此为 Archer 公司官方账号" }
    },
    {
      name: "Brett Adcock",
      org: "Archer 联合创始人（已退出）/ Figure AI 创始人",
      bio: "连续创业者：Vettery → Archer（纽交所上市）→ 人形机器人公司 Figure。2022 年退出 Archer 管理层，如今是 X 上最活跃的硬科技创业者之一。",
      img: { src: "assets/img/people/brett_adcock.jpg", source: "https://commons.wikimedia.org/wiki/File:Brett_Adcock_01.jpg", license: "CC BY-SA 4.0（Wikimedia Commons）" },
      x: { url: "https://x.com/adcock_brett", note: "个人 X 账号（已核实）" }
    },
    {
      name: "胡华智",
      org: "亿航智能创始人 / 董事长 / CEO",
      bio: "航模爱好者出身，早年做应急指挥调度系统，2014 年创立亿航，把“无人驾驶载人航空器”从 PPT 做到全球首个三证齐全。",
      img: { src: "assets/img/people/hu_huazhi.jpg", source: "http://www.caacnews.com.cn/special/7848/8049/20dln10/202501/t20250115_1384331.html", license: "中国民航网《对话胡华智》专访配图（右侧人物为胡华智，已裁切），仅作学习展示" },
      x: { url: "https://x.com/ehang", note: "未找到可核实的个人 X 账号，此为亿航公司官方账号" }
    },
    {
      name: "赵德力",
      org: "小鹏汇天创始人",
      bio: "湖南农村出身，高中辍学，当过保安、房产中介、餐馆老板，痴迷航模后卖房创业做飞行摩托。2020 年与何小鹏联手成立小鹏汇天——“个人飞行器”精神最纯粹的中国样本。",
      img: { src: "assets/img/people/zhao_deli.jpg", source: "http://www.caacnews.com.cn/special/7848/8049/20dln10/202501/t20250113_1384224.html", license: "中国民航网《对话赵德力》专访配图，仅作学习展示" },
      x: { url: "https://x.com/XPENG_AEROHT", note: "未找到可核实的个人 X 账号，此为小鹏汇天公司官方账号" }
    },
    {
      name: "Sebastian Thrun",
      org: "Kitty Hawk 创始人 / Udacity / Google X",
      bio: "斯坦福教授，谷歌无人车之父，Udacity 创始人。受 Larry Page 之托执掌 Kitty Hawk，是 AI、机器人与飞行三个领域的交叉点人物。",
      img: { src: "assets/img/people/sebastian_thrun.jpg", source: "https://commons.wikimedia.org/wiki/File:Sebastian_Thrun_at_IAA_2019_IMG_0893.jpg", license: "CC BY-SA 4.0（Wikimedia Commons）" },
      x: { url: "https://x.com/SebastianThrun", note: "个人 X 账号（已核实）" }
    },
    {
      name: "Tomasz Patan",
      org: "Jetson 联合创始人 / CTO",
      bio: "波兰工程师，Jetson One 的总设计师，常年亲自驾驶原型机做极限测试（包括载人 eVTOL 竞速）。另有隐身创业项目 Volonaut Airbike。",
      img: { src: "assets/img/people/tomasz_patan.jpg", source: "https://www.aviationtoday.com/2022/09/13/jetson-cto-talks-new-testing-facility-rd-evtol-production/", license: "Aviation Week (Aviation Today) 报道配图（Photo: Jetson），仅作学习展示" },
      x: { url: "https://x.com/TomaszPatan", note: "个人 X 账号（已核实）" }
    },
    {
      name: "Kyle Clark",
      org: "Beta Technologies 创始人 / CEO",
      bio: "航空航天工程师、飞行员，前职业冰球运动员。以“先造能赚钱的电动飞机”的务实哲学著称，坚持不 SPAC、自建充电网络。",
      img: { src: "assets/img/people/kyle_clark.jpg", source: "https://www.salt.org/speakers/kyle-clark", license: "SALT 论坛演讲者官方头像，仅作学习展示" },
      x: { url: "https://www.beta.team/", note: "未找到可核实的个人 X 账号，此为 Beta 公司官网" }
    },
    {
      name: "郭亮",
      org: "沃飞长空 CEO / 首席科学家",
      bio: "电子科大研究员、博士，曾率团队做出参与神舟飞船返回舱搜救的工业无人机，现执掌吉利旗下沃飞长空，主攻 AE200 载人 eVTOL 取证。",
      img: { src: "assets/img/people/guo_liang.jpg", source: "http://www.caacnews.com.cn/special/7848/8049/20dln10/202506/t20250605_1387881.html", license: "中国民航网《对话郭亮》专访配图，仅作学习展示" },
      x: { url: "https://www.aerofugia.com/", note: "未找到 X 账号，此为沃飞长空官网" }
    }
  ]
};
