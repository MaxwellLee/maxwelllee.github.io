# 扶摇计划 · Project FuYao · Personal eVTOL Lab

个人 eVTOL（电动垂直起降飞行器）学习与研发知识站。纯静态 HTML/CSS/JS，无构建步骤，可直接部署到 GitHub Pages。

## 目录结构

```
site/
├── index.html            # 主站（单页长滚动：启程/学理/造物/观业/飞行）
├── css/style.css         # 全站样式
├── js/main.js            # 渲染与交互（读数据文件 → 生成 DOM）
├── data/                 # ★ 所有内容都在这里维护
│   ├── learn.js          #   学理：技术路线、学习资源（含在线书库）、政策法规
│   ├── industry.js       #   观业：公司图鉴、失败案例馆、大佬名录
│   └── build-fly.js      #   造物（模拟实践/手工创作）+ 飞行（展会/体验）
├── assets/
│   ├── books/            # FAA 官方手册章节 PDF（公有领域）
│   └── img/              # 公司与人物图片
│       ├── companies/
│       └── people/
└── fly/                  # 「御剑飞行·深圳」三维飞行模拟
    ├── index.html
    ├── src/              # Three.js 渲染、城市与御剑操控
    ├── models/           # 飞剑、楼宇、树木与车辆
    ├── data/regions/     # 起飞区与按位置加载的街区数据
    └── city.json         # 完整深圳道路和楼宇数据
```

## 本地预览

首页「御剑飞行」、封面和「御剑」卡片在当前标签页直接打开 `/fly/`。主站「飞行」栏目的标签提供页内试玩。从会展中心附近起飞，WASD 移动，空格和 Ctrl 升降，V 切换视角，E 突进，T 切换昼夜，F 寻找地标。输入「香景大厦」可选楼群或单栋，输入「香蜜湖」可标记湖面。触屏按住按钮移动，在画面上拖动转向。

修改 `fly/city.json` 后，执行 `node tools/pack-flight-city.mjs` 重新生成起飞区和街区。起飞区包含福田近景、主要天际线和地名索引。飞近其他街区时，浏览器下载该区的楼宇与路网。模型按距离显示细节，画面分辨率根据实际帧耗时调节。

城市场景来自 Kin 的 [GTA Shenzhen v0.5.0](https://gtashenzhen.com/) 和 [bear20252026 的学习研究用重建工程](https://github.com/bear20252026/gtashenzhen#来源与版权)。原站三维模型与代码版权归原作者。城市道路和建筑轮廓来自 [© OpenStreetMap contributors，ODbL](https://www.openstreetmap.org/copyright)。扶摇计划添加了自制飞剑模型、御剑操控和站内嵌入。Three.js 的 MIT 许可证见 [THREE-LICENSE.txt](fly/src/THREE-LICENSE.txt)。

在 `site/` 目录下任选一种：

```bash
python -m http.server 8000
# 或
npx serve .
```

浏览器打开 `http://localhost:8000/`。注意：直接双击 `index.html`（file:// 协议）大部分功能也能用，但建议用本地服务器预览。

## 如何添加内容

**原则：只改 `data/*.js`，不动 HTML/JS 渲染代码。** 页面上所有卡片、列表、时间线都由 `js/main.js` 从数据文件渲染。

### 加一家公司（`data/industry.js` → `companies` 数组）

```js
{
  id: "xxx",
  name: "公司名",
  country: "国家（城市）",
  status: "上市公司（NYSE: XXX）/ 初创",
  route: "多旋翼 / 复合翼 / 倾转旋翼 / 涵道风扇",
  products: "机型1 / 机型2",
  specs: { seats: "1+4", range: "约 160 km", speed: "约 320 km/h", price: "待定" },
  features: "特点……",
  limits: "局限……",
  img: {                            // 没有可用图片就写 null，页面自动用占位卡
    src: "assets/img/companies/xxx.jpg",
    source: "https://原图来源页面 URL",
    license: "许可说明，如 CC BY-SA 4.0（Wikimedia Commons）"
  },
  link: "https://厂商机型资料页",
  news: "https://厂商公布近期进展的来源页"  // 可选
}
```

### 加一个失败案例（`data/industry.js` → `failures`）

```js
{ name: "", country: "", years: "2015 - 2024", route: "", funding: "",
  story: "失败经过", lessons: ["教训1", "教训2"], img: { src, source, license } /* 或 null */ }
```

### 加一位人物（`data/industry.js` → `people`）

```js
{ name: "", org: "职务", bio: "简介",
  img: { src: "assets/img/people/xxx.jpg", source: "...", license: "..." },  // 或 null → 自动首字母头像
  x: { url: "人物履历或机构原文的网址", note: "资料发布方" } }
```

### 加一个展会 / 体验（`data/build-fly.js` → `DATA_FLY`）

```js
{ name: "展会名", start: "2026-09-16", end: "2026-09-17", location: "场馆", distance: "本地",
  desc: "……", url: "https://主办方展期页" }   // 日期为北京时间，日历自动显示展期状态
```

### 给在线书库加一本书（`data/learn.js` → `library`）

```js
{ id: "xxx", title: "书名", en: "English Title", code: "FAA-H-XXXX-XX",
  desc: "简介", source: "https://官方页面",
  chapters: [ { file: "assets/books/xxx_ch01.pdf", title: "第 1 章 · …", en: "..." } ] }
```

PDF 放入 `assets/books/`（单文件必须 < 100MB，GitHub 单文件上限）。

### 图片规范

- 优先 Wikimedia Commons（注意记录许可），其次公司官网 Press/Media Kit；
- 下载后放入对应目录，**务必压缩**（宽 ≤1600px，JPG 质量 ~82）；
- 数据文件里必须填 `source`（来源 URL）与 `license`，页面图片下方会自动标注。

## 发布到 GitHub Pages

`site/` 即仓库根目录（对应 `https://maxwelllee.github.io/`）：

```bash
cd site
git init && git add -A && git commit -m "扶摇计划首版"
git branch -M main
git remote add origin git@github.com:maxwelllee/maxwelllee.github.io.git
git push -u origin main
```

推送到 `maxwelllee.github.io` 仓库的 `main` 分支后，GitHub Pages 自动生效（无需任何设置）。所有资源均为相对路径，根路径部署可直接工作。

> 发布前注意 `assets/books/` 约几十 MB PDF + `fly/` 游戏资源，均在 GitHub 限制内；单文件均 < 100MB。
