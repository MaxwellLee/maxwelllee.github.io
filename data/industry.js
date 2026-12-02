/* ============================================================
 * 扶摇计划 · 数据文件：观业 Industry（公司图鉴 / 失败案例馆 / 大佬名录）
 * img: { src, source, license } —— source 为原始来源 URL，license 为许可说明
 * x: { url, note } —— 人物资料的链接和发布方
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
      specs: { seats: "1 名驾驶员 + 4 名乘客", range: "设计目标约 160 km", speed: "最高约 322 km/h", price: "运营服务定价" },
      features: "Joby 在 2026 年 11 月披露，美国联邦航空局（FAA）第五阶段型号审定已完成多项可计入审定的试验，并已在得克萨斯州和佛罗里达州开展电动空中出租车试飞。",
      limits: "商业运行还涉及运营批准、起降场及充电设施。",
      img: { src: "assets/img/companies/joby_s4.jpg", source: "https://commons.wikimedia.org/wiki/File:Joby_Aviation_S4_experimental_eVTOL_aircraft_at_Edwards_AFB.jpg", license: "公有领域（美国空军摄于 Edwards AFB，Wikimedia Commons）" },
      link: "https://www.jobyaviation.com/technology",
      news: "https://ir.jobyaviation.com/news-events/press-releases/detail/197/joby-reports-third-quarter-2026-financial-results"
    },
    {
      id: "archer",
      name: "Archer Aviation",
      country: "美国",
      status: "上市公司（NYSE: ACHR）",
      route: "倾转旋翼（部分倾转）",
      products: "Midnight",
      specs: { seats: "1 名驾驶员 + 4 名乘客", range: "设计上限约 161 km", speed: "最高约 241 km/h", price: "依运营方案" },
      features: "Archer 于 2026 年 11 月 30 日宣布 Midnight 已完成在洛杉矶的首次有人驾驶飞行。当地试飞计划以霍桑机场为基地。",
      limits: "洛杉矶目前披露的是试飞进展，面向公众售票还需要相应的型号和运营批准。",
      img: { src: "assets/img/companies/archer_midnight.jpg", source: "https://www.archer.com/", license: "Archer 官网媒体图，版权归 Archer Aviation，仅作学习展示" },
      link: "https://archer.com/midnight",
      news: "https://www.investors.archer.com/news/news-details/2026/Archers-Midnight-Electric-Air-Taxi-Begins-Flying-in-Los-Angeles/default.aspx"
    },
    {
      id: "beta",
      name: "Beta Technologies",
      country: "美国",
      status: "上市公司（NYSE: BETA）",
      route: "复合翼（Lift + Cruise）",
      products: "ALIA A250（eVTOL）/ ALIA CX300（eCTOL）",
      specs: { seats: "A250：1 名驾驶员 + 5 名乘客", range: "A250：官网未列实飞值", speed: "A250 最高约 283 km/h", price: "依配置询价" },
      features: "BETA 在 2026 年 11 月披露，A250 获 FAA 市场调查类特殊适航证，可搭载潜在客户进行演示。CX300 是同系列的常规起降机型。",
      limits: "两种构型的能耗不同。官网的 336 海里实飞纪录属于常规起降版 CX300。",
      img: { src: "assets/img/companies/beta_alia.jpg", source: "https://commons.wikimedia.org/wiki/File:BETA_ALIA_at_Duke_Field.jpg", license: "公有领域（美国空军，Wikimedia Commons）" },
      link: "https://beta.team/aircraft",
      news: "https://investors.beta.team/financials/annual-reports/content/0001628280-26-069120/q32026earningsrelease.htm"
    },
    {
      id: "vertical",
      name: "Vertical Aerospace",
      country: "英国",
      status: "上市公司（NYSE: EVTL）",
      route: "倾转旋翼",
      products: "Valo（开发机型）/ VX4（原型机）",
      specs: { seats: "Valo：最多 6 名乘客", range: "设计上限约 161 km", speed: "设计上限约 241 km/h", price: "依配置询价" },
      features: "Valo 延续 VX4 原型机的试飞成果。2026 年 9 月，公司为审定及早期生产用机启用新的总装中心，11 月公布取得 AS9100 航空航天质量管理体系认证。",
      limits: "AS9100 针对企业质量管理体系，飞机型号还需单独审定。",
      img: { src: "assets/img/companies/vertical_vx4.jpg", source: "https://commons.wikimedia.org/wiki/File:Vertical_Aerospace_VX4_(scale_model)_front_top_view_in_event_space_of_Daimaru_Umeda_October_23,_2024.jpg", license: "CC BY-SA 4.0（Wikimedia Commons，图为大阪展出的比例模型）" },
      link: "https://vertical-aerospace.com/wp-content/uploads/2025/12/Vertical-Aerospace-unveils-Valo-the-eVTOL-aircraft-set-to-redefine-urban-air-mobility-and-usher-in-a-new-era-of-flight-1.pdf",
      news: "https://investor.vertical-aerospace.com/news/"
    },
    {
      id: "jetson",
      name: "Jetson",
      country: "瑞典 / 美国",
      status: "初创",
      route: "多旋翼（八旋翼）",
      products: "Jetson ONE",
      specs: { seats: "1 人", range: "厂方给出航时约 20 分钟", speed: "软件限速 102 km/h", price: "14.8 万美元，另计税费" },
      features: "这款单座八旋翼飞行器采用铝制框架，含电池质量为 115 kg。厂商订购页已列出完成交付的批次，2026、2027 年生产名额已订完。",
      limits: "约 20 分钟是厂方标注的航时，实际可用时间受载荷和环境影响。",
      img: { src: "assets/img/companies/jetson_one.jpg", source: "https://www.jetson.com/", license: "Jetson 官网媒体图，版权归 Jetson AB，仅作学习展示" },
      link: "https://jetson.com/jetson-one",
      news: "https://jetson.com/order"
    },
    {
      id: "ehang",
      name: "亿航智能 EHang",
      country: "中国（广州）",
      status: "上市公司（NASDAQ: EH）",
      route: "多旋翼（16 旋翼）",
      products: "EH216-S",
      specs: { seats: "2 名乘客", range: "30 km", speed: "设计最高 130 km/h", price: "中国指导价 239 万元（2024 年公布）" },
      features: "2026 年 11 月 11 日，EH216-S 在斯里兰卡科伦坡完成载人验证飞行。在中国，该型机已取得型号合格证、生产许可证和标准适航证，运营方也已获得运营合格证。",
      limits: "科伦坡项目处于飞行验证阶段。后续服务范围取决于当地运行批准。",
      img: { src: "assets/img/companies/ehang_216.jpg", source: "https://commons.wikimedia.org/wiki/File:Ehang_216.jpg", license: "CarlosVdeHabsburgo · CC BY-SA 4.0（图为 EHang 216）" },
      link: "https://www.ehang.com/ehang216s/",
      news: "https://ir.ehang.com/news-releases/news-release-details/ehang-marks-sri-lankas-first-human-carrying-evtol-flights"
    },
    {
      id: "xpeng",
      name: "小鹏汇天 ARIDGE",
      country: "中国（广州）",
      status: "初创（小鹏汽车生态，已获大额融资）",
      route: "多旋翼 / 倾转旋翼",
      products: "陆地航母（分体式）/ A868（倾转混动）/ X2（早期机型）",
      specs: { seats: "A868：6 座设计", range: "A868 设计目标约 500 km", speed: "A868 设计目标约 360 km/h", price: "依产品及配置询价" },
      features: "2026 年 9 月，汇天与阿联酋拉斯海玛签署合作协议，共建监管沙盒，在当地监管下验证飞行汽车的运行方式。",
      limits: "A868 的航程和速度为厂家设计目标，实际性能有待后续试飞与审定。",
      img: { src: "assets/img/companies/xpeng_x2.jpg", source: "https://commons.wikimedia.org/wiki/File:XPeng_X2_at_Auto_Guangzhou_2023_20231126-A.jpg", license: "Tim Wu · CC BY-SA 4.0（广州车展，图为 X2）" },
      link: "https://intl.aridge.com/news?id=249",
      news: "https://intl.aridge.com/news?id=289"
    },
    {
      id: "autoflight",
      name: "峰飞航空 AutoFlight",
      country: "中国（上海/昆山）",
      status: "初创",
      route: "复合翼（Lift + Cruise）",
      products: "盛世龙 Prosperity（载人）/ 凯瑞鸥 CarryAll（货运）/ 天际龙 V5000",
      specs: { seats: "盛世龙：1 名驾驶员 + 4 名乘客", range: "盛世龙设计值 250 km 以上", speed: "盛世龙巡航 200 km/h 以上", price: "依配置询价" },
      features: "峰飞分别开发载人及货运构型。2026 年 11 月，公司公布两种吨级、五架 eVTOL 完成混合编队飞行。",
      limits: "货运型号与载人型号分别取证，应用范围由各型号的批准文件确定。",
      img: { src: "assets/img/companies/autoflight_carryall.jpg", source: "https://commons.wikimedia.org/wiki/File:AutoFlight._eVTOL._%D0%93%D1%80%D1%83%D0%B7%D0%BE%D0%B2%D0%BE%D0%B9_(CARRYALL).jpg", license: "Adil Ospantayev · CC BY 4.0（图为货运版 CarryAll）" },
      link: "https://autoflight.com/assets/uploads/files/autoflight-prosperity-i-specs-062023.pdf",
      news: "https://www.autoflight.com/zh/news/"
    },
    {
      id: "volant",
      name: "沃兰特航空",
      country: "中国（上海）",
      status: "初创",
      route: "复合翼（Lift + Cruise）",
      products: "VE25-100 天行",
      specs: { seats: "6 座", range: "设计值 200–400 km", speed: "巡航 235 km/h", price: "依配置询价" },
      features: "2026 年 5 月，AC101 完成有人驾驶全转换飞行。10 月召开型号第四次适航集中审查会，11 月适航验证机 AC102 完成有人驾驶首飞。",
      limits: "各项性能为厂商公布的设计值，载荷与任务条件会影响可用航程。",
      img: { src: "assets/img/companies/volant_ve25.jpg", source: "https://www.aamshanghai.com/zigong-changqi-ziben-wolante-qifei2026.html", license: "VE25-100 原型机下线仪式照片（自贡创发集团/沃兰特，经 AAM Shanghai 转载），仅作学习展示" },
      link: "https://www.volantaerotech.com/product.html"
    },
    {
      id: "tcab",
      name: "时的科技 TCab Tech",
      country: "中国（上海）",
      status: "初创",
      route: "倾转旋翼",
      products: "E20",
      specs: { seats: "1 名驾驶员 + 4 名乘客", range: "设计最大 200 km", speed: "设计最高 320 km/h", price: "依配置询价" },
      features: "E20 已完成倾转过渡试飞。2026 年 4 月，时的科技与民机试飞中心签署合作协议，10 月在马来西亚展示该机型。",
      limits: "倾转过渡涉及不同飞行状态之间的控制切换，是试飞验证的重要环节。",
      img: { src: "assets/img/companies/tcab_e20.jpg", source: "https://commons.wikimedia.org/wiki/File:TCab_Tech_1.jpg", license: "CC BY-SA 4.0（Wikimedia Commons）" },
      link: "https://www.tcabtech.com/tcab-tech-introduction/",
      news: "https://www.tcabtech.com/"
    },
    {
      id: "aerofugia",
      name: "沃飞长空 Aerofugia",
      country: "中国（成都）",
      status: "初创（吉利科技集团旗下）",
      route: "倾转旋翼",
      products: "AE200-100",
      specs: { seats: "3–6 座布局", range: "最大 200 km", speed: "巡航 230 km/h", price: "依配置询价" },
      features: "AE200-100 技术验证机完成倾转过渡试验后，公司于 2025 年 12 月完成首架量产构型飞机第一阶段验证试飞，并在 2026 年推进试飞与维修人才培养。",
      limits: "航程与巡航速度为厂商公布的实验工况参数，最终指标依适航审定结果确定。",
      img: { src: "assets/img/companies/aerofugia_ae200.jpg", source: "https://www.aerofugia.com/businesscenter/uam", license: "沃飞长空官网媒体图（AE200 场景渲染图），版权归沃飞长空，仅作学习展示" },
      link: "https://www.aerofugia.com/news/307",
      news: "https://www.aerofugia.com/newslist?page=1"
    }
  ],

  /* ---------- 失败案例馆 ---------- */
  failures: [
    {
      name: "Lilium",
      country: "德国",
      years: "2024 年进入破产程序，2025 年出售专利",
      route: "涵道风扇（36 个电动涵道喷气）",
      funding: "融资超 10 亿美元，SPAC 上市",
      story: "Lilium 的德国子公司于 2024 年 10 月申请破产。2025 年，Archer 以 1800 万欧元收购其约 300 项专利资产，涉及电推进、飞控和涵道风扇等领域。",
      source: "https://investors.archer.com/news/news-details/2025/Archer-To-Acquire-Los-Angeles-Airport-As-Strategic-Air-Taxi-Network-Hub-and-AI-Testbed/default.aspx",
      lessons: ["涵道效率增益随尺度增大而衰减，小机型的账不能算到大飞机上", "融资额不能替代物理学：悬停功率是硬约束", "先造能飞的简化验证机，而不是先画完美整机"],
      img: { src: "assets/img/companies/lilium_jet.jpg", source: "https://commons.wikimedia.org/wiki/File:Lilium_Jet.jpg", license: "Mathious Ier · CC0 1.0（Wikimedia Commons）" }
    },
    {
      name: "Volocopter",
      country: "德国",
      years: "2024 年进入重整，2025 年并入钻石飞机",
      route: "多旋翼（18 旋翼 VoloCity）",
      funding: "融资超 6 亿美元（吉利、戴姆勒等）",
      story: "2024 年 12 月，公司申请破产重整。2025 年 3 月，公司并入万丰旗下的奥地利钻石飞机集团，继续推进 VoloCity 的研制。2026 年 4 月又推出面向飞行学校等用户的超轻型多旋翼 VoloXPro。",
      source: "https://www.volocopter.com/en/newsroom/volocopter-launches-new-product-voloxpro",
      lessons: ["多旋翼航程短决定了它只能是“空中摆渡”，商业模型撑不起载人取证成本", "适航审定时间表不可控，现金流必须按最坏情况准备", "创始于 2011 年的先发优势，在 13 年里被耗尽"],
      img: { src: "assets/img/companies/volocopter_2x.jpg", source: "https://commons.wikimedia.org/wiki/File:Volocopter_2X_at_IAA_2017_2.jpg", license: "Spielvogel · CC BY-SA 4.0（Wikimedia Commons）" }
    },
    {
      name: "Kitty Hawk",
      country: "美国",
      years: "2010 - 2022",
      route: "多条路线并行（Flyer 多旋翼 / Cora 复合翼 / Heaviside 倾转）",
      funding: "Larry Page 个人注资超 1 亿美元",
      story: "Google 联合创始人 Larry Page 出资、Sebastian Thrun 领衔的明星公司，2022 年 9 月宣布关停。单座 Flyer 因监管与商用前景有限于 2020 年停产；Cora 项目 2019 年并入与波音的合资公司 Wisk 后，Kitty Hawk 本体失去存在意义。",
      lessons: ["个人资助的项目没有“必须盈利”的外部约束，也缺乏活下去的进化压力", "多机型并行摊薄了工程火力", "单人娱乐飞行器的市场天花板比想象中低"],
      img: { src: "assets/img/companies/kittyhawk_cora.jpg", source: "https://commons.wikimedia.org/wiki/File:Wisk_Generation_5_Cora_(10-20-2022).jpg", license: "ZLEA · CC BY-SA 4.0（图为 Wisk 第五代 Cora）" }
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
      img: { src: "assets/img/companies/aeromobil.jpg", source: "https://commons.wikimedia.org/wiki/File:AEROMOBIL,_SRO_(27448580834).jpg", license: "摄影 Halime Sarrag · CC0 1.0（Wikimedia Commons）" }
    }
  ],

  /* ---------- 大佬名录 ---------- */
  people: [
    {
      name: "JoeBen Bevirt",
      org: "Joby Aviation 创始人 / CEO",
      bio: "2009 年创立 Joby，带领团队开发展示用原型机和电动空中出租车。此前参与创立实验室自动化设备公司 Velocity11。",
      img: { src: "assets/img/people/joeben_bevirt.jpg", source: "https://commons.wikimedia.org/wiki/File:CES_2026_-_JoeBen_Bevirt_02.jpg", license: "Xuthoria · CC BY-SA 4.0（Wikimedia Commons）" },
      x: { url: "https://ir.jobyaviation.com/about-us/management-team", note: "Joby 管理团队" }
    },
    {
      name: "Adam Goldstein",
      org: "Archer Aviation 联合创始人 / CEO",
      bio: "2018 年与 Brett Adcock 共同创办 Archer。2022 年，公司从双 CEO 架构转为由 Goldstein 单独担任 CEO。",
      img: { src: "assets/img/people/adam_goldstein.jpg", source: "https://www.wallpaper.com/transportation/archer-aviation-interview-midnight-evtol-aircraft", license: "Wallpaper* 专访配图（图注：Archer CEO Adam Goldstein 与 Midnight），仅作学习展示" },
      x: { url: "https://investors.archer.com/news/news-details/2022/Archer-Aviation-Announces-Leadership-Transition-Appoints-Adam-Goldstein-Sole-CEO/default.aspx", note: "Archer 任命公告" }
    },
    {
      name: "Brett Adcock",
      org: "Archer 联合创始人 / Figure 创始人",
      bio: "先后创办人才服务公司 Vettery、参与创办 Archer，并于 2022 年创办人形机器人公司 Figure。",
      img: { src: "assets/img/people/brett_adcock.jpg", source: "https://commons.wikimedia.org/wiki/File:Brett_Adcock_01.jpg", license: "Brett Adcock · CC BY-SA 4.0（Wikimedia Commons）" },
      x: { url: "https://www.brettadcock.com/bio", note: "本人履历" }
    },
    {
      name: "胡华智",
      org: "亿航智能创始人 / 董事长 / CEO",
      bio: "曾负责应急指挥系统的研发，创办亿航后带领团队开发无人驾驶航空器。",
      img: { src: "assets/img/people/hu_huazhi.jpg", source: "http://www.caacnews.com.cn/special/7848/8049/20dln10/202501/t20250115_1384331.html", license: "中国民航网《对话胡华智》专访配图（右侧人物为胡华智，已裁切），仅作学习展示" },
      x: { url: "https://ir.ehang.com/management/huazhi-hu", note: "亿航管理层资料" }
    },
    {
      name: "赵德力",
      org: "汇天创始人",
      bio: "汇天开发分体式飞行汽车“陆地航母”。2026 年 8 月，公司公布第 1000 套电推进单元下线，赵德力介绍了该部件的验证进展。",
      img: { src: "assets/img/people/zhao_deli.jpg", source: "http://www.caacnews.com.cn/special/7848/8049/20dln10/202501/t20250113_1384224.html", license: "中国民航网《对话赵德力》专访配图，仅作学习展示" },
      x: { url: "https://intl.aridge.com/news?id=280", note: "汇天企业公告" }
    },
    {
      name: "Sebastian Thrun",
      org: "Kitty Hawk 前 CEO / Udacity 创始人",
      bio: "曾领导斯坦福大学的自动驾驶研究，参与创办 Udacity，后在 Kitty Hawk 研发个人航空器。",
      img: { src: "assets/img/people/sebastian_thrun.jpg", source: "https://commons.wikimedia.org/wiki/File:Sebastian_Thrun_at_IAA_2019_IMG_0893.jpg", license: "Alexander Migl · CC BY-SA 4.0（Wikimedia Commons）" },
      x: { url: "https://robots.stanford.edu/cv.html", note: "斯坦福个人履历" }
    },
    {
      name: "Tomasz Patan",
      org: "Jetson 联合创始人 / Volonaut 创始人",
      bio: "飞行器设计者，曾制造并试飞 Jetson 原型机，后公开展示 Volonaut Airbike。",
      img: { src: "assets/img/people/tomasz_patan.jpg", source: "https://www.aviationtoday.com/2022/09/13/jetson-cto-talks-new-testing-facility-rd-evtol-production/", license: "Aviation Tech Today 专访，图片署名 Jetson" },
      x: { url: "https://volonaut.com/tomaszpatan", note: "Volonaut 人物页" }
    },
    {
      name: "Kyle Clark",
      org: "BETA Technologies 创始人 / CEO",
      bio: "参与 ALIA 系列试飞，负责公司的设计、试验及审定战略，具备固定翼和旋翼机驾驶经验。",
      img: { src: "assets/img/people/kyle_clark.jpg", source: "https://www.salt.org/speakers/kyle-clark", license: "SALT 论坛演讲者官方头像，仅作学习展示" },
      x: { url: "https://investors.beta.team/governance/leadership-team", note: "BETA 管理团队" }
    },
    {
      name: "郭亮",
      org: "沃飞长空 CEO / 首席科学家",
      bio: "参与推动 AE200 系列的研制。2026 年 11 月，沃飞长空在成都举办的行业活动中以此职务介绍郭亮。",
      img: { src: "assets/img/people/guo_liang.jpg", source: "http://www.caacnews.com.cn/special/7848/8049/20dln10/202506/t20250605_1387881.html", license: "中国民航网《对话郭亮》专访配图，仅作学习展示" },
      x: { url: "https://www.aerofugia.com/news/326", note: "沃飞长空活动公告" }
    }
  ]
};
