/* 御剑飞行 · 配置文件 */
window.KIMI_FLY = {
  // 【真实感升级】免费 Cesium ion token（https://ion.cesium.com 注册 → Access Tokens 复制默认 token）
  // 填入后自动启用：Cesium World Terrain（30m 高精度地形）+ 全球 OSM 3D 建筑（深圳楼宇会立起来）
  ionToken: "",

  // 底图影像源：
  //   "auto"     （默认）天地图打底（国内节点秒开）+ Esri 叠加 16 级以上高清瓦片（近地渐清晰）
  //   "tianditu" 纯天地图：最快，但深圳影像偏软、最高 18 级
  //   "esri"     纯 Esri：最清晰（能看清车辆），但国外节点较慢
  imagery: "auto",

  // 【地名注记】天地图 API key（已配置）。注记在高空显示、低空自动淡出
  // ⚠️ 若打开游戏一直停在灰绿模糊地面（影像加载失败），多半是此公共 key
  //   当日配额耗尽：请到 https://console.tianditu.gov.cn/ 免费注册并创建
  //   "浏览器端"应用，把新 key 替换到下面即可。代码已带容错：天地图连续
  //   失败会自动切换 Esri 底图，Esri 深层叠加连续失败会自动停止请求。
  tiandituTk: "c745c1ea4c73feb2d08ff62589582cf7",
  tiandituLabel: true,

  // 是否启用地形（弱网或低配机器可设为 false，地面将变成光滑椭球）
  useTerrain: true,

  // 泛光开关（飞行中按 B 也可随时切换）；低配机器可关掉提升帧率
  bloom: true,

  // 地面细节级别：默认低空自动切换到 1.2（更清晰），高空 2.0。
  // 弱网想更快可手动指定 detail: 3（瓦片更少、画面略糊）
  // detail: 2,

  // Esri 影像最大级别（仅在未配置 tiandituTk 时生效）
  imageryMaxLevel: 19,
};
