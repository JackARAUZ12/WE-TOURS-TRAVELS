/* WE Tours & Travels · Plantillas de temporada (festividades alemanas y nicaragüenses)
   - Definiciones compartidas por el sitio y el panel (window.WE_THEMES).
   - Ajustes en la base de datos (tabla settings):
       theme        ""  = diseño normal · "auto" = según la fecha · "<id>" = plantilla fija
       theme_texts  JSON {"<id>": {"es": "...", "de": "..."}} para cambiar el saludo
   - Vista previa sin activar: index.html?tema=<id>  (opcional &msg_es=...&msg_de=...)
   Todo el arte (íconos, guirnaldas, partículas) está dibujado aquí: no usa imágenes de terceros. */
(function () {
  "use strict";

  // ------------------------------------------------------------ fechas
  function easter(y) { // algoritmo anónimo gregoriano (Meeus/Jones/Butcher)
    const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4;
    const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
    const month = Math.floor((h + l - 7 * m + 114) / 31), day = ((h + l - 7 * m + 114) % 31) + 1;
    return new Date(y, month - 1, day);
  }
  const D = (y, m, d) => new Date(y, m - 1, d);
  const add = (dt, n) => new Date(dt.getFullYear(), dt.getMonth(), dt.getDate() + n);
  function advent1(y) { const xmas = D(y, 12, 25); return add(xmas, -((xmas.getDay() || 7)) - 21); }
  function oktoberfest(y) {
    let s = D(y, 9, 16); while (s.getDay() !== 6) s = add(s, 1);
    let e = D(y, 10, 1); while (e.getDay() !== 0) e = add(e, 1);
    if (e < D(y, 10, 3)) e = D(y, 10, 3);
    return [s, e];
  }

  // ------------------------------------------------------------ arte (SVG propio)
  const ICON = {
    tree: `<svg viewBox="0 0 64 64"><path d="M32 6 46 24H39l11 13H41l12 14H11l12-14h-9l11-13h-7z" fill="#1b7a3a"/><path d="M32 6 46 24H39l11 13H41l12 14H32z" fill="#145e2c"/><rect x="28" y="51" width="8" height="8" fill="#7a4a1f"/><path d="m32 1 2.2 4.5 5 .7-3.6 3.5.8 5L32 12.4l-4.4 2.3.8-5-3.6-3.5 5-.7z" fill="#f2c230"/><circle cx="25" cy="31" r="2.6" fill="#e0261c"/><circle cx="38" cy="42" r="2.6" fill="#f2c230"/><circle cx="24" cy="46" r="2.6" fill="#fff"/><circle cx="36" cy="25" r="2.2" fill="#fff"/><circle cx="44" cy="47" r="2.4" fill="#e0261c"/></svg>`,
    bunny: `<svg viewBox="0 0 64 64"><path d="M22 30C16 20 15 6 20 4s9 12 9 24zM42 30c6-10 7-24 2-26s-9 12-9 24z" fill="#fff" stroke="#e7d9e3" stroke-width="1.2"/><path d="M23 27c-3-7-3-16-1-17s5 8 5 16zM41 27c3-7 3-16 1-17s-5 8-5 16z" fill="#f6b3c8"/><ellipse cx="32" cy="42" rx="17" ry="15" fill="#fff" stroke="#e7d9e3" stroke-width="1.2"/><circle cx="25.5" cy="39" r="2.2" fill="#2b2140"/><circle cx="38.5" cy="39" r="2.2" fill="#2b2140"/><circle cx="26.2" cy="38.2" r=".7" fill="#fff"/><circle cx="39.2" cy="38.2" r=".7" fill="#fff"/><path d="M32 44.5c-1.6 0-2.6-1-2.6-1.8 0-.7 1.2-1 2.6-1s2.6.3 2.6 1c0 .8-1 1.8-2.6 1.8z" fill="#f08aa8"/><path d="M32 45v2.5m0 0c-1 1.6-3 1.6-4 .6m4-.6c1 1.6 3 1.6 4 .6" stroke="#2b2140" stroke-width="1" fill="none" stroke-linecap="round"/><ellipse cx="21" cy="46" rx="3.2" ry="2" fill="#f9c9d8"/><ellipse cx="43" cy="46" rx="3.2" ry="2" fill="#f9c9d8"/></svg>`,
    egg: `<svg viewBox="0 0 64 64"><defs><clipPath id="wee"><path d="M32 4C20 4 11 24 11 38c0 13 9 22 21 22s21-9 21-22C53 24 44 4 32 4z"/></clipPath></defs><path d="M32 4C20 4 11 24 11 38c0 13 9 22 21 22s21-9 21-22C53 24 44 4 32 4z" fill="#ffd2e1"/><g clip-path="url(#wee)"><rect x="0" y="28" width="64" height="10" fill="#9ad7f5"/><path d="M0 28l5 5 5-5 5 5 5-5 5 5 5-5 5 5 5-5 5 5 5-5 5 5 5-5 5 5V28z" fill="#ffe27a"/><rect x="0" y="44" width="64" height="5" fill="#b9a1ee"/><circle cx="22" cy="18" r="2.5" fill="#fff"/><circle cx="40" cy="20" r="2.5" fill="#fff"/><circle cx="31" cy="14" r="2" fill="#fff"/></g></svg>`,
    firework: `<svg viewBox="0 0 64 64"><g stroke-linecap="round" stroke-width="3"><path d="M32 32V6M32 32V58M32 32H6M32 32h26M32 32 14 14M32 32l18 18M32 32l18-18M32 32 14 50" stroke="#f2c230"/><path d="M32 32V16M32 32v16M32 32H16m16 0h16" stroke="#fff3c4"/></g><circle cx="32" cy="32" r="5" fill="#fff"/><g fill="#e8c35a"><circle cx="32" cy="3" r="2"/><circle cx="61" cy="32" r="2"/><circle cx="3" cy="32" r="2"/><circle cx="32" cy="61" r="2"/></g></svg>`,
    mask: `<svg viewBox="0 0 64 64"><path d="M6 24c8-4 18-4 26 2 8-6 18-6 26-2-1 14-9 22-17 20-4-1-6-5-9-5s-5 4-9 5C15 46 7 38 6 24z" fill="#e6007e"/><path d="M32 26c8-6 18-6 26-2-1 14-9 22-17 20-4-1-6-5-9-5z" fill="#7a2fd6"/><ellipse cx="20" cy="31" rx="6" ry="4" fill="#fff"/><ellipse cx="44" cy="31" rx="6" ry="4" fill="#fff"/><ellipse cx="20" cy="31" rx="3" ry="3" fill="#1a1036"/><ellipse cx="44" cy="31" rx="3" ry="3" fill="#1a1036"/><path d="M8 22C4 10 14 6 18 12M56 22c4-12-6-16-10-10" stroke="#ffd400" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="32" cy="22" r="3" fill="#ffd400"/></svg>`,
    pretzel: `<svg viewBox="0 0 64 64"><path d="M32 46C22 40 10 36 10 24c0-9 8-14 15-12 6 2 7 9 7 14 0-5 1-12 7-14 7-2 15 3 15 12 0 12-12 16-22 22M22 52c4-6 7-12 10-20 3 8 6 14 10 20" fill="none" stroke="#a35a1f" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M32 46C22 40 10 36 10 24c0-9 8-14 15-12 6 2 7 9 7 14 0-5 1-12 7-14 7-2 15 3 15 12 0 12-12 16-22 22" fill="none" stroke="#c97a35" stroke-width="3" stroke-linecap="round" opacity=".7"/><g fill="#fff"><circle cx="16" cy="22" r="1.2"/><circle cx="46" cy="20" r="1.2"/><circle cx="24" cy="38" r="1.2"/><circle cx="42" cy="36" r="1.2"/><circle cx="30" cy="20" r="1.1"/></g></svg>`,
    flagni: `<svg viewBox="0 0 64 64"><defs><clipPath id="wfn"><circle cx="32" cy="32" r="27"/></clipPath></defs><g clip-path="url(#wfn)"><rect width="64" height="64" fill="#fff"/><rect width="64" height="23" fill="#0067c6"/><rect y="41" width="64" height="23" fill="#0067c6"/></g><circle cx="32" cy="32" r="27" fill="none" stroke="#fff" stroke-width="3"/><path d="M32 27l4.5 8h-9z" fill="none" stroke="#0067c6" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
    flagde: `<svg viewBox="0 0 64 64"><defs><clipPath id="wfd"><path d="M32 56S8 41 8 24c0-8 6-14 13-14 5 0 9 3 11 7 2-4 6-7 11-7 7 0 13 6 13 14 0 17-24 32-24 32z"/></clipPath></defs><g clip-path="url(#wfd)"><rect width="64" height="64" fill="#ffce00"/><rect width="64" height="25" fill="#1a1a1a"/><rect y="25" width="64" height="15" fill="#dd0000"/></g></svg>`,
    lantern: `<svg viewBox="0 0 64 64"><path d="M32 3v8" stroke="#5a3a1a" stroke-width="2"/><circle cx="32" cy="38" r="24" fill="#ffb347" opacity=".25"/><path d="M18 22c0-6 28-6 28 0v22c0 6-28 6-28 0z" fill="#ff8c2b"/><path d="M18 22c0-6 28-6 28 0v22c0 6-28 6-28 0z" fill="url(#wlg)"/><defs><radialGradient id="wlg" cx=".5" cy=".55" r=".55"><stop offset="0" stop-color="#fff3b0"/><stop offset=".6" stop-color="#ffc04d" stop-opacity=".6"/><stop offset="1" stop-color="#ff8c2b" stop-opacity="0"/></radialGradient></defs><path d="M25 18v30M39 18v30M18 33h28" stroke="#d86a12" stroke-width="1.2" opacity=".6"/><rect x="22" y="13" width="20" height="5" rx="2" fill="#7a4a1f"/><rect x="22" y="48" width="20" height="5" rx="2" fill="#7a4a1f"/><path d="M32 11c-6 0-9-5-9-8" stroke="#7a4a1f" stroke-width="2" fill="none"/></svg>`,
    candle: `<svg viewBox="0 0 64 64"><circle cx="32" cy="18" r="14" fill="#ffe27a" opacity=".3"/><path d="M32 6c4 5 6 9 6 12a6 6 0 0 1-12 0c0-3 2-7 6-12z" fill="#ffb020"/><path d="M32 12c2 3 3 5 3 7a3 3 0 0 1-6 0c0-2 1-4 3-7z" fill="#fff3b0"/><rect x="25" y="26" width="14" height="30" rx="2" fill="#fff"/><rect x="25" y="26" width="14" height="30" rx="2" fill="none" stroke="#c9d8f5" stroke-width="1.4"/><path d="M25 34h14M25 40h14" stroke="#2a5fd6" stroke-width="2"/><rect x="18" y="55" width="28" height="5" rx="2.5" fill="#2a5fd6"/><g fill="#2a5fd6"><path d="m10 14 1.2 2.5 2.8.4-2 2 .5 2.8-2.5-1.3-2.5 1.3.5-2.8-2-2 2.8-.4zM54 10l1 2 2.2.3-1.6 1.6.4 2.2-2-1-2 1 .4-2.2-1.6-1.6 2.2-.3z"/></g></svg>`
  };

  const svgUri = s => `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
  // Guirnaldas que cuelgan bajo la cabecera (patrón que se repite)
  function bunting(colors) {
    const w = 46 * colors.length;
    const flags = colors.map((c, i) => `<path d="M${i * 46 + 4} 6 L${i * 46 + 42} 6 L${i * 46 + 23} 30z" fill="${c}"/>`).join("");
    return svgUri(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="34"><path d="M0 5 Q${w / 2} 9 ${w} 5" stroke="#6b5a45" stroke-width="1.4" fill="none"/>${flags}</svg>`);
  }
  const GARLAND = {
    pine: svgUri(`<svg xmlns="http://www.w3.org/2000/svg" width="120" height="40"><path d="M0 6 Q30 18 60 6 T120 6" stroke="#145e2c" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M0 6 Q30 18 60 6 T120 6" stroke="#2f9a4e" stroke-width="3" stroke-dasharray="2 5" fill="none"/><path d="M30 12v10M90 2v8" stroke="#b08a2e" stroke-width="1"/><circle cx="30" cy="26" r="5.5" fill="#e0261c"/><circle cx="28.4" cy="24.4" r="1.6" fill="#fff" opacity=".7"/><circle cx="90" cy="14" r="5" fill="#f2c230"/><circle cx="88.6" cy="12.6" r="1.4" fill="#fff" opacity=".7"/><circle cx="60" cy="10" r="2.4" fill="#fff"/></svg>`),
    easter: svgUri(`<svg xmlns="http://www.w3.org/2000/svg" width="168" height="40"><path d="M0 5 Q84 12 168 5" stroke="#b49a7a" stroke-width="1.4" fill="none"/><path d="M8 6h30l-15 24z" fill="#ffd2e1"/><path d="M50 7v4M50 11c-5 0-8 5-8 10s3 9 8 9 8-4 8-9-3-10-8-10z" stroke="#b49a7a" fill="#9ad7f5"/><path d="M42 21h16" stroke="#ffe27a" stroke-width="3"/><path d="M66 8h30l-15 24z" fill="#ffe27a"/><path d="M110 8v4M110 12c-5 0-8 5-8 10s3 9 8 9 8-4 8-9-3-10-8-10z" stroke="#b49a7a" fill="#c8b5f5"/><path d="M102 23h16" stroke="#ffd2e1" stroke-width="3"/><path d="M126 7h30l-15 24z" fill="#b8ecd0"/></svg>`),
    rhombus: svgUri(`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="14"><rect width="24" height="14" fill="#fff"/><path d="M0 7 6 0h12l6 7-6 7H6z" fill="#1b8ad8"/></svg>`),
    tricolor: svgUri(`<svg xmlns="http://www.w3.org/2000/svg" width="10" height="12"><rect width="10" height="4" fill="#1a1a1a"/><rect y="4" width="10" height="4" fill="#dd0000"/><rect y="8" width="10" height="4" fill="#ffce00"/></svg>`),
    stars: svgUri(`<svg xmlns="http://www.w3.org/2000/svg" width="90" height="36"><path d="M0 4 Q45 12 90 4" stroke="#b8963a" stroke-width="1" fill="none"/><path d="M22 7v6M66 7v10" stroke="#b8963a" stroke-width=".8"/><path d="m22 13 2 4 4.4.6-3.2 3 .8 4.4-4-2.1-4 2.1.8-4.4-3.2-3 4.4-.6z" fill="#e8c35a"/><path d="m66 17 1.6 3.2 3.5.5-2.5 2.5.6 3.5-3.2-1.7-3.2 1.7.6-3.5-2.5-2.5 3.5-.5z" fill="#fff3c4"/><circle cx="44" cy="9" r="2" fill="#fff"/></svg>`),
    lanterns: svgUri(`<svg xmlns="http://www.w3.org/2000/svg" width="110" height="40"><path d="M0 4 Q55 12 110 4" stroke="#5a3a1a" stroke-width="1.2" fill="none"/><path d="M30 8v4M80 8v6" stroke="#5a3a1a"/><circle cx="30" cy="22" r="12" fill="#ffb347" opacity=".25"/><rect x="23" y="12" width="14" height="18" rx="6" fill="#ff8c2b"/><rect x="26" y="15" width="8" height="12" rx="4" fill="#ffe27a"/><circle cx="80" cy="26" r="11" fill="#ffb347" opacity=".25"/><rect x="74" y="14" width="12" height="20" rx="3" fill="#e0261c"/><rect x="77" y="18" width="6" height="12" rx="2" fill="#ffd27a"/></svg>`)
  };

  // ------------------------------------------------------------ plantillas
  // when(y) devuelve [inicio, fin] (ambos incluidos) del año y.
  const LIST = [
    { id: "navidad", origin: "de-ni", name: { es: "Navidad y Adviento", de: "Weihnachten und Advent" },
      when: y => [advent1(y), D(y, 12, 26)],
      msg: { es: "¡Feliz Navidad! Que estas fiestas te inspiren a descubrir Nicaragua.", de: "Frohe Weihnachten! Lassen Sie sich in den Festtagen zu einer Reise nach Nicaragua inspirieren." },
      seal: { es: "Feliz Navidad", de: "Frohe Weihnachten" },
      icon: "tree", mascot: "tree", garland: "pine", fx: "snow",
      colors: ["#c8102e", "#1b7a3a", "#f2c230"] },
    { id: "silvester", origin: "de-ni", name: { es: "Año Nuevo", de: "Silvester und Neujahr" },
      when: y => [D(y, 12, 27), D(y + 1, 1, 6)], also: y => [D(y - 1, 12, 27), D(y, 1, 6)],
      msg: { es: "¡Feliz Año Nuevo! Empieza el año planeando tu próximo viaje.", de: "Frohes neues Jahr! Beginnen Sie das Jahr mit der Planung Ihrer nächsten Reise." },
      seal: { es: "Feliz Año Nuevo", de: "Frohes neues Jahr" },
      icon: "firework", mascot: "firework", garland: "stars", fx: "fireworks",
      colors: ["#e8c35a", "#0b2a66", "#ffffff"] },
    { id: "karneval", origin: "de", name: { es: "Carnaval alemán", de: "Karneval und Fasching" },
      when: y => { const e = easter(y); return [add(e, -52), add(e, -46)]; },
      msg: { es: "¡Feliz Carnaval! Color, alegría y ganas de viajar.", de: "Helau und Alaaf! Bunte Grüße aus Nicaragua." },
      seal: { es: "Feliz Carnaval", de: "Helau · Alaaf" },
      icon: "mask", mascot: "mask", garland: ["#e6007e", "#ffd400", "#00a3e0", "#7a2fd6", "#28b463"], fx: "confetti",
      colors: ["#e6007e", "#ffd400", "#00a3e0", "#7a2fd6", "#28b463"] },
    { id: "pascua", origin: "de-ni", name: { es: "Pascua y Semana Santa", de: "Ostern" },
      when: y => { const e = easter(y); return [add(e, -7), add(e, 1)]; },
      msg: { es: "¡Felices Pascuas! Vive Nicaragua en primavera, entre lagos, volcanes y tradición.", de: "Frohe Ostern! Erleben Sie Nicaragua zwischen Seen, Vulkanen und lebendiger Tradition." },
      seal: { es: "Felices Pascuas", de: "Frohe Ostern" },
      icon: "bunny", mascot: "bunny", garland: "easter", fx: "petals",
      colors: ["#f6a5c0", "#9ad7f5", "#ffe27a", "#b9a1ee", "#a8e6c4"] },
    { id: "patrias", origin: "ni", name: { es: "Fiestas Patrias de Nicaragua", de: "Nicaraguas Nationalfeiertage" },
      when: y => [D(y, 9, 1), D(y, 9, 15)],
      msg: { es: "¡Felices Fiestas Patrias! Nicaragua celebra el 14 y 15 de septiembre.", de: "Nicaragua feiert am 14. und 15. September seine Nationalfeiertage!" },
      seal: { es: "Fiestas Patrias", de: "Nicaragua feiert" },
      icon: "flagni", mascot: "flagni", garland: ["#0067c6", "#ffffff", "#0067c6", "#ffffff"], fx: "confetti",
      colors: ["#0067c6", "#ffffff", "#5fb2ff"] },
    { id: "oktoberfest", origin: "de", name: { es: "Oktoberfest", de: "Oktoberfest" },
      when: y => oktoberfest(y),
      msg: { es: "¡Feliz Oktoberfest! Saludos bávaros desde Nicaragua.", de: "O’zapft is! Herzliche Oktoberfest-Grüße aus Nicaragua." },
      seal: { es: "Oktoberfest", de: "O’zapft is" },
      icon: "pretzel", mascot: "pretzel", garland: "rhombus", fx: "diamonds",
      colors: ["#1b8ad8", "#ffffff", "#c97a35"] },
    { id: "unidad", origin: "de", name: { es: "Día de la Unidad Alemana", de: "Tag der Deutschen Einheit" },
      when: y => [D(y, 10, 3), D(y, 10, 3)],
      msg: { es: "3 de octubre: feliz Día de la Unidad Alemana a todos nuestros viajeros.", de: "Zum Tag der Deutschen Einheit: herzliche Grüße an alle unsere Reisenden!" },
      seal: { es: "Unidad Alemana", de: "Deutsche Einheit" },
      icon: "flagde", mascot: "flagde", garland: "tricolor", fx: "confetti",
      colors: ["#1a1a1a", "#dd0000", "#ffce00"] },
    { id: "sanmartin", origin: "de", name: { es: "San Martín", de: "Sankt Martin" },
      when: y => [D(y, 11, 10), D(y, 11, 11)],
      msg: { es: "Feliz día de San Martín: que la luz de los faroles ilumine tu próximo viaje.", de: "Einen schönen Martinstag! Möge das Licht der Laternen Ihre nächste Reise begleiten." },
      seal: { es: "San Martín", de: "Sankt Martin" },
      icon: "lantern", mascot: "lantern", garland: "lanterns", fx: "lights",
      colors: ["#ff8c2b", "#ffd27a", "#e0261c"] },
    { id: "purisima", origin: "ni", name: { es: "La Purísima y La Gritería", de: "La Purísima und La Gritería" },
      when: y => [D(y, 12, 6), D(y, 12, 8)],
      msg: { es: "¿Quién causa tanta alegría? Nicaragua celebra La Purísima y La Gritería.", de: "Nicaragua feiert La Purísima und La Gritería – das fröhlichste Fest des Landes." },
      seal: { es: "La Gritería", de: "La Gritería" },
      icon: "candle", mascot: "candle", garland: ["#2a5fd6", "#ffffff", "#ffd75e", "#ffffff"], fx: "fireworks",
      colors: ["#2a5fd6", "#ffd75e", "#ffffff"] }
  ];
  const BY = {}; LIST.forEach(t => (BY[t.id] = t));

  function range(t, y) { return t.when(y); }
  function inRange(t, day) {
    const y = day.getFullYear();
    const rs = [t.when(y)]; if (t.also) rs.push(t.also(y));
    return rs.some(([s, e]) => day >= s && day <= e);
  }
  // Plantilla que corresponde a la fecha (si hay dos, gana la más corta: la más específica).
  function forDate(day) {
    day = day || new Date(); day = new Date(day.getFullYear(), day.getMonth(), day.getDate());
    const hits = LIST.filter(t => inRange(t, day));
    if (!hits.length) return null;
    const len = t => { const [s, e] = t.when(day.getFullYear()); return e - s; };
    return hits.sort((a, b) => len(a) - len(b))[0];
  }
  function resolve(settings, preview) {
    if (preview != null) return preview === "none" ? null : BY[preview] || null;
    const v = (settings && settings.theme) || "";
    if (!v) return null;
    if (v === "auto") return forDate(new Date());
    return BY[v] || null;
  }
  function texts(settings) {
    try { return JSON.parse((settings && settings.theme_texts) || "{}") || {}; } catch (e) { return {}; }
  }

  // ------------------------------------------------------------ partículas (canvas)
  function particles(t) {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !t.fx) return null;
    const cv = document.createElement("canvas");
    cv.className = "tfx"; cv.setAttribute("aria-hidden", "true");
    document.body.appendChild(cv);
    const ctx = cv.getContext("2d");
    let W = 0, H = 0, dpr = 1, P = [], B = [], raf = 0, last = 0, nextBurst = 0, running = true;
    const R = (a, b) => a + Math.random() * (b - a);
    const pick = a => a[Math.floor(Math.random() * a.length)];
    function size() {
      dpr = Math.min(2, devicePixelRatio || 1);
      W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    const N = () => Math.round(Math.min(70, W / (t.fx === "snow" ? 22 : t.fx === "lights" ? 70 : 34)));
    function spawn(top) {
      const p = { x: R(0, W), y: top ? R(-40, -10) : R(0, H), s: R(.6, 1.4), a: R(0, 6.28), va: R(-.03, .03), ph: R(0, 6.28), c: pick(t.colors) };
      if (t.fx === "snow") { p.r = R(1.2, 3.6); p.vy = R(.35, 1.1); }
      else if (t.fx === "petals") { p.r = R(4, 7); p.vy = R(.4, .9); p.c = pick(t.colors); }
      else if (t.fx === "lights") { p.r = R(10, 26); p.vy = -R(.15, .45); p.y = top ? H + R(10, 60) : R(0, H); p.c = pick(["255,179,71", "255,214,122", "255,140,43"]); }
      else if (t.fx === "fireworks") { p.r = R(.8, 2.2); p.vy = 0; p.tw = R(.01, .04); p.y = R(0, H); }
      else { p.r = R(3, 6); p.vy = R(.7, 1.7); }
      return p;
    }
    function burst() {
      const x = R(W * .1, W * .9), y = R(H * .08, H * .42), n = 34, c = pick(t.colors.filter(c => c !== "#ffffff").concat(["#ffffff"]));
      for (let i = 0; i < n; i++) { const ang = (i / n) * 6.283 + R(-.05, .05), sp = R(1.4, 3.2); B.push({ x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, life: 1, c }); }
    }
    function frame(now) {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(3, (now - last) / 16.7 || 1); last = now;
      ctx.clearRect(0, 0, W, H);
      while (P.length < N()) P.push(spawn(P.length > 0 && t.fx !== "fireworks"));
      for (let i = P.length - 1; i >= 0; i--) {
        const p = P[i];
        p.ph += .02 * dt; p.a += p.va * dt;
        if (t.fx === "fireworks") { // destellos dorados que titilan
          const k = (Math.sin(p.ph * p.tw * 40) + 1) / 2;
          ctx.globalAlpha = .15 + .6 * k; ctx.fillStyle = "#f6d77a";
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r * (0.6 + k * .6), 0, 6.283); ctx.fill();
          continue;
        }
        p.y += p.vy * dt * p.s; p.x += Math.sin(p.ph) * (t.fx === "lights" ? .25 : .6) * dt;
        if (p.y > H + 20 || p.y < -60) { P[i] = spawn(true); continue; }
        ctx.save(); ctx.translate(p.x, p.y);
        if (t.fx === "snow") {
          ctx.globalAlpha = .9; ctx.fillStyle = "rgba(120,160,205,.35)";
          ctx.beginPath(); ctx.arc(0, 0, p.r + 1.2, 0, 6.283); ctx.fill();
          ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(0, 0, p.r, 0, 6.283); ctx.fill();
        } else if (t.fx === "petals") {
          ctx.rotate(p.a); ctx.globalAlpha = .85; ctx.fillStyle = p.c;
          ctx.beginPath(); ctx.ellipse(0, 0, p.r, p.r * .55, 0, 0, 6.283); ctx.fill();
        } else if (t.fx === "lights") {
          const g = ctx.createRadialGradient(0, 0, 0, 0, 0, p.r);
          g.addColorStop(0, `rgba(${p.c},.55)`); g.addColorStop(1, `rgba(${p.c},0)`);
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, p.r, 0, 6.283); ctx.fill();
        } else if (t.fx === "diamonds") {
          ctx.rotate(p.a); ctx.globalAlpha = .8; ctx.fillStyle = p.c === "#ffffff" ? "#cfe6fa" : p.c;
          ctx.beginPath(); ctx.moveTo(0, -p.r); ctx.lineTo(p.r * .7, 0); ctx.lineTo(0, p.r); ctx.lineTo(-p.r * .7, 0); ctx.fill();
        } else { // confeti
          ctx.rotate(p.a); ctx.scale(1, Math.sin(p.ph * 2)); ctx.globalAlpha = .9;
          ctx.fillStyle = p.c === "#ffffff" ? "#e3eefb" : p.c; ctx.fillRect(-p.r / 2, -p.r, p.r, p.r * 2);
        }
        ctx.restore();
      }
      if (t.fx === "fireworks") {
        if (now > nextBurst) { burst(); nextBurst = now + R(1800, 3600); }
        for (let i = B.length - 1; i >= 0; i--) {
          const q = B[i]; q.x += q.vx * dt; q.y += q.vy * dt; q.vy += .035 * dt; q.vx *= .985; q.life -= .012 * dt;
          if (q.life <= 0) { B.splice(i, 1); continue; }
          ctx.globalAlpha = q.life; ctx.fillStyle = q.c === "#ffffff" ? "#fff6d6" : q.c;
          ctx.beginPath(); ctx.arc(q.x, q.y, 2.2, 0, 6.283); ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    }
    function start() { if (!raf && running) { last = performance.now(); raf = requestAnimationFrame(frame); } }
    function stop() { cancelAnimationFrame(raf); raf = 0; }
    size(); addEventListener("resize", size);
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
    start();
    return { destroy() { running = false; stop(); removeEventListener("resize", size); cv.remove(); } };
  }

  // ------------------------------------------------------------ aplicar en el sitio
  const L = {
    es: { close: "Cerrar el saludo", preview: "Vista previa de la plantilla", exit: "Salir de la vista previa" },
    de: { close: "Gruß schließen", preview: "Vorschau der Vorlage", exit: "Vorschau beenden" }
  };
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const state = { t: null, fx: null, custom: {}, preview: false, lang: "es" };

  function msgOf(t, lang) {
    const c = state.custom[t.id] || {};
    return (c[lang] || "").trim() || t.msg[lang];
  }
  function sealSvg(t, lang) {
    const txt = (t.seal[lang] + " · ").toUpperCase().repeat(2);
    return `<svg class="tseal__ring" viewBox="0 0 120 120" aria-hidden="true"><defs><path id="tsp" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0"/></defs>
      <text><textPath href="#tsp" textLength="286" lengthAdjust="spacingAndGlyphs">${esc(txt)}</textPath></text></svg>
      <span class="tseal__ico">${ICON[t.icon]}</span>`;
  }

  function apply(t, opts) {
    opts = opts || {};
    const root = document.documentElement;
    LIST.forEach(x => root.classList.remove("theme-" + x.id));
    root.classList.toggle("themed", !!t);
    if (state.fx) { state.fx.destroy(); state.fx = null; }
    document.querySelectorAll(".tband, .tpreview").forEach(n => n.remove());
    state.t = t;
    if (!t) return;
    root.classList.add("theme-" + t.id);
    const g = Array.isArray(t.garland) ? bunting(t.garland) : GARLAND[t.garland];
    root.style.setProperty("--t-garland", g);
    root.style.setProperty("--t-c1", t.colors[0]); root.style.setProperty("--t-c2", t.colors[1] || t.colors[0]); root.style.setProperty("--t-c3", t.colors[2] || t.colors[0]);
    // cinta con el saludo (antes de la cabecera)
    let closed = false; try { closed = sessionStorage.getItem("we-tband-" + t.id) === "1"; } catch (e) {}
    if (!closed || state.preview) {
      const band = document.createElement("div");
      band.className = "tband"; band.setAttribute("role", "note");
      document.body.insertBefore(band, document.querySelector(".top"));
      band.addEventListener("click", e => {
        if (!e.target.closest(".tband__x")) return;
        try { sessionStorage.setItem("we-tband-" + t.id, "1"); } catch (er) {}
        band.classList.add("is-out"); setTimeout(() => band.remove(), 450);
      });
    }
    if (state.preview && window.top === window.self) { // dentro del panel ya se sabe que es vista previa
      const pv = document.createElement("div");
      pv.className = "tpreview";
      document.body.appendChild(pv);
    }
    state.fx = particles(t);
    refresh(state.lang);
  }

  // Se llama tras cada cambio de página o de idioma
  function refresh(lang) {
    state.lang = lang || state.lang;
    const t = state.t, l = L[state.lang];
    if (!t) return;
    const band = document.querySelector(".tband");
    if (band) band.innerHTML = `<span class="tband__ico" aria-hidden="true">${ICON[t.icon]}</span>
      <p lang="${state.lang}">${esc(msgOf(t, state.lang))}</p>
      <button type="button" class="tband__x" aria-label="${esc(l.close)}">×</button>`;
    const pv = document.querySelector(".tpreview");
    if (pv) {
      const u = new URL(location.href); u.searchParams.delete("tema"); u.searchParams.delete("msg_es"); u.searchParams.delete("msg_de");
      pv.innerHTML = `<b>${esc(l.preview)}</b><span>${esc(t.name[state.lang])}</span><a href="${esc(u.pathname + u.search + u.hash)}">${esc(l.exit)}</a>`;
    }
    // sello giratorio en la portada
    const hero = document.querySelector(".hero");
    if (hero && !hero.querySelector(".tseal")) {
      const s = document.createElement("div"); s.className = "tseal"; s.innerHTML = sealSvg(t, state.lang); hero.appendChild(s);
    }
    // mascota que se asoma sobre el pie de página
    const foot = document.querySelector(".foot");
    if (foot && !foot.querySelector(".tmascot")) {
      const m = document.createElement("span"); m.className = "tmascot"; m.setAttribute("aria-hidden", "true"); m.innerHTML = ICON[t.mascot]; foot.appendChild(m);
    }
  }

  function init(settings, lang) {
    const q = new URLSearchParams(location.search);
    const pid = q.get("tema");
    state.preview = pid != null && pid !== "";
    state.custom = texts(settings);
    if (state.preview) {
      const c = state.custom[pid] = Object.assign({}, state.custom[pid]);
      if (q.get("msg_es") != null) c.es = q.get("msg_es");
      if (q.get("msg_de") != null) c.de = q.get("msg_de");
    }
    state.lang = lang || "es";
    apply(resolve(settings, state.preview ? pid : null));
  }

  window.WE_THEMES = { LIST, BY, ICON, range, forDate, resolve, texts, init, refresh, current: () => state.t, isPreview: () => state.preview };
})();
