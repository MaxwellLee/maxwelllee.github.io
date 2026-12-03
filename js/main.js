/* ============================================================
 * 扶摇计划 · 页面渲染脚本
 * 所有内容来自 data/*.js，本文件只负责渲染与交互。
 * ============================================================ */
(function () {
  "use strict";

  const L = window.DATA_LEARN;
  const I = window.DATA_INDUSTRY;
  const B = window.DATA_BUILD;
  const F = window.DATA_FLY;

  const $ = (sel) => document.querySelector(sel);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const extLink = (url, label) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(label || url)}</a>`;

  /* ================= 启程：导览卡片 ================= */
  const homeCards = [
    { zh: "学理", en: "Learn", desc: "七种技术路线、FAA 手册书库、低空政策", href: "#learn" },
    { zh: "造物", en: "Build", desc: "模拟器练手、第一年路线图、装机与供应链", href: "#build" },
    { zh: "观业", en: "Industry", desc: "11 家公司图鉴、6 个失败案例、9 位大佬", href: "#industry" },
    { zh: "飞行", en: "Fly", desc: "展会日历、体验飞行、御剑飞行 3D", href: "#fly" },
    { zh: "御剑", en: "Fly 3D", desc: "从会展中心起飞，御剑穿行深圳", href: "fly/" }
  ];
  $("#home-cards").innerHTML = homeCards.map((c) => `
    <a class="home-card" href="${c.href}">
      <b>${c.zh}</b><small>${c.en}</small><p>${c.desc}</p>
    </a>`).join("");

  /* ================= 学理 · 技术路线 ================= */
  $("#routes-verdict").innerHTML = `${esc(L.routesVerdict)}`;
  $("#route-grid").innerHTML = L.routes.map((r) => `
    <article class="route-card reveal">
      <h3>${esc(r.name)}</h3><span class="en">${esc(r.en)}</span>
      <div><span class="route-tag">${esc(r.tag)}</span></div>
      <p class="principle"><span class="lbl">原理</span><br>${esc(r.principle)}</p>
      <p class="lbl">优势</p><ul>${r.pros.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      <p class="lbl">局限</p><ul>${r.cons.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      <p class="scenes"><span class="lbl">适用场景</span><br>${esc(r.scenes)}${r.source ? " " + extLink(r.source, r.sourceLabel) : ""}</p>
    </article>`).join("");

  /* 能量密度图（动画宽度在 reveal 时填充） */
  const maxE = Math.max(...L.energyDensity.map((e) => e.value));
  $("#energy-chart").innerHTML = L.energyDensity.map((e) => `
    <div class="energy-row">
      <span class="name">${esc(e.name)}</span>
      <div class="energy-bar" data-w="${(e.value / maxE) * 100}"></div>
      <span class="val">${e.value.toLocaleString()}</span>
      <span class="note-line">${esc(e.note)} ${extLink(e.source, e.sourceLabel)}</span>
    </div>`).join("");

  /* ================= 学理 · 学习资源 ================= */
  $("#library").innerHTML = L.library.map((b) => `
    <div class="book-card reveal" data-book>
      <div class="book-head">
        <h4>${esc(b.title)}<small>${esc(b.en)}</small></h4>
        <span class="code">${esc(b.code)}</span>
        <button class="toggle" type="button" aria-expanded="false" aria-controls="chapters-${esc(b.id)}">展开章节</button>
      </div>
      <p class="book-desc">${esc(b.desc)} ${extLink(b.pdf, "整本 PDF")} · ${extLink(b.source, "FAA 官方目录")}</p>
      <div class="book-chapters" id="chapters-${esc(b.id)}">
        ${b.chapters.map((c) => `<a href="${esc(c.file)}" target="_blank" rel="noopener" title="${esc(c.en)}">${esc(c.title)} <small>${esc(c.en)}</small></a>`).join("")}
      </div>
    </div>`).join("");
  document.querySelectorAll("[data-book] .book-head").forEach((head) => {
    head.addEventListener("click", () => {
      const open = head.closest("[data-book]").classList.toggle("open");
      const button = head.querySelector(".toggle");
      button.setAttribute("aria-expanded", String(open));
      button.textContent = open ? "收起章节" : "展开章节";
    });
  });

  const simpleCard = (title, meta, note, links) => `
    <div class="info-card reveal">
      ${meta ? `<span class="meta">${esc(meta)}</span>` : ""}
      <h4>${esc(title)}</h4>
      ${note ? `<p>${esc(note)}</p>` : ""}
      ${links ? `<div class="links">${links}</div>` : ""}
    </div>`;

  const resourceLinks = (links = []) => links.map((link) => extLink(link.url, link.label)).join("");
  $("#free-books").innerHTML = L.freeBooks.map((b) =>
    simpleCard(b.title, b.org, b.note, extLink(b.url, b.label) + resourceLinks(b.extra))).join("");
  $("#books").innerHTML = L.books.map((b) =>
    simpleCard(b.title, b.author, b.note, resourceLinks(b.extra))).join("");
  $("#courses").innerHTML = L.courses.map((c) =>
    simpleCard(c.title, c.org, c.note,
      extLink(c.url, c.label || "课程主页") + resourceLinks(c.extra))).join("");
  $("#zh-media").innerHTML = L.zhMedia.map((m) =>
    simpleCard(m.title, "中文", m.note, extLink(m.url, "前往"))).join("");
  $("#opensource").innerHTML = L.opensource.map((o) =>
    simpleCard(o.name, o.kind, o.desc,
      [extLink(o.url, "官网/文档")].concat(o.repo ? [extLink(o.repo, "GitHub")] : []).join(""))).join("");
  $("#references").innerHTML = L.references.map((r) => `<li>${esc(r)}</li>`).join("");
  $("#community").innerHTML = L.community.map((c) =>
    simpleCard(c.name, "社区", c.note, c.url ? extLink(c.url, "前往") : null)).join("");
  $("#competitions").innerHTML = L.competitions.map((c) => typeof c === "string"
    ? `<li>${esc(c)}</li>`
    : `<li>${extLink(c.url, c.name)} · ${esc(c.note)}</li>`).join("");

  /* ================= 学理 · 政策法规 ================= */
  $("#policy-timeline").innerHTML = L.policy.map((p) => `
    <div class="tl-item reveal">
      <div class="tl-body">
        <span class="tl-date">${esc(p.date)}</span>
        <h4>${esc(p.title)}<span class="pill">${esc(p.tag)}</span></h4>
        <p>${esc(p.desc)}</p>
        ${p.link ? `<p>${extLink(p.link, "官方原文 ↗")}</p>` : ""}
      </div>
    </div>`).join("");
  $("#license-card").innerHTML = `
    <h4>${esc(L.license.title)}</h4>
    <p>${esc(L.license.desc)}</p>
    <p style="margin-top:10px">${extLink(L.license.link, L.license.linkLabel + " ↗")}</p>`;

  /* ================= 造物 · 模拟实践 ================= */
  $("#sims").innerHTML = B.sims.map((s) => `
    <div class="info-card reveal">
      <span class="meta">${esc(s.kind)} · ${esc(s.price)}</span>
      <h4>${esc(s.name)}</h4>
      <p>${esc(s.desc)}</p>
      <div class="links">${extLink(s.url, "获取")}</div>
    </div>`).join("");

  $("#roadmap").innerHTML = B.roadmap.map((p) => `
    <div class="phase reveal">
      <div class="phase-side">
        <div class="ph">${esc(p.phase)}</div>
        <div class="wk">${esc(p.weeks)}</div>
        <span class="bd">预算 ${esc(p.budget)}</span>
      </div>
      <div class="phase-body">
        <h4>${esc(p.title)}</h4>
        <p class="goal">${esc(p.goal)}</p>
        <ul>${p.tasks.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
        <p class="pass">${esc(p.pass)}</p>
      </div>
    </div>`).join("");

  $("#budget-table").innerHTML = B.budgetTable.map((r) =>
    `<tr><td>${esc(r[0])}</td><td>${esc(r[1])} 元</td></tr>`).join("");
  $("#budget-note").textContent = B.budgetNote;

  /* ================= 造物 · 手工创作 ================= */
  $("#fpv-guide").innerHTML = `
    <h4>${esc(B.fpvGuide.title)}</h4>
    <p>${esc(B.fpvGuide.intro)}</p>
    <div class="craft-steps">
      ${B.fpvGuide.steps.map((s, i) => `<div class="craft-step"><b>${i + 1}. ${esc(s.name)}</b><p>${esc(s.detail)}</p></div>`).join("")}
    </div>
    ${extLink(B.fpvGuide.source || B.fpvGuide.bilibili, B.fpvGuide.sourceLabel || "视频教程")}`;
  $("#supply-chain").innerHTML = B.supplyChain.map((s) =>
    simpleCard(s.name, s.kind, s.note, s.url ? extLink(s.url, "官网") : null)).join("");
  $("#firmware").innerHTML = B.firmware.map((f) =>
    simpleCard(f.name, "开源飞控", f.desc, [extLink(f.repo, "GitHub"), extLink(f.doc, "文档")].join(""))).join("");

  /* ================= 观业 · 公司图鉴 ================= */
  const creditLine = (img) =>
    img ? `<div class="credit">图源：${extLink(img.source, img.license.length > 26 ? "来源页面" : esc(img.license))} · ${esc(img.license)}</div>` : "";

  $("#companies").innerHTML = I.companies.map((c) => `
    <article class="company-card reveal">
      <div class="company-img">
        ${c.img
          ? `<img src="${esc(c.img.src)}" alt="${esc(c.name)}" loading="lazy">${creditLine(c.img)}`
          : `<div class="img-placeholder"><b>${esc(c.name.slice(0, 2))}</b><span>IMAGE PENDING · 图片待补充</span></div>`}
      </div>
      <div class="company-body">
        <h3>${esc(c.name)}</h3>
        <div class="company-badges">
          <span class="badge country">${esc(c.country)}</span>
          <span class="badge status">${esc(c.status)}</span>
          <span class="badge route">${esc(c.route)}</span>
        </div>
        <p class="company-products">主要机型：${esc(c.products)}</p>
        <div class="spec-grid">
          <div>座位<b>${esc(c.specs.seats)}</b></div>
          <div>航程<b>${esc(c.specs.range)}</b></div>
          <div>速度<b>${esc(c.specs.speed)}</b></div>
          <div>售价<b>${esc(c.specs.price)}</b></div>
        </div>
        <p class="feat"><b>特点 ｜</b>${esc(c.features)}</p>
        <p class="limit"><b>局限 ｜</b>${esc(c.limits)}</p>
        <span class="company-link">${extLink(c.link, "机型资料")}
          ${c.news ? " · " + extLink(c.news, "厂商公告") : ""}</span>
      </div>
    </article>`).join("");

  /* ================= 观业 · 失败案例馆 ================= */
  $("#failures").innerHTML = `<div class="failure-grid">${I.failures.map((f) => `
    <article class="failure-card reveal">
      <div class="failure-img">
        ${f.img ? `<img src="${esc(f.img.src)}" alt="${esc(f.name)}" loading="lazy">` : `<div class="img-placeholder"><b>✕</b><span>NO SURVIVING IMAGE</span></div>`}
      </div>
      <div class="failure-body">
        <h3>${esc(f.name)}</h3>
        <p class="sub">${esc(f.country)} · ${esc(f.years)}</p>
        <p class="row"><b>技术路线</b> ｜ ${esc(f.route)}</p>
        <p class="row"><b>融资</b> ｜ ${esc(f.funding)}</p>
        <p class="story">${esc(f.story)}${f.source ? " " + extLink(f.source, "公司公告") : ""}</p>
        <p class="lessons-label">教训</p>
        <ul>${f.lessons.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        ${f.img ? `<p class="failure-credit">图源：${extLink(f.img.source, "Wikimedia Commons")} · ${esc(f.img.license)}</p>` : ""}
      </div>
    </article>`).join("")}</div>`;

  /* ================= 观业 · 大佬名录 ================= */
  const initials = (name) => {
    if (/[一-龥]/.test(name)) return name.slice(-2);
    return name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  };
  $("#people").innerHTML = I.people.map((p) => `
    <article class="person-card reveal">
      <div class="person-img">
        ${p.img
          ? `<img src="${esc(p.img.src)}" alt="${esc(p.name)}" loading="lazy"><div class="credit">${extLink(p.img.source, "图源")} · ${esc(p.img.license)}</div>`
          : `<div class="avatar"><span>${esc(initials(p.name))}</span></div>`}
      </div>
      <div class="person-body">
        <h3>${esc(p.name)}</h3>
        <p class="org">${esc(p.org)}</p>
        <p class="bio">${esc(p.bio)}</p>
        <span class="x-link">${extLink(p.x.url, "人物资料")}</span>
        <span class="x-note">${esc(p.x.note)}</span>
      </div>
    </article>`).join("");

  /* ================= 飞行 · 展会 / 体验 ================= */
  const todayInChina = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Shanghai", year: "numeric", month: "2-digit", day: "2-digit"
  }).format(new Date());
  const eventDate = (event) => {
    if (!event.start || !event.end) return event.date || "日期待定";
    const status = event.end < todayInChina ? "展期已过" : (event.start > todayInChina ? "即将举办" : "展期内");
    return `${status} · ${event.start} 至 ${event.end}`;
  };
  const orderedEvents = [...F.events].sort((a, b) => {
    if (!a.start || !b.start) return Number(!a.start) - Number(!b.start);
    const aPast = a.end < todayInChina;
    const bPast = b.end < todayInChina;
    if (aPast !== bPast) return aPast ? 1 : -1;
    return aPast ? b.end.localeCompare(a.end) : a.start.localeCompare(b.start);
  });
  $("#events").innerHTML = orderedEvents.map((e) => `
    <div class="info-card reveal" ${e.end >= todayInChina ? 'style="border-top:4px solid var(--sand)"' : ""}>
      <span class="meta">${esc(eventDate(e))} · ${esc(e.distance)}</span>
      <h4>${esc(e.name)}</h4>
      <p><b style="color:var(--deep-2)">${esc(e.location)}</b><br>${esc(e.desc)}</p>
      <div class="links">${extLink(e.url, "官网")}</div>
    </div>`).join("");
  $("#experiences").innerHTML = F.experiences.map((e) => `
    <div class="info-card reveal">
      <span class="meta">${esc(e.where)} · ${esc(e.price)}</span>
      <h4>${esc(e.name)}</h4>
      <p>${esc(e.desc)}</p>
      ${e.url ? `<div class="links">${e.url.startsWith("#") ? `<a href="${e.url}">站内前往</a>` : extLink(e.url, "官方渠道")}</div>` : ""}
    </div>`).join("");

  /* ================= 交互：子标签 ================= */
  const flightStage = $("#flight-stage");
  const fullscreen = $("#flight-fullscreen");
  const flightWindow = $("#fly-sword .flight-actions a");
  fullscreen.hidden = !document.fullscreenEnabled;
  fullscreen.addEventListener("click", () => {
    flightStage.requestFullscreen().catch(() => flightWindow.focus());
  });
  document.querySelectorAll(".tabs").forEach((box) => {
    const sec = box.dataset.tabs;
    box.addEventListener("click", (ev) => {
      const btn = ev.target.closest(".tab");
      if (!btn) return;
      box.querySelectorAll(".tab").forEach((t) => t.classList.toggle("active", t === btn));
      document.querySelectorAll(`[data-panel^="${sec}-"]`).forEach((p) =>
        p.classList.toggle("active", p.dataset.panel === `${sec}-${btn.dataset.tab}`));
      if (sec === "fly") {
        if (btn.dataset.tab === "sword") {
          if (!flightStage.firstElementChild) flightStage.append($("#flight-player").content.cloneNode(true));
        } else {
          flightStage.replaceChildren();
          if (location.hash === "#fly-sword") history.replaceState(null, "", "#fly-" + btn.dataset.tab);
        }
      }
      requestAnimationFrame(observeAll);
    });
  });

  function openLinkedTab() {
    const panel = Array.from(document.querySelectorAll("[data-panel]"))
      .find((item) => item.dataset.panel === location.hash.slice(1));
    if (!panel) return;
    const section = panel.closest("section");
    const tab = Array.from(section.querySelectorAll("[data-tab]"))
      .find((button) => section.id + "-" + button.dataset.tab === panel.dataset.panel);
    if (tab) {
      tab.click();
      (panel.id === "fly-sword" ? panel : section).scrollIntoView();
    }
  }
  window.addEventListener("hashchange", openLinkedTab);
  if (location.hash) requestAnimationFrame(openLinkedTab);

  /* ================= 交互：吸顶导航 ================= */
  const nav = $("#nav");
  const navLinks = $("#nav-links");
  addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 30), { passive: true });
  $("#nav-toggle").addEventListener("click", () => navLinks.classList.toggle("open"));
  navLinks.addEventListener("click", (e) => { if (e.target.closest("a")) navLinks.classList.remove("open"); });

  /* 滚动高亮当前板块 */
  const secs = [...document.querySelectorAll("section[id]")];
  const spy = new IntersectionObserver((ents) => {
    ents.forEach((en) => {
      if (!en.isIntersecting) return;
      navLinks.querySelectorAll("a").forEach((a) =>
        a.classList.toggle("active", a.dataset.sec === en.target.id));
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  secs.forEach((s) => spy.observe(s));

  /* ================= 交互：滚动渐显 + 能量条动画 ================= */
  const io = new IntersectionObserver((ents) => {
    ents.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("in");
      en.target.querySelectorAll(".energy-bar").forEach((b) => (b.style.width = b.dataset.w + "%"));
      io.unobserve(en.target);
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  function observeAll() {
    document.querySelectorAll(".reveal:not(.in)").forEach((el) => io.observe(el));
  }
  observeAll();
})();
