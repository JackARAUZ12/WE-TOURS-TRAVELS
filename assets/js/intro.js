/* Bienvenida: animación del logotipo + elección de idioma (una vez por sesión). */
(function () {
  "use strict";
  const root = document.documentElement;
  const el = document.getElementById("intro");
  if (!el) return;
  if (!root.classList.contains("intro-on")) { el.remove(); return; }

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const timers = [];
  const later = (fn, ms) => timers.push(setTimeout(fn, reduce ? 0 : ms));
  const langs = Array.from(el.querySelectorAll(".intro__lang"));
  let chosen = false;

  // idioma sugerido: el que ya usa la página (URL, elección anterior o navegador)
  const cur = (window.WE_APP && window.WE_APP.lang()) || "es";
  langs.forEach(b => b.classList.toggle("is-suggested", b.dataset.lang === cur));

  function showChoice() {
    if (el.classList.contains("is-choose")) return;
    timers.forEach(clearTimeout);
    el.classList.add("is-played", "is-choose");
    const b = langs.find(x => x.dataset.lang === cur) || langs[0];
    setTimeout(() => b.focus({ preventScroll: true }), reduce ? 0 : 450);
  }

  function choose(l) {
    if (chosen) return;
    chosen = true;
    try { sessionStorage.setItem("we-intro", "1"); } catch (e) {}
    if (window.WE_APP) window.WE_APP.setLang(l);
    el.classList.add("is-leaving");
    const done = () => {
      root.classList.remove("intro-on");
      el.remove();
      const main = document.getElementById("main");
      if (main) main.focus({ preventScroll: true });
    };
    if (reduce) done(); else setTimeout(done, 1000);
  }

  // línea de tiempo (las fases visuales están en CSS; aquí solo se encadenan)
  requestAnimationFrame(() => el.classList.add("is-go"));
  el.setAttribute("tabindex", "-1"); el.focus({ preventScroll: true });
  later(showChoice, 3500);

  langs.forEach(b => b.addEventListener("click", () => choose(b.dataset.lang)));
  el.querySelector(".intro__skip").addEventListener("click", () => {
    if (el.classList.contains("is-choose")) choose(cur); else showChoice();
  });
  el.addEventListener("keydown", e => {
    if (e.key === "Escape") { e.preventDefault(); el.classList.contains("is-choose") ? choose(cur) : showChoice(); }
    if (e.key === "Tab") { // foco dentro del diálogo
      const f = Array.from(el.querySelectorAll("button")).filter(x => x.offsetParent !== null);
      const i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    }
    if ((e.key === "ArrowLeft" || e.key === "ArrowRight") && el.classList.contains("is-choose")) {
      const i = langs.indexOf(document.activeElement);
      if (i > -1) { e.preventDefault(); langs[(i + 1) % langs.length].focus(); }
    }
  });
})();
