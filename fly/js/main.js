/* ============================================================
 * 御剑飞行 · 深圳
 * 基于 CesiumJS 的个人飞行模拟器（无需游戏引擎，浏览器直接运行）
 * 影像：Esri World Imagery 或天地图（国内更快，见 config.js）
 * 地形：Mapzen Terrarium（AWS 开放数据）或 Cesium World Terrain
 * ============================================================ */
(function () {
  "use strict";

  var CFG = window.KIMI_FLY || {};
  var ELLIPSOID = Cesium.Ellipsoid.WGS84;

  /* ---------------- 封面模式（嵌入首页 iframe：?cover=1） ----------------
   * 无人值守的电影式巡航：隐藏 UI、跳过点击开始、禁用输入，
   * 第三人称 + 傍晚光照 + 深圳湾→福田CBD 方向自动巡航。
   * 正常模式（无 cover 参数）行为完全不受影响。 */
  var COVER = /[?&]cover=1\b/.test(location.search);
  // 深圳湾传送点（SPOTS[3]）朝福田CBD（东北偏东约 66°）的巡航起点
  var COVER_HOME = { name: "深圳湾", lon: 113.9480, lat: 22.4930, alt: 430, hdg: 66, pitch: -5 };
  var COVER_SPEED = 38;      // m/s，电影式缓行
  var COVER_LEG = 200;       // 每段巡航秒数，之后淡出折返
  var COVER_BASE_ALT = 430;  // 巡航基准高度
  var coverT = 0;
  var coverFade = null;

  /* ---------------- 地点 ---------------- */
  var SPAWN = { name: "罗湖上空", lon: 114.1220, lat: 22.5590, alt: 300, hdg: 35, pitch: -6 };
  var SPOTS = [
    { name: "深圳水库", lon: 114.1480, lat: 22.5750, alt: 500,  hdg: 20,  pitch: -8 },
    { name: "梧桐山",   lon: 114.2139, lat: 22.5825, alt: 1050, hdg: 270, pitch: -10 },
    { name: "福田CBD",  lon: 114.0557, lat: 22.5370, alt: 750,  hdg: 180, pitch: -6 },
    { name: "深圳湾",   lon: 113.9480, lat: 22.4930, alt: 450,  hdg: 90,  pitch: -6 },
    { name: "大梅沙",   lon: 114.3036, lat: 22.5966, alt: 450,  hdg: 200, pitch: -6 },
    { name: "前海",     lon: 113.8930, lat: 22.5417, alt: 400,  hdg: 90,  pitch: -6 },
  ];

  /* ---------------- 飞行手感 ---------------- */
  var TUNE = {
    accelFwd: 30,      // 前进加速度 m/s^2
    accelBrake: 45,
    accelLat: 20,
    accelVert: 22,
    boostMul: 2.6,     // Shift 疾驰倍率
    vMax: 140,         // 常规极速 m/s（约 500 km/h）
    vMaxBoost: 320,    // 疾驰极速 m/s（约 1150 km/h）
    drag: 0.18,        // 有输入时的阻尼 /s
    dragIdle: 0.6,     // 松手后的自然减速 /s
    mouse: 0.0023,     // 鼠标灵敏度 rad/px
    eyeHeight: 1.68,   // 第一人称视线高度（站在剑上）
  };

  /* ---------------- 光照预设（深圳 UTC+8） ---------------- */
  var LIGHTS = [
    { name: "清晨 07:00", t: Date.UTC(2026, 5, 20, 23, 0) },
    { name: "正午 12:30", t: Date.UTC(2026, 5, 21, 4, 30) },
    { name: "傍晚 17:45", t: Date.UTC(2026, 5, 21, 9, 45) },
  ];
  var lightIdx = 2; // 默认傍晚金光

  /* ---------------- 飞行状态 ---------------- */
  var S = {
    pos: Cesium.Cartesian3.fromDegrees(SPAWN.lon, SPAWN.lat, SPAWN.alt), // 脚底位置
    carto: Cesium.Cartographic.fromDegrees(SPAWN.lon, SPAWN.lat, SPAWN.alt),
    heading: Cesium.Math.toRadians(SPAWN.hdg), // 罗盘航向：北 0，东 90
    pitch: Cesium.Math.toRadians(SPAWN.pitch),
    roll: 0,
    vel: { e: 0, n: 0, u: 0 }, // 局部 ENU 速度 m/s
    speed: 0,
    thirdPerson: false,
  };

  var viewer = null;
  var annoLayer = null;  // 天地图地名注记层（低空自动淡出）
  var started = false;   // 已点击开始
  var locked = false;    // 指针锁定中
  var mouseAcc = 0;      // 鼠标横向累积量（用于压坡度）
  var keys = Object.create(null);
  var muted = false;
  var audio = null;

  /* ================= 免费地形：Mapzen Terrarium =================
   * PNG 瓦片，高程 = R*256 + G + B/256 - 32768（米）
   * 全球覆盖，免费无密钥，最大 15 级 */
  function createTerrariumProvider() {
    var W = 64, H = 64, MAX_Z = 15;
    var canvas = document.createElement("canvas");
    canvas.width = W; canvas.height = H;
    var ctx = canvas.getContext("2d", { willReadFrequently: true });

    function loadImage(url) {
      return new Promise(function (resolve, reject) {
        var img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = function () { resolve(img); };
        img.onerror = reject;
        img.src = url;
      });
    }

    function callback(x, y, level) {
      var heights = new Float32Array(W * H);
      var zc = Math.min(level, MAX_Z);
      var shift = level - zc;
      var f = 1 << shift;
      var tx = x >> shift, ty = y >> shift;
      var url = "https://s3.amazonaws.com/elevation-tiles-prod/terrarium/" +
                zc + "/" + tx + "/" + ty + ".png";
      return loadImage(url).then(function (img) {
        // 若请求级别超过 15，裁剪父瓦片中对应的子区域
        var sx = ((x - tx * f) / f) * img.width;
        var sy = ((y - ty * f) / f) * img.height;
        var sw = img.width / f, sh = img.height / f;
        ctx.drawImage(img, sx, sy, sw, sh, 0, 0, W, H);
        var data = ctx.getImageData(0, 0, W, H).data;
        // Cesium 高度图：行优先、自北向南，与 PNG 行序一致
        for (var j = 0; j < W * H; j++) {
          var i = j * 4;
          heights[j] = data[i] * 256 + data[i + 1] + data[i + 2] / 256 - 32768;
        }
        return heights;
      }).catch(function () {
        return heights; // 瓦片缺失（如远海）→ 按海平面处理
      });
    }

    return new Cesium.CustomHeightmapTerrainProvider({
      callback: callback,
      tilingScheme: new Cesium.WebMercatorTilingScheme(),
      width: W,
      height: H,
      credit: "Terrain: Mapzen Terrarium / AWS Open Data",
    });
  }

  /* ================= 初始化 ================= */
  async function init() {
    if (CFG.ionToken) Cesium.Ion.defaultAccessToken = CFG.ionToken;
    else Cesium.Ion.defaultAccessToken = "";

    // 影像层（针对国内网络优化）：
    //   "auto"（默认）= 天地图负责低级别瓦片（国内节点秒开）
    //                 + Esri 叠加 16 级以上高清瓦片（近地时渐清晰，能看清车辆）
    //                 + 天地图中文地名注记（高空显示、低空自动关闭）
    //   "tianditu" = 纯天地图（最快，但深圳影像偏软、最高 18 级）
    //   "esri"     = 纯 Esri（最清晰但国外节点慢）
    var baseLayer = false;
    var esriDeepLayer = null;
    var tdtSubdomains = ["0", "1", "2", "3", "4", "5", "6", "7"];
    function tdtProvider(T) {
      return new Cesium.UrlTemplateImageryProvider({
        url: "https://t{s}.tianditu.gov.cn/DataServer?T=" + T + "&x={x}&y={y}&l={z}&tk=" + CFG.tiandituTk,
        subdomains: tdtSubdomains,
        maximumLevel: 18,
        credit: "天地图",
      });
    }
    var esriProvider = null;
    try {
      esriProvider = await Cesium.ArcGisMapServerImageryProvider.fromUrl(
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer",
        { maximumLevel: CFG.imageryMaxLevel || 19, credit: "Imagery: Esri, Maxar, Earthstar Geographics" }
      );
    } catch (e) {
      console.warn("Esri 影像服务暂不可用：", e);
    }
    var mode = CFG.imagery || "auto";
    if (mode === "tianditu" && CFG.tiandituTk) {
      baseLayer = new Cesium.ImageryLayer(tdtProvider("img_w"));
    } else if (mode === "esri" && esriProvider) {
      baseLayer = new Cesium.ImageryLayer(esriProvider);
    } else {
      // auto：天地图打底（快）+ Esri 深层叠加（清）
      if (CFG.tiandituTk) baseLayer = new Cesium.ImageryLayer(tdtProvider("img_w"));
      if (esriProvider) {
        var deep = new Cesium.ImageryLayer(esriProvider, { minimumTerrainLevel: 16 });
        if (baseLayer) esriDeepLayer = deep;
        else baseLayer = deep;
      }
    }
    if (!baseLayer && CFG.tiandituTk) {
      baseLayer = new Cesium.ImageryLayer(tdtProvider("img_w"));
    }
    if (CFG.tiandituTk && CFG.tiandituLabel !== false) {
      annoLayer = new Cesium.ImageryLayer(tdtProvider("cia_w"), { show: false });
    }

    /* 瓦片容错：某源连续失败即降级，绝不阻塞在"灰绿空地"上。
     *  - 天地图打底失败 30 次（如 key 配额耗尽）→ 撤掉天地图，Esri 升为全量底图
     *  - Esri 深层叠加失败 30 次（国外节点慢/被重置）→ 移除叠加层，停止请求 */
    var tdtFails = 0, esriFails = 0;
    function watchFails(provider, onFail) {
      if (!provider || !provider.errorEvent) return;
      provider.errorEvent.addEventListener(function () {
        if (provider === esriProvider) {
          if (++esriFails === 30) onFail();
        } else if (++tdtFails === 30) onFail();
      });
    }
    if (baseLayer && baseLayer.imageryProvider) {
      watchFails(baseLayer.imageryProvider, function () {
        // 天地图底图挂了：换 Esri 全量底图
        try { viewer.imageryLayers.remove(baseLayer, true); } catch (e) {}
        if (esriProvider) {
          viewer.imageryLayers.addImageryProvider(esriProvider, 0);
          console.warn("天地图影像连续失败，已切换 Esri 底图");
        }
      });
    }

    viewer = new Cesium.Viewer("cesiumContainer", {
      baseLayer: baseLayer,
      baseLayerPicker: false,
      geocoder: false,
      homeButton: false,
      sceneModePicker: false,
      navigationHelpButton: false,
      animation: false,
      timeline: false,
      fullscreenButton: false,
      infoBox: false,
      selectionIndicator: false,
      shouldAnimate: false,
      requestRenderMode: false,
    });

    var scene = viewer.scene;

    if (esriDeepLayer) viewer.imageryLayers.add(esriDeepLayer);
    if (annoLayer) viewer.imageryLayers.add(annoLayer);

    // Esri 深层叠加连续失败 → 移除叠加层，停止请求（保住天地图底图）
    if (esriDeepLayer) {
      watchFails(esriProvider, function () {
        try { viewer.imageryLayers.remove(esriDeepLayer, true); } catch (e) {}
        console.warn("Esri 深层影像连续失败，已停止叠加（保留天地图底图）");
      });
    }

    // 瓦片缓存加大：回头再看已加载区域不再重新下载
    scene.globe.tileCacheSize = 400;
    if (CFG.detail) scene.globe.maximumScreenSpaceError = CFG.detail;

    // 地形
    if (CFG.ionToken) {
      try {
        scene.terrainProvider = await Cesium.CesiumTerrainProvider.fromIonAssetId(1);
        scene.primitives.add(await Cesium.createOsmBuildingsAsync());
        console.log("已启用 Cesium World Terrain + OSM 3D 建筑");
      } catch (e) {
        console.warn("ion 资源加载失败，回退到免费地形：", e);
        if (CFG.useTerrain !== false) scene.terrainProvider = createTerrariumProvider();
      }
    } else if (CFG.useTerrain !== false) {
      scene.terrainProvider = createTerrariumProvider();
    }

    // 氛围
    scene.globe.showGroundAtmosphere = true;
    scene.globe.enableLighting = true;
    scene.fog.enabled = true;
    scene.fog.density = 1.5e-4;
    try { scene.msaaSamples = 4; } catch (e) { /* 不支持则忽略 */ }
    viewer.resolutionScale = Math.min(window.devicePixelRatio || 1, 1.5);

    // 低空云层（增强空间感与速度感；不支持则静默跳过）
    try {
      var clouds = new Cesium.CloudCollection({ noiseDetail: 16 });
      var rr = function (a, b) { return a + Math.random() * (b - a); };
      for (var ci = 0; ci < 40; ci++) {
        clouds.add({
          position: Cesium.Cartesian3.fromDegrees(rr(113.85, 114.35), rr(22.42, 22.68), rr(700, 1400)),
          scale: new Cesium.Cartesian2(rr(350, 900), rr(150, 320)),
          slice: rr(0.2, 0.9),
          brightness: rr(0.85, 1.0),
        });
      }
      scene.primitives.add(clouds);
    } catch (e) { console.warn("云层不可用：", e); }

    // 泛光：让能量纹路微微发光（按 B 可开关）
    scene.postProcessStages.bloom.enabled = CFG.bloom !== false;

    applyLight(lightIdx);

    // 关闭 Cesium 默认相机操作，完全由飞行逻辑接管
    var cam = scene.screenSpaceCameraController;
    cam.enableRotate = false; cam.enableTranslate = false;
    cam.enableZoom = false; cam.enableTilt = false; cam.enableLook = false;

    buildSword();
    buildTrail();

    if (COVER) {
      // 封面模式：隐藏全部 UI，第三人称 + 傍晚 + 深圳湾机位，自动巡航
      document.documentElement.classList.add("cover");
      S.thirdPerson = true;
      teleport(COVER_HOME);
      applyLight(2); // 傍晚 17:45 金光
      coverFade = document.createElement("div");
      coverFade.id = "coverfade";
      document.body.appendChild(coverFade);
    } else {
      bindInput(scene.canvas);
    }

    scene.preUpdate.addEventListener(onFrame);
    step(0.016); // 先摆好相机
  }

  function applyLight(i) {
    viewer.clock.currentTime = Cesium.JulianDate.fromDate(new Date(LIGHTS[i].t));
    viewer.clock.multiplier = 0;
    banner("光照：" + LIGHTS[i].name);
  }

  /* ================= 飞剑（程序化网格建模） =================
   * 设计语言：哑光钛黑剑身 + 青色能量纹路 + 四具涵道推进器
   * —— 仙剑的形，无人机的核。
   * 局部坐标系：+x 剑尖方向，+y 左，+z 上，单位米
   */
  var swordPrims = [];
  var swordM4 = new Cesium.Matrix4();
  var swordBase = new Cesium.Cartesian3();
  var _iq = new Cesium.Quaternion();
  var _im3 = new Cesium.Matrix3();

  // 沿 +x 的锥台梁：x0 端(半宽hw0/半厚ht0) → x1 端(半宽hw1/半厚ht1)，平直着色
  function frustumGeom(x0, x1, hw0, ht0, hw1, ht1) {
    var A = [x0, -hw0, -ht0], B = [x0, hw0, -ht0], C = [x0, hw0, ht0], D = [x0, -hw0, ht0];
    var E = [x1, -hw1, -ht1], F = [x1, hw1, -ht1], G = [x1, hw1, ht1], H = [x1, -hw1, ht1];
    var quads = [[D, C, G, H], [A, E, F, B], [B, F, G, C], [D, H, E, A], [A, D, C, B], [E, F, G, H]];
    var pos = [], nor = [], st = [], idx = [];
    quads.forEach(function (q) {
      var base = pos.length / 3;
      var ux = q[1][0] - q[0][0], uy = q[1][1] - q[0][1], uz = q[1][2] - q[0][2];
      var vx = q[2][0] - q[0][0], vy = q[2][1] - q[0][1], vz = q[2][2] - q[0][2];
      var nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      var nl = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
      nx /= nl; ny /= nl; nz /= nl;
      q.forEach(function (v, k) {
        pos.push(v[0], v[1], v[2]);
        nor.push(nx, ny, nz);
        st.push(k % 2, k >> 1);
      });
      idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
    });
    return new Cesium.Geometry({
      attributes: {
        position: new Cesium.GeometryAttribute({
          componentDatatype: Cesium.ComponentDatatype.DOUBLE,
          componentsPerAttribute: 3, values: new Float64Array(pos),
        }),
        normal: new Cesium.GeometryAttribute({
          componentDatatype: Cesium.ComponentDatatype.FLOAT,
          componentsPerAttribute: 3, values: new Float32Array(nor),
        }),
        st: new Cesium.GeometryAttribute({
          componentDatatype: Cesium.ComponentDatatype.FLOAT,
          componentsPerAttribute: 2, values: new Float32Array(st),
        }),
      },
      indices: new Uint16Array(idx),
      primitiveType: Cesium.PrimitiveType.TRIANGLES,
      boundingSphere: Cesium.BoundingSphere.fromVertices(pos),
    });
  }

  function cylGeom(radius, len) {
    return new Cesium.CylinderGeometry({
      length: len, topRadius: radius, bottomRadius: radius, slices: 16,
      vertexFormat: Cesium.VertexFormat.POSITION_NORMAL_AND_ST,
    });
  }

  // 几何实例：平移到 (tx,ty,tz)，可选绕 axis 旋转 angle
  function inst(geom, tx, ty, tz, axis, angle) {
    var m;
    if (axis) {
      Cesium.Quaternion.fromAxisAngle(axis, angle, _iq);
      Cesium.Matrix3.fromQuaternion(_iq, _im3);
      m = Cesium.Matrix4.fromRotationTranslation(_im3, new Cesium.Cartesian3(tx, ty, tz), new Cesium.Matrix4());
    } else {
      m = Cesium.Matrix4.fromTranslation(new Cesium.Cartesian3(tx, ty, tz), new Cesium.Matrix4());
    }
    return new Cesium.GeometryInstance({ geometry: geom, modelMatrix: m });
  }

  function metalMat(css) {
    return new Cesium.MaterialAppearance({
      material: Cesium.Material.fromType("Color", { color: Cesium.Color.fromCssColorString(css) }),
      materialSupport: Cesium.MaterialAppearance.MaterialSupport.BASIC,
      faceForward: true,
    });
  }

  // 自发光材质（能量纹路，配合泛光产生光晕）
  function glowMat(css) {
    return new Cesium.MaterialAppearance({
      material: new Cesium.Material({
        fabric: {
          uniforms: { glowColor: Cesium.Color.fromCssColorString(css) },
          source:
            "czm_material czm_getMaterial(czm_materialInput materialInput) {\n" +
            "  czm_material m = czm_getDefaultMaterial(materialInput);\n" +
            "  m.diffuse = vec3(0.02);\n" +
            "  m.emission = glowColor.rgb;\n" +
            "  return m;\n" +
            "}",
        },
      }),
      materialSupport: Cesium.MaterialAppearance.MaterialSupport.BASIC,
      faceForward: true,
    });
  }

  function buildSword() {
    var Y = Cesium.Cartesian3.UNIT_Y;
    var Z = Cesium.Cartesian3.UNIT_Z;
    var WING = Cesium.Math.toRadians(118); // 护手翼后掠角
    var metal = [], gold = [], glow = [];

    // ---- 钛黑主体 ----
    metal.push(inst(frustumGeom(-0.55, 1.85, 0.20, 0.030, 0.055, 0.018), 0, 0, 0)); // 主剑刃（渐收）
    metal.push(inst(frustumGeom(1.85, 2.35, 0.055, 0.018, 0.004, 0.004), 0, 0, 0)); // 剑尖
    metal.push(inst(frustumGeom(-1.12, -0.55, 0.052, 0.052, 0.048, 0.048), 0, 0, 0)); // 剑柄
    var wingGeom = frustumGeom(0, 0.58, 0.055, 0.022, 0.018, 0.012);
    metal.push(inst(wingGeom, -0.55, 0, 0, Z, WING));   // 左翼（后掠）
    metal.push(inst(wingGeom, -0.55, 0, 0, Z, -WING));  // 右翼
    var podGeom = cylGeom(0.10, 0.09); // 涵道推进器外壳 ×4
    metal.push(inst(podGeom, -0.75, 0.45, 0));
    metal.push(inst(podGeom, -0.75, -0.45, 0));
    metal.push(inst(podGeom, -1.02, 0.16, 0));
    metal.push(inst(podGeom, -1.02, -0.16, 0));

    // ---- 暗金饰件 ----
    var ringGeom = cylGeom(0.062, 0.03);
    gold.push(inst(ringGeom, -0.70, 0, 0, Y, Math.PI / 2)); // 柄箍
    gold.push(inst(ringGeom, -0.95, 0, 0, Y, Math.PI / 2));
    gold.push(inst(cylGeom(0.075, 0.06), -0.56, 0, 0, Y, Math.PI / 2)); // 剑根环
    var tipGeom = frustumGeom(0, 0.10, 0.020, 0.014, 0.004, 0.004); // 翼尖
    var wtx = -0.55 + 0.58 * Math.cos(WING), wty = 0.58 * Math.sin(WING);
    gold.push(inst(tipGeom, wtx, wty, 0, Z, WING));
    gold.push(inst(tipGeom, wtx, -wty, 0, Z, -WING));

    // ---- 能量纹路（自发光） ----
    glow.push(inst(frustumGeom(-0.45, 1.80, 0.014, 0.036, 0.010, 0.020), 0, 0, 0)); // 剑刃能量线
    glow.push(inst(frustumGeom(2.33, 2.42, 0.006, 0.006, 0.001, 0.001), 0, 0, 0)); // 剑尖光核
    var wGlowGeom = frustumGeom(0.05, 0.50, 0.012, 0.026, 0.008, 0.016); // 翼上能量条
    glow.push(inst(wGlowGeom, -0.55, 0, 0, Z, WING));
    glow.push(inst(wGlowGeom, -0.55, 0, 0, Z, -WING));
    var jetGeom = cylGeom(0.068, 0.02); // 推进器喷口 ×4（朝下发光）
    glow.push(inst(jetGeom, -0.75, 0.45, -0.05));
    glow.push(inst(jetGeom, -0.75, -0.45, -0.05));
    glow.push(inst(jetGeom, -1.02, 0.16, -0.05));
    glow.push(inst(jetGeom, -1.02, -0.16, -0.05));
    glow.push(inst(frustumGeom(-1.12, -1.75, 0.055, 0.055, 0.005, 0.005), 0, 0, 0)); // 剑尾喷流

    var groups = [
      { list: metal, appearance: metalMat("#242a31") }, // 哑光钛黑
      { list: gold,  appearance: metalMat("#c8a24a") }, // 暗金
      { list: glow,  appearance: glowMat("#63e6ff") },  // 能量青
    ];
    groups.forEach(function (g) {
      var p = new Cesium.Primitive({
        geometryInstances: g.list,
        appearance: g.appearance,
        asynchronous: false,
        allowPicking: false,
      });
      viewer.scene.primitives.add(p);
      swordPrims.push(p);
    });
  }

  /* ================= 剑气拖尾（随时间消散，悬停时自动消失） ================= */
  var trailPts = [];
  var trailTs = [];
  var TRAIL_LIFE = 1600; // ms

  function buildTrail() {
    viewer.entities.add({
      polyline: {
        positions: new Cesium.CallbackProperty(function () {
          return trailPts.length > 1 ? trailPts : [];
        }, false),
        width: 3,
        material: new Cesium.PolylineGlowMaterialProperty({
          glowPower: 0.15,
          taperPower: 0.9,
          color: Cesium.Color.CYAN.withAlpha(0.45),
        }),
      },
    });
  }

  /* ================= 输入 ================= */
  function bindInput(canvas) {
    var overlay = document.getElementById("overlay");
    var pause = document.getElementById("pause");

    overlay.addEventListener("click", function () {
      overlay.classList.add("hidden");
      started = true;
      initAudio();
      canvas.requestPointerLock();
    });
    pause.addEventListener("click", function () { canvas.requestPointerLock(); });
    canvas.addEventListener("click", function () {
      if (started && !locked) canvas.requestPointerLock();
    });

    document.addEventListener("pointerlockchange", function () {
      locked = document.pointerLockElement === canvas;
      if (!started) return;
      pause.classList.toggle("hidden", locked);
    });

    document.addEventListener("mousemove", function (e) {
      if (!locked) return;
      var dh = e.movementX * TUNE.mouse;
      S.heading += dh;
      S.pitch -= e.movementY * TUNE.mouse;
      S.pitch = Cesium.Math.clamp(S.pitch, -1.45, 1.45);
      mouseAcc += dh;
    });

    document.addEventListener("keydown", function (e) {
      keys[e.code] = true;
      if (e.code === "Space") e.preventDefault();
      if (!started) return;
      if (e.code.indexOf("Digit") === 0) {
        var n = parseInt(e.code.slice(5), 10);
        if (n >= 1 && n <= SPOTS.length) teleport(SPOTS[n - 1]);
      }
      else if (e.code === "KeyR") teleport(SPAWN);
      else if (e.code === "KeyV") S.thirdPerson = !S.thirdPerson;
      else if (e.code === "KeyM") { muted = !muted; banner(muted ? "风声：关" : "风声：开"); }
      else if (e.code === "KeyB") {
        var b = viewer.scene.postProcessStages.bloom;
        b.enabled = !b.enabled;
        banner("泛光：" + (b.enabled ? "开" : "关"));
      }
      else if (e.code === "KeyL") { lightIdx = (lightIdx + 1) % LIGHTS.length; applyLight(lightIdx); }
      else if (e.code === "KeyF") { viewer.scene.debugShowFramesPerSecond = !viewer.scene.debugShowFramesPerSecond; }
      else if (e.code === "KeyH") { document.getElementById("help").classList.toggle("hidden"); }
    });
    document.addEventListener("keyup", function (e) { keys[e.code] = false; });
    document.addEventListener("contextmenu", function (e) {
      if (e.target === canvas) e.preventDefault();
    });
  }

  function teleport(spot) {
    S.carto = Cesium.Cartographic.fromDegrees(spot.lon, spot.lat, spot.alt);
    S.pos = Cesium.Cartesian3.fromRadians(S.carto.longitude, S.carto.latitude, S.carto.height);
    S.heading = Cesium.Math.toRadians(spot.hdg);
    S.pitch = Cesium.Math.toRadians(spot.pitch);
    S.vel.e = S.vel.n = S.vel.u = 0;
    S.roll = 0;
    trailPts.length = 0; trailTs.length = 0;
    banner(spot.name);
  }

  /* ================= 封面巡航运镜（仅 cover=1） =================
   * 沿深圳湾海岸线向福田CBD方向缓慢前飞，航向轻微摇摆、
   * 高度正弦起伏、微微压坡度；每飞 COVER_LEG 秒淡出回起点循环。 */
  function coverCruise(dt) {
    coverT += dt;
    var baseHdg = Cesium.Math.toRadians(COVER_HOME.hdg);
    var hdg = baseHdg + Math.sin(coverT * 0.11) * 0.05 + Math.sin(coverT * 0.031) * 0.02;
    var dhg = hdg - S.heading;
    S.heading += dhg * Math.min(1, dt * 1.2);

    S.pitch = Cesium.Math.toRadians(-5 + Math.sin(coverT * 0.17) * 1.2);
    S.roll = Math.sin(coverT * 0.15) * 0.06;

    // 直接设定速度（覆盖阻尼），保持匀速电影感
    var cp = Math.cos(S.pitch);
    S.vel.e = Math.sin(S.heading) * cp * COVER_SPEED;
    S.vel.n = Math.cos(S.heading) * cp * COVER_SPEED;
    var altTarget = COVER_BASE_ALT + Math.sin(coverT * 0.09) * 25;
    S.vel.u = Cesium.Math.clamp((altTarget - S.carto.height) * 0.6, -6, 6);

    // 巡航一段后淡出 → 回深圳湾上空 → 淡入
    if (coverT > COVER_LEG) {
      coverT = 0;
      if (coverFade) coverFade.style.opacity = "1";
      setTimeout(function () {
        teleport(COVER_HOME);
        setTimeout(function () { if (coverFade) coverFade.style.opacity = "0"; }, 250);
      }, 1300);
    }
  }

  function banner(text) {
    var el = document.getElementById("banner");
    el.textContent = text;
    el.classList.add("show");
    clearTimeout(banner._t);
    banner._t = setTimeout(function () { el.classList.remove("show"); }, 1800);
  }

  /* ================= 风声（纯 WebAudio 合成，无音频文件） ================= */
  function initAudio() {
    if (audio) return;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      var ctxA = new AC();
      var len = ctxA.sampleRate * 2;
      var buf = ctxA.createBuffer(1, len, ctxA.sampleRate);
      var d = buf.getChannelData(0);
      for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      var src = ctxA.createBufferSource();
      src.buffer = buf; src.loop = true;
      var filter = ctxA.createBiquadFilter();
      filter.type = "lowpass"; filter.frequency.value = 300;
      var gain = ctxA.createGain(); gain.gain.value = 0;
      src.connect(filter); filter.connect(gain); gain.connect(ctxA.destination);
      src.start();
      audio = { ctx: ctxA, gain: gain, filter: filter };
    } catch (e) { console.warn("音频初始化失败：", e); }
  }

  function updateAudio() {
    if (!audio) return;
    var g = muted ? 0 : Math.min(0.4, (S.speed / 300) * 0.4);
    audio.gain.gain.setTargetAtTime(g, audio.ctx.currentTime, 0.15);
    audio.filter.frequency.setTargetAtTime(250 + S.speed * 6, audio.ctx.currentTime, 0.2);
  }

  /* ================= 主循环 ================= */
  var lastT = performance.now();
  var lastHud = 0;

  // 复用的临时对象（避免每帧分配内存）
  var _m4 = new Cesium.Matrix4();
  var _m3 = new Cesium.Matrix3();
  var _m3t = new Cesium.Matrix3();
  var _vFixed = new Cesium.Cartesian3();
  var _vEnu = new Cesium.Cartesian3();
  var _up = new Cesium.Cartesian3();
  var _fwd = new Cesium.Cartesian3();
  var _sx = new Cesium.Cartesian3();
  var _sy = new Cesium.Cartesian3();
  var _sz = new Cesium.Cartesian3();
  var _eye = new Cesium.Cartesian3();
  var _tmp = new Cesium.Cartesian3();
  var _rotM = new Cesium.Matrix3();

  function onFrame() {
    var now = performance.now();
    var dt = Math.min((now - lastT) / 1000, 0.05);
    lastT = now;
    if (dt > 0) step(dt);
  }

  function step(dt) {
    var scene = viewer.scene;
    var camera = scene.camera;

    // 低空时提高地表细分精度，迫使引擎加载更深级别的影像瓦片（更清晰）
    scene.globe.maximumScreenSpaceError = CFG.detail || (S.carto.height < 800 ? 1.5 : 2.0);

    // --- 压坡度（随鼠标横移平滑倾斜，松手回正） ---
    mouseAcc *= Math.exp(-5 * dt);
    var rollTarget = Cesium.Math.clamp(-mouseAcc * 2.2, -0.6, 0.6);
    if (keys.KeyA) rollTarget += 0.25;
    if (keys.KeyD) rollTarget -= 0.25;
    S.roll += (rollTarget - S.roll) * Math.min(1, dt * 6);

    // --- ENU 局部坐标系 ---
    var rot = Cesium.Transforms.eastNorthUpToFixedFrame(S.pos, ELLIPSOID, _m4);
    Cesium.Matrix4.getMatrix3(rot, _m3);

    var ch = Math.cos(S.heading), sh = Math.sin(S.heading);
    var cp = Math.cos(S.pitch), sp = Math.sin(S.pitch);
    // 前向（ENU）
    var fe = sh * cp, fn = ch * cp, fu = sp;
    // 右向（仅水平）
    var re = ch, rn = -sh;

    // --- 加速度输入 ---
    var boost = keys.ShiftLeft || keys.ShiftRight;
    var accMul = boost ? TUNE.boostMul : 1;
    var hasInput = false;

    if (locked) {
      if (keys.KeyW) { S.vel.e += fe * TUNE.accelFwd * accMul * dt; S.vel.n += fn * TUNE.accelFwd * accMul * dt; S.vel.u += fu * TUNE.accelFwd * accMul * dt; hasInput = true; }
      if (keys.KeyS) { S.vel.e -= fe * TUNE.accelBrake * dt; S.vel.n -= fn * TUNE.accelBrake * dt; S.vel.u -= fu * TUNE.accelBrake * dt; hasInput = true; }
      if (keys.KeyA) { S.vel.e -= re * TUNE.accelLat * dt; S.vel.n -= rn * TUNE.accelLat * dt; hasInput = true; }
      if (keys.KeyD) { S.vel.e += re * TUNE.accelLat * dt; S.vel.n += rn * TUNE.accelLat * dt; hasInput = true; }
      if (keys.Space) { S.vel.u += TUNE.accelVert * dt; hasInput = true; }
      if (keys.KeyC || keys.ControlLeft) { S.vel.u -= TUNE.accelVert * dt; hasInput = true; }
    }

    if (COVER) coverCruise(dt); // 封面模式：无人自动巡航

    // --- 阻尼与极速 ---
    var dragK = hasInput ? TUNE.drag : TUNE.dragIdle;
    var damp = Math.exp(-dragK * dt);
    S.vel.e *= damp; S.vel.n *= damp; S.vel.u *= damp;

    S.speed = Math.sqrt(S.vel.e * S.vel.e + S.vel.n * S.vel.n + S.vel.u * S.vel.u);
    var vMax = boost ? TUNE.vMaxBoost : TUNE.vMax;
    if (S.speed > vMax) {
      var k = vMax / S.speed;
      S.vel.e *= k; S.vel.n *= k; S.vel.u *= k;
      S.speed = vMax;
    }

    // --- ENU 速度 → 地固坐标，积分位置 ---
    Cesium.Cartesian3.fromElements(S.vel.e, S.vel.n, S.vel.u, _vEnu);
    Cesium.Matrix3.multiplyByVector(_m3, _vEnu, _vFixed);
    Cesium.Cartesian3.multiplyByScalar(_vFixed, dt, _tmp);
    Cesium.Cartesian3.add(S.pos, _tmp, S.pos);
    Cesium.Cartographic.fromCartesian(S.pos, ELLIPSOID, S.carto);

    // --- 地形防撞：不允许钻进山里 ---
    var groundH = scene.globe.getHeight(S.carto);
    if (groundH !== undefined && S.carto.height < groundH + 4) {
      S.carto.height = groundH + 4;
      if (S.vel.u < 0) S.vel.u = 0;
      Cesium.Cartesian3.fromRadians(S.carto.longitude, S.carto.latitude, S.carto.height, ELLIPSOID, S.pos);
    }
    if (S.carto.height < 2) { S.carto.height = 2; if (S.vel.u < 0) S.vel.u = 0; }

    // --- 位置变了，把速度重新投影到新 ENU 系（长距离飞行不跑偏） ---
    rot = Cesium.Transforms.eastNorthUpToFixedFrame(S.pos, ELLIPSOID, _m4);
    Cesium.Matrix4.getMatrix3(rot, _m3);
    Cesium.Matrix3.transpose(_m3, _m3t);
    Cesium.Matrix3.multiplyByVector(_m3t, _vFixed, _vEnu);
    S.vel.e = _vEnu.x; S.vel.n = _vEnu.y; S.vel.u = _vEnu.z;

    // --- 世界系前向 / 天向 ---
    ELLIPSOID.geodeticSurfaceNormal(S.pos, _up);
    Cesium.Cartesian3.fromElements(fe, fn, fu, _vEnu);
    Cesium.Matrix3.multiplyByVector(_m3, _vEnu, _fwd);

    // --- 相机 ---
    var eyeH = S.thirdPerson ? 3.5 : TUNE.eyeHeight;
    var back = S.thirdPerson ? -9.0 : 0.25;
    Cesium.Cartesian3.multiplyByScalar(_up, eyeH, _eye);
    Cesium.Cartesian3.add(S.pos, _eye, _eye);
    Cesium.Cartesian3.multiplyByScalar(_fwd, back, _tmp);
    Cesium.Cartesian3.add(_eye, _tmp, _eye);

    camera.setView({
      destination: _eye,
      orientation: { heading: S.heading, pitch: S.pitch, roll: S.roll },
    });

    // 速度感：FOV 随速度张开
    var sp01 = Math.min(1, S.speed / 300);
    camera.frustum.fov = Cesium.Math.toRadians(58 + 20 * sp01);

    // --- 飞剑姿态（剑身俯仰比视角缓和一些，更像"踩着剑"） ---
    var pitchS = S.pitch * 0.7;
    var cps = Math.cos(pitchS), sps = Math.sin(pitchS);
    Cesium.Cartesian3.fromElements(sh * cps, ch * cps, sps, _vEnu);
    Cesium.Matrix3.multiplyByVector(_m3, _vEnu, _sx); // 剑尖方向
    // 以剑尖为 x 轴、地表法线投影为 z 轴构造正交系
    var dot = Cesium.Cartesian3.dot(_up, _sx);
    Cesium.Cartesian3.multiplyByScalar(_sx, dot, _tmp);
    Cesium.Cartesian3.subtract(_up, _tmp, _sz);
    Cesium.Cartesian3.normalize(_sz, _sz);
    Cesium.Cartesian3.cross(_sz, _sx, _sy);
    // 绕剑身滚转（压坡度）
    var cr = Math.cos(S.roll * 0.8), sr = Math.sin(S.roll * 0.8);
    var yx = _sy.x * cr + _sz.x * sr, yy = _sy.y * cr + _sz.y * sr, yz = _sy.z * cr + _sz.z * sr;
    _sz.x = _sz.x * cr - _sy.x * sr; _sz.y = _sz.y * cr - _sy.y * sr; _sz.z = _sz.z * cr - _sy.z * sr;
    _sy.x = yx; _sy.y = yy; _sy.z = yz;

    _rotM = Cesium.Matrix3.fromArray([
      _sx.x, _sx.y, _sx.z,
      _sy.x, _sy.y, _sy.z,
      _sz.x, _sz.y, _sz.z,
    ], 0, _rotM);

    // 剑的位置：脚下略前
    Cesium.Cartesian3.multiplyByScalar(_sx, 0.7, swordBase);
    Cesium.Cartesian3.add(S.pos, swordBase, swordBase);
    Cesium.Cartesian3.multiplyByScalar(_up, -0.12, _tmp);
    Cesium.Cartesian3.add(swordBase, _tmp, swordBase);

    Cesium.Matrix4.fromRotationTranslation(_rotM, swordBase, swordM4);
    for (var i = 0; i < swordPrims.length; i++) swordPrims[i].modelMatrix = swordM4;

    // --- 拖尾：按时间消散 ---
    var nowMs = performance.now();
    while (trailTs.length && nowMs - trailTs[0] > TRAIL_LIFE) { trailPts.shift(); trailTs.shift(); }
    if (S.speed > 6) {
      var np = trailPts.length;
      if (!np || Cesium.Cartesian3.distance(S.pos, trailPts[np - 1]) > 5) {
        trailPts.push(Cesium.Cartesian3.clone(S.pos));
        trailTs.push(nowMs);
        if (trailPts.length > 100) { trailPts.shift(); trailTs.shift(); }
      }
    }

    updateAudio();
    if (now2() - lastHud > 100) updateHud();
  }

  function now2() { return performance.now(); }

  /* ================= HUD ================= */
  var elSpd = document.getElementById("spd");
  var elAlt = document.getElementById("alt");
  var elHdg = document.getElementById("hdg");
  var elLoc = document.getElementById("loc");

  function nearestSpot() {
    var best = null, bestD = 4000; // 4km 内才显示地名
    var lat = Cesium.Math.toDegrees(S.carto.latitude);
    var lon = Cesium.Math.toDegrees(S.carto.longitude);
    var cosLat = Math.cos(S.carto.latitude);
    for (var i = 0; i < SPOTS.length; i++) {
      var dx = (SPOTS[i].lon - lon) * 111320 * cosLat;
      var dy = (SPOTS[i].lat - lat) * 110540;
      var d = Math.sqrt(dx * dx + dy * dy);
      if (d < bestD) { bestD = d; best = SPOTS[i].name; }
    }
    return best;
  }

  function updateHud() {
    lastHud = now2();
    // 地名注记：500m 以下完全关闭（停止下载请求），1200m 以上淡入到 0.9
    if (annoLayer) {
      var annoAlpha = Cesium.Math.clamp((S.carto.height - 500) / 700, 0, 0.9);
      annoLayer.show = annoAlpha > 0.02;
      annoLayer.alpha = annoAlpha;
    }
    elSpd.textContent = Math.round(S.speed * 3.6);
    elAlt.textContent = Math.round(S.carto.height);
    var h = Cesium.Math.toDegrees(S.heading) % 360;
    if (h < 0) h += 360;
    elHdg.textContent = Math.round(h);
    var name = nearestSpot();
    elLoc.textContent = name ||
      (Cesium.Math.toDegrees(S.carto.latitude).toFixed(4) + ", " +
       Cesium.Math.toDegrees(S.carto.longitude).toFixed(4));
  }

  /* ================= 启动 ================= */
  init().catch(function (e) {
    console.error(e);
    var overlay = document.querySelector("#overlay .go");
    if (overlay) overlay.textContent = "初始化失败：" + e.message + "（请检查网络后刷新）";
  });
})();
