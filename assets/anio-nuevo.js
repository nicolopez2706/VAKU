/* =========================================================
   VAKU Estudio · Edición Año Nuevo
   Fuegos artificiales, "2027" con un HALO de verdad como cero,
   cuenta regresiva, cupón de la planilla y energía para el año.
   Se prende y apaga desde config.js (anioNuevo.activa / hasta).
   Para probarla: ?anionuevo=1 la fuerza, ?anionuevo=0 la oculta.
   ========================================================= */
(() => {
  "use strict";

  const CFG = (window.VAKU_CONFIG || {}).anioNuevo || {};
  const root = document.documentElement;

  function isOn() {
    const q = new URLSearchParams(location.search).get("anionuevo");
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
  root.classList.add("ny");

  const CODE = String(CFG.codigo || "").trim().toUpperCase();
  const MIDNIGHT = new Date("2027-01-01T00:00:00-03:00"); // hora argentina
  const isNewYear = () => Date.now() >= MIDNIGHT.getTime();
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const RED = "#c9202b", GOLD = "#e3bd66";
  const $ = (s, el = document) => el.querySelector(s);

  const ENERGIES = [
    { el: "Fuego", img: "sun", w: 422, piece: "SUN", wish: "Animarme", text: "Para encender eso que venís postergando. El fuego transforma, crea y vuelve a empezar." },
    { el: "Agua", img: "bluestar", w: 337, piece: "BLUE STAR", wish: "Fluir", text: "Para adaptarte sin perder tu esencia y dejar que el año encuentre su cauce." },
    { el: "Aire", img: "halo4", w: 221, piece: "HALO 4", wish: "Moverme", text: "Para cambiar sin miedo, viajar con menos peso y no quedarte en el mismo lugar." },
    { el: "Tierra", img: "spring", w: 350, piece: "SPRING", wish: "Echar raíces", text: "Para volver a lo esencial y hacer crecer lo que ya empezaste." },
  ];

  /* ---------------- fuego artificial dibujado (SVG) ---------------- */
  // Trazos finos en las puntas, como los de las historias de VAKU
  function burst(cls, seed, rays = 30) {
    let s = seed;
    const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    let out = "";
    for (let i = 0; i < rays; i++) {
      const a = (i / rays) * Math.PI * 2 + (rnd() - 0.5) * 0.12;
      const r0 = 9 + rnd() * 16, r1 = 52 + rnd() * 44, w = 0.9 + rnd() * 0.8;
      const c = Math.cos(a), n = Math.sin(a), m = r0 + (r1 - r0) * 0.6;
      const pt = (r, o) => `${(c * r - n * o).toFixed(1)} ${(n * r + c * o).toFixed(1)}`;
      const color = i % 5 < 3 ? RED : GOLD;
      out += `<path d="M${pt(r0, 0)}Q${pt(m, w)} ${pt(r1, 0)}Q${pt(m, -w)} ${pt(r0, 0)}Z" fill="${color}"/>`;
      if (i % 3 === 0) {
        const d = r1 + 5 + rnd() * 6;
        out += `<circle cx="${(Math.cos(a + 0.1) * d).toFixed(1)}" cy="${(Math.sin(a + 0.1) * d).toFixed(1)}" r="1.7" fill="${i % 2 ? RED : GOLD}"/>`;
      }
    }
    return `<svg class="ny-burst ${cls}" viewBox="-110 -110 220 220" aria-hidden="true"><g>${out}</g></svg>`;
  }

  // Este script va justo antes de app.js: lo que se agrega acá ya existe
  // cuando app.js activa animaciones y botones.
  $('meta[name="theme-color"]')?.setAttribute("content", "#6b2a12");
  decorateHero();
  addYearSection();
  decorateCollection();
  $(".footer__top")?.insertAdjacentHTML("afterend", `<p class="ny-footer">Feliz 2027. Gracias por elegir lo hecho a mano.</p>`);
  const sky = initSky();
  startCountdown();
  window.addEventListener("vaku:data", fillSale);

  /* ---------------- portada ---------------- */
  function decorateHero() {
    const eyebrow = $(".hero .eyebrow");
    if (eyebrow) eyebrow.textContent = "Edición Año Nuevo";
    const lead = $(".hero__lead");
    if (lead) lead.textContent = "Una nueva energía para empezar tu año. Piezas únicas de arcilla, modeladas a mano para quien quiera decir algo sin palabras.";
    $("#heroMedia")?.insertAdjacentHTML("afterbegin", burst("ny-burst--h1", 11, 34) + burst("ny-burst--h2", 29, 26));
    const tp = $(".hero__badge textPath");
    if (tp) tp.textContent = "FELIZ AÑO NUEVO · FELIZ 2027 · VAKU ·";
  }

  /* ---------------- colección ---------------- */
  function decorateCollection() {
    const sub = $("#coleccion .eyebrow");
    if (sub) sub.textContent = "Para empezar el 2027";
    // Un fuego artificial asoma detrás de algunas fotos
    const grid = $("#grid");
    if (!grid) return;
    const paint = () => grid.querySelectorAll(".card:not(.card--skeleton)").forEach((c, i) => {
      if (i % 3 === 1 || c.querySelector(".ny-burst")) return;
      c.insertAdjacentHTML("afterbegin", burst(`ny-burst--card ${i % 2 ? "is-left" : ""}`, 40 + i * 7, 24));
    });
    new MutationObserver(paint).observe(grid, { childList: true });
  }

  /* ---------------- sección 2027 ---------------- */
  function addYearSection() {
    const ticker = $(".ticker");
    if (!ticker) return;
    ticker.insertAdjacentHTML("afterend", `
      <section class="ny-year" id="anio-nuevo" aria-labelledby="nyTitle">
        ${burst("ny-burst--y1", 7, 36)}${burst("ny-burst--y2", 19, 26)}${burst("ny-burst--y3", 53, 30)}
        <div class="ny-digits" role="img" aria-label="2027, con un collar HALO de cerámica como cero">
          <span>2</span><span class="ny-zero"><img src="img/anio-halo1.webp" alt="" width="269" height="900" /></span><span>2</span><span>7</span>
        </div>
        <h2 id="nyTitle" class="reveal">Una nueva energía <em>para empezar tu año</em></h2>
        <div class="ny-count" id="nyCount" role="timer" aria-label="Cuenta regresiva para el 2027">
          <div><b data-u="d">0</b><span>días</span></div><div><b data-u="h">00</b><span>horas</span></div><div><b data-u="m">00</b><span>min</span></div><div><b data-u="s">00</b><span>seg</span></div>
        </div>

        <div class="ny-sale reveal" id="nySale" hidden>
          <p class="ny-sale__name">New Year Sale</p>
          <p class="ny-sale__off" id="nyOff"></p>
          <p class="ny-sale__where" id="nyWhere"></p>
          <div class="ny-sale__code">
            <span>Usá el cupón</span>
            <button type="button" id="nyCopy" aria-label="Copiar y aplicar el cupón ${CODE}">${CODE}</button>
          </div>
          <div class="ny-sale__ctas">
            <button type="button" class="btn btn--light magnetic" id="nyUse">Aplicar a mi carrito</button>
            <a href="#coleccion" class="btn ny-btn-line magnetic">Ver collares</a>
          </div>
          <p class="ny-sale__until" id="nyUntil"></p>
        </div>
      </section>

      <section class="ny-energy" id="energia" aria-labelledby="energyTitle">
        <div class="section-head section-head--center">
          <h2 class="reveal" id="energyTitle">¿Qué querés <em>para tu 2027?</em></h2>
          <p class="ny-energy__lead reveal">Tocá una pieza y encontrá el elemento que te acompaña este año.</p>
        </div>
        <div class="ny-hang" id="nyHang">
          ${ENERGIES.map((e, i) => `
          <button type="button" class="ny-piece" data-i="${i}" aria-pressed="false" style="--i:${i}">
            ${burst("ny-burst--piece", 61 + i * 13, 30)}
            <img src="img/anio-${e.img}.webp" alt="Collar ${e.piece}" loading="lazy" width="${e.w}" height="900" />
            <span>${e.wish}</span>
          </button>`).join("")}
        </div>
        <div class="ny-answer" id="nyAnswer" aria-live="polite"></div>
      </section>`);

    $("#nyCopy").addEventListener("click", useCode);
    $("#nyUse").addEventListener("click", useCode);
    $("#nyHang").addEventListener("click", (e) => {
      const b = e.target.closest(".ny-piece");
      if (b) choose(+b.dataset.i, b);
    });
    $("#nyAnswer").addEventListener("click", (e) => {
      const b = e.target.closest("button[data-el]");
      if (b && window.VAKU) window.VAKU.showElement(b.dataset.el);
    });
  }

  function choose(i, btn) {
    const e = ENERGIES[i];
    document.querySelectorAll(".ny-piece").forEach((p) => {
      const on = p === btn;
      p.classList.toggle("is-on", on);
      p.setAttribute("aria-pressed", String(on));
    });
    $("#nyHang").classList.add("has-pick");
    $("#nyAnswer").innerHTML = `<div><h3>Tu elemento es ${e.el}</h3><p>${e.text}</p><button type="button" class="btn ny-btn" data-el="${e.el}">Ver collares de ${e.el}</button></div>`;
    // en el celular la respuesta puede quedar más abajo de la pantalla
    const box = $("#nyAnswer"), low = box.getBoundingClientRect().bottom - window.innerHeight;
    if (low > 0) window.scrollBy({ top: low, behavior: reduceMotion ? "auto" : "smooth" });
  }

  /* ---------------- cupón (sale de la planilla) ---------------- */
  function promo() {
    const V = window.VAKU;
    if (!V || !CODE || V.paused()) return null;
    const c = V.codes().find((x) => x.code === CODE);
    return c && c.active && !(c.until && c.until < new Date()) ? c : null;
  }
  function fillSale() {
    const c = promo();
    const box = $("#nySale");
    if (!box) return;
    box.hidden = !c;
    if (!c) return;
    const money = window.VAKU.money;
    $("#nyOff").textContent = `${c.type === "amount" ? money(c.value) : c.value + "%"} OFF`;
    $("#nyWhere").textContent = c.min ? `en compras desde ${money(c.min)}` : "en toda la web";
    $("#nyUntil").textContent = c.until ? `Hasta el ${c.until.toLocaleDateString("es-AR", { day: "numeric", month: "long" })}` : "";
  }
  async function useCode() {
    const c = promo();
    if (!c) return fillSale();
    window.VAKU.applyCode(c.code);
    sky.volley(3);
    let copied = true;
    try { await navigator.clipboard.writeText(c.code); } catch (_) { copied = false; }
    window.VAKU.toast(`Cupón ${c.code} aplicado a tu carrito${copied ? " y copiado" : ""}`);
  }

  /* ---------------- cuenta regresiva ---------------- */
  function startCountdown() {
    const box = $("#nyCount");
    if (!box) return;
    const cells = {};
    box.querySelectorAll("b").forEach((b) => { cells[b.dataset.u] = b; });
    let timer = 0;
    function tick() {
      const left = Math.floor((MIDNIGHT.getTime() - Date.now()) / 1000);
      if (left <= 0) {
        clearInterval(timer);
        const wasCounting = box.dataset.live === "1";
        box.removeAttribute("role");
        box.removeAttribute("aria-label");
        box.classList.add("is-done");
        box.innerHTML = "<p>¡Feliz 2027!</p>";
        if (wasCounting) sky.volley(9);
        return;
      }
      box.dataset.live = "1";
      const pad = (n) => String(n).padStart(2, "0");
      const v = { d: String(Math.floor(left / 86400)), h: pad(Math.floor(left / 3600) % 24), m: pad(Math.floor(left / 60) % 60), s: pad(left % 60) };
      Object.keys(v).forEach((k) => { if (cells[k].textContent !== v[k]) cells[k].textContent = v[k]; });
    }
    timer = setInterval(tick, 1000);
    tick();
  }

  /* ---------------- fuegos artificiales sobre la página ---------------- */
  function initSky() {
    if (reduceMotion) return { volley() {} };
    const canvas = document.createElement("canvas");
    canvas.className = "ny-sky";
    canvas.setAttribute("aria-hidden", "true");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "ny-launch";
    btn.setAttribute("aria-label", "Lanzar fuegos artificiales");
    btn.title = "Lanzar fuegos artificiales";
    btn.innerHTML = `<svg viewBox="-12 -12 24 24" aria-hidden="true">${Array.from({ length: 12 }, (_, i) => `<path d="M0 ${i % 2 ? -4 : -3}V${i % 2 ? -7.5 : -10}" transform="rotate(${i * 30})"/>`).join("")}</svg>`;
    document.body.append(canvas, btn);
    const ctx = canvas.getContext("2d");
    let shows = [], raf = 0, w = 0, h = 0;

    function size() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function launch(x, y, delay) {
      const R = Math.min(w, h) * (0.16 + Math.random() * 0.14), n = 34;
      shows.push({
        x, y, from: h + 20, t0: performance.now() + delay,
        rays: Array.from({ length: n }, (_, i) => ({
          a: (i / n) * Math.PI * 2 + (Math.random() - 0.5) * 0.14,
          r: R * (0.6 + Math.random() * 0.5),
          w: 1.1 + Math.random() * 1.3,
          c: i % 5 < 3 ? RED : GOLD,
          dot: i % 3 === 0,
        })),
      });
      if (!raf) { size(); raf = requestAnimationFrame(frame); }
    }
    function frame(now) {
      ctx.clearRect(0, 0, w, h);
      shows = shows.filter((s) => now - s.t0 < 2700);
      for (const s of shows) {
        const t = now - s.t0;
        if (t < 0) continue;
        if (t < 700) { // sube
          const k = 1 - Math.pow(1 - t / 700, 3);
          const y = s.from + (s.y - s.from) * k;
          ctx.globalAlpha = 0.9;
          ctx.strokeStyle = GOLD; ctx.lineWidth = 2; ctx.lineCap = "round";
          ctx.beginPath(); ctx.moveTo(s.x, y); ctx.lineTo(s.x, y + 46 * (1 - k) + 4); ctx.stroke();
          continue;
        }
        const p = (t - 700) / 2000, k = 1 - Math.pow(1 - Math.min(1, p * 1.6), 4);
        const drop = p * p * 34;
        ctx.globalAlpha = Math.min(1, (1 - p) * 2);
        for (const r of s.rays) {
          const r1 = r.r * k, r0 = r1 * (0.18 + 0.62 * p), m = r0 + (r1 - r0) * 0.6;
          const c = Math.cos(r.a), n = Math.sin(r.a), X = (q, o) => s.x + c * q - n * o, Y = (q, o) => s.y + n * q + c * o + drop;
          ctx.fillStyle = r.c;
          ctx.beginPath();
          ctx.moveTo(X(r0, 0), Y(r0, 0));
          ctx.quadraticCurveTo(X(m, r.w), Y(m, r.w), X(r1, 0), Y(r1, 0));
          ctx.quadraticCurveTo(X(m, -r.w), Y(m, -r.w), X(r0, 0), Y(r0, 0));
          ctx.fill();
          if (r.dot) { ctx.beginPath(); ctx.arc(X(r1 + 9, 0), Y(r1 + 9, 0), 2.1, 0, 7); ctx.fill(); }
        }
      }
      ctx.globalAlpha = 1;
      raf = shows.length ? requestAnimationFrame(frame) : 0;
      if (!raf) ctx.clearRect(0, 0, w, h);
    }
    function volley(n) {
      w = window.innerWidth; h = window.innerHeight;
      for (let i = 0; i < n; i++) launch(w * (0.14 + Math.random() * 0.72), h * (0.16 + Math.random() * 0.42), i * 320);
    }
    btn.addEventListener("click", () => volley(4));
    window.addEventListener("resize", () => { if (raf) size(); });
    // saludo al entrar, después de la pantalla de carga
    window.addEventListener("load", () => setTimeout(() => volley(isNewYear() ? 6 : 3), 1900), { once: true });
    return { volley };
  }
})();
