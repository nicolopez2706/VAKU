/* =========================================================
   VAKU Estudio · Edición Navidad
   Nieve, guirnalda de luces, moño en la portada y sección de
   regalo con el código de la planilla. Se prende y apaga desde
   config.js (navidad.activa / navidad.hasta).
   ========================================================= */
(() => {
  "use strict";

  const CFG = (window.VAKU_CONFIG || {}).navidad || {};
  const root = document.documentElement;

  function isOn() {
    const q = new URLSearchParams(location.search).get("navidad");
    if (q === "0") return false;
    if (q === "1") return true;
    if (!CFG.activa) return false;
    if (CFG.hasta) {
      const end = new Date(CFG.hasta + "T23:59:59");
      if (!isNaN(end) && new Date() > end) return false;
    }
    return true;
  }
  if (!isOn()) return;
  root.classList.add("xmas");

  const CODE = String(CFG.codigo || "").trim().toUpperCase();
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const SNOW_KEY = "vaku-nieve";
  const $ = (s, el = document) => el.querySelector(s);

  const BOW = `
    <svg class="xmas-bow" viewBox="0 0 240 170" aria-hidden="true">
      <path pathLength="1" d="M120 70 C 92 26, 40 2, 22 26 C 6 48, 40 78, 120 72"/>
      <path pathLength="1" d="M120 70 C 148 26, 200 2, 218 26 C 234 48, 200 78, 120 72"/>
      <path pathLength="1" d="M118 74 C 104 100, 90 128, 62 160 M 62 160 C 74 150, 84 146, 94 146"/>
      <path pathLength="1" d="M122 74 C 138 104, 160 126, 200 150 M 200 150 C 196 140, 198 130, 204 122"/>
      <ellipse cx="120" cy="72" rx="9" ry="7"/>
    </svg>`;

  // Este script va justo antes de app.js, así lo agregado acá ya
  // existe cuando app.js activa animaciones y botones.
  (() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", "#8e1d24");
    document.head.insertAdjacentHTML("beforeend", '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Caveat:wght@500;600&display=swap" />');
    decorateHero();
    decorateCollection();
    addGarland();
    addGiftSection();
    addFooterGreeting();
    initSnow();
    window.addEventListener("vaku:data", fillGift);
    if (window.VAKU && window.VAKU.ready) fillGift();
  })();

  /* ---------------- portada ---------------- */
  function decorateHero() {
    const eyebrow = $(".hero .eyebrow");
    if (eyebrow) eyebrow.textContent = "Edición Navidad · Regalá diseño hecho a mano";
    const main = $(".hero__img--main");
    if (main) main.insertAdjacentHTML("beforeend", `<span class="xmas-ribbon" aria-hidden="true"></span>${BOW}`);
    const tp = $(".hero__badge textPath");
    if (tp) tp.textContent = "FELICES FIESTAS · REGALÁ DISEÑO · VAKU ·";
    const star = $(".hero__badge-star");
    if (star) star.textContent = "❄";
  }

  /* ---------------- colección y elementos ---------------- */
  function decorateCollection() {
    const h = $("#coleccion h2");
    if (h) h.insertAdjacentHTML("beforeend", ` <span class="xmas-holly" aria-hidden="true"></span>`);
    const sub = $("#coleccion .eyebrow");
    if (sub) sub.textContent = "Ideas para regalar";
    document.querySelectorAll(".element").forEach((el) => el.insertAdjacentHTML("beforeend", `<span class="xmas-element-orn" aria-hidden="true"></span>`));
  }

  /* ---------------- guirnalda de luces ---------------- */
  function addGarland() {
    const announce = $("#announce");
    if (!announce) return;
    const n = 26;
    let bulbs = "";
    for (let i = 0; i < n; i++) {
      const x = ((i + 0.5) / n) * 100;
      const y = 6 + Math.sin((i / n) * Math.PI * 9) * 4 + 4;
      bulbs += `<span class="xmas-bulb b${i % 4}" style="left:${x.toFixed(2)}%;top:${y.toFixed(1)}px;--d:${((i * 0.37) % 2.4).toFixed(2)}s"></span>`;
    }
    announce.insertAdjacentHTML("afterend", `
      <div class="xmas-garland" aria-hidden="true">
        <svg viewBox="0 0 1000 30" preserveAspectRatio="none"><path d="${wire()}"/></svg>
        ${bulbs}
      </div>`);
    function wire() {
      let d = "M0 10";
      for (let i = 0; i <= 100; i++) {
        const x = i * 10;
        const y = 10 + Math.sin((i / 100) * Math.PI * 9) * 4;
        d += ` L${x} ${y.toFixed(1)}`;
      }
      return d;
    }
  }

  /* ---------------- sección de regalo ---------------- */
  function addGiftSection() {
    const ticker = $(".ticker");
    if (!ticker) return;
    ticker.insertAdjacentHTML("afterend", `
      <section class="xmas-gift" id="regalos" aria-labelledby="giftTitle">
        <span class="xmas-gift__ribbon xmas-gift__ribbon--v" aria-hidden="true"></span>
        <span class="xmas-gift__ribbon xmas-gift__ribbon--h" aria-hidden="true"></span>
        <div class="xmas-gift__bow">${BOW}</div>
        <div class="xmas-gift__grid">
          <div class="xmas-stamp reveal">
            <div class="xmas-stamp__inner">
              <p class="eyebrow">Edición Navidad</p>
              <h2 id="giftTitle">Estas fiestas regalá diseño <em>y sumá un detalle especial</em></h2>
              <div class="xmas-code" id="giftCode" hidden>
                <p class="xmas-code__label">Usá el código de regalo:</p>
                <button type="button" class="xmas-code__value" id="giftCopy" aria-label="Copiar el código ${CODE}">${CODE}</button>
                <svg class="xmas-code__wave" viewBox="0 0 300 16" aria-hidden="true"><path pathLength="1" d="M4 9 C 40 2, 70 2, 100 9 S 160 16, 200 9 S 260 2, 296 8"/></svg>
                <p class="xmas-code__terms" id="giftTerms"></p>
                <p class="xmas-code__until" id="giftUntil"></p>
              </div>
              <p class="xmas-gift__alt" id="giftAlt">Cada pieza es única, como la persona que la recibe. Elegí su elemento y nosotros la dejamos lista para regalar.</p>
              <div class="xmas-gift__ctas">
                <button type="button" class="btn btn--red magnetic" id="giftUse" hidden>Usar el código</button>
                <a href="#coleccion" class="btn btn--ghost magnetic">Ver collares</a>
              </div>
            </div>
          </div>
          <div class="xmas-gift__media">
            <figure class="xmas-gift__photo xmas-gift__photo--back" aria-hidden="true">
              <img src="img/regalo-caja.webp" alt="" loading="lazy" width="900" height="900" />
            </figure>
            <figure class="xmas-gift__photo">
              <img src="img/regalo-para.webp" alt="Cajita de regalo VAKU con moño rojo y etiqueta PARA para escribir el nombre" loading="lazy" width="900" height="900" />
              <figcaption>Listo para regalar ✦</figcaption>
              <label class="xmas-tag">
                <span class="xmas-tag__para">Para</span>
                <input type="text" id="giftName" maxlength="18" autocomplete="off" spellcheck="false" placeholder="su nombre" aria-label="Probá escribir el nombre de quien recibe el regalo" />
              </label>
            </figure>
            <p class="xmas-gift__tagnote">Cada cajita trae su etiqueta <strong>PARA</strong>, para que escribas el nombre de esa persona ❤️</p>
          </div>
        </div>
      </section>`);

    const sec = $("#regalos");
    if (reduceMotion || !("IntersectionObserver" in window)) sec.classList.add("is-in");
    else {
      const io = new IntersectionObserver((es) => {
        if (es.some((e) => e.isIntersecting)) { sec.classList.add("is-in"); io.disconnect(); }
      }, { threshold: 0.2 });
      io.observe(sec);
    }

    const name = $("#giftName");
    try { name.value = localStorage.getItem("vaku-para") || ""; } catch (_) { /* nada */ }
    name.addEventListener("input", () => {
      try { localStorage.setItem("vaku-para", name.value); } catch (_) { /* nada */ }
    });

    $("#giftCopy").addEventListener("click", useCode);
    $("#giftUse").addEventListener("click", useCode);
  }

  function promo() {
    const V = window.VAKU;
    if (!V || !CODE) return null;
    const c = V.codes().find((x) => x.code === CODE);
    if (!c || !c.active) return null;
    if (c.until && c.until < new Date()) return null;
    return c;
  }

  function fillGift() {
    const c = promo();
    const box = $("#giftCode");
    if (!box) return;
    box.hidden = !c;
    $("#giftUse").hidden = !c;
    $("#giftAlt").hidden = !!c;
    if (!c) return;
    const money = window.VAKU.money;
    const off = c.type === "amount" ? `${money(c.value)} OFF` : `${c.value}% OFF`;
    $("#giftTerms").innerHTML = c.min
      ? `Compra mínima ${money(c.min)}<br />y obtené <strong>${off}</strong>`
      : `Obtené <strong>${off}</strong> en tu compra`;
    $("#giftUntil").textContent = c.until
      ? `Válido hasta el ${c.until.toLocaleDateString("es-AR", { day: "numeric", month: "long" })}`
      : "";
  }

  async function useCode() {
    const c = promo();
    if (!c) return;
    try { await navigator.clipboard.writeText(c.code); } catch (_) { /* sin portapapeles */ }
    window.VAKU.applyCode(c.code);
    window.VAKU.toast(`Código ${c.code} copiado y guardado en tu carrito 🎁`);
    const btn = $("#giftCopy");
    btn.classList.remove("is-copied"); void btn.offsetWidth; btn.classList.add("is-copied");
  }

  /* ---------------- pie ---------------- */
  function addFooterGreeting() {
    const top = $(".footer__top");
    if (top) top.insertAdjacentHTML("afterend", `<p class="xmas-footer">✦ Felices fiestas · Gracias por elegir lo hecho a mano ✦</p>`);
  }

  /* ---------------- nieve ---------------- */
  function initSnow() {
    const btn = document.createElement("button");
    btn.className = "xmas-snowbtn";
    btn.type = "button";
    btn.innerHTML = `<span aria-hidden="true">❄</span>`;
    document.body.appendChild(btn);

    const canvas = document.createElement("canvas");
    canvas.className = "xmas-snow";
    canvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d");

    let on = localStorage.getItem(SNOW_KEY) !== "off" && !reduceMotion;
    let flakes = [], w = 0, h = 0, dpr = 1, raf = 0, last = 0, wind = 0, lastY = window.scrollY;

    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const target = Math.round(Math.min(140, (w * h) / 9000));
      while (flakes.length < target) flakes.push(flake(true));
      flakes.length = target;
    }
    function flake(anywhere) {
      const r = Math.random() ** 2 * 2.6 + 0.8;
      return {
        x: Math.random() * w,
        y: anywhere ? Math.random() * h : -10,
        r,
        vy: 0.35 + r * 0.32 + Math.random() * 0.3,
        sway: Math.random() * Math.PI * 2,
        swaySpeed: 0.008 + Math.random() * 0.014,
        a: 0.45 + Math.random() * 0.45,
      };
    }
    function frame(t) {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(3, (t - last) / 16.7 || 1);
      last = t;
      // el scroll empuja la nieve un poquito
      const y = window.scrollY;
      wind += ((lastY - y) * 0.04 - wind) * 0.08;
      lastY = y;
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.sway += f.swaySpeed * dt;
        f.y += (f.vy + wind * 0.3 * f.r * 0.4) * dt;
        f.x += (Math.sin(f.sway) * 0.4 + 0.15) * dt;
        if (f.y > h + 10 || f.y < -20) Object.assign(f, flake(false), f.y < -20 ? { y: h + 5 } : {});
        if (f.x > w + 10) f.x = -10; else if (f.x < -10) f.x = w + 10;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${f.a})`;
        ctx.shadowColor = "rgba(120,100,90,.35)";
        ctx.shadowBlur = 2;
        ctx.fill();
      }
    }
    function start() { if (!raf) { size(); last = performance.now(); raf = requestAnimationFrame(frame); } }
    function stop() { cancelAnimationFrame(raf); raf = 0; ctx.clearRect(0, 0, w, h); }
    function apply() {
      btn.classList.toggle("is-off", !on);
      btn.setAttribute("aria-label", on ? "Apagar la nieve" : "Prender la nieve");
      btn.title = on ? "Apagar la nieve" : "Prender la nieve";
      canvas.style.opacity = on ? "1" : "0";
      on ? start() : stop();
    }
    btn.addEventListener("click", () => {
      on = !on;
      try { localStorage.setItem(SNOW_KEY, on ? "on" : "off"); } catch (_) { /* nada */ }
      apply();
    });
    window.addEventListener("resize", () => { if (raf) size(); });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else if (on) start();
    });
    apply();
  }
})();
