/* WE Tours & Travels · sitio público */
(function () {
  "use strict";

  // ------------------------------------------------------------ textos de interfaz
  const UI = {
    es: {
      nav: { home: "Inicio", about: "Sobre mí", ven: "Ven a Nicaragua", faq: "Preguntas frecuentes", contact: "Contacto" },
      skip: "Saltar al contenido",
      seeTour: "Ver la gira",
      allTours: "Ver las cinco giras",
      requestProgram: "Solicitar el programa detallado",
      writeWa: "Escribir por WhatsApp",
      writeMail: "Escribir un correo",
      waTourMsg: t => `Hola Walter, me interesa la gira «${t}». ¿Me puedes enviar el programa detallado?`,
      waMsg: "Hola Walter, me gustaría recibir información para viajar a Nicaragua.",
      mailSubject: t => `Solicitud de programa: ${t}`,
      days: "días",
      years: "años",
      yearsLabel: "acompañando viajeros de habla alemana por Centroamérica",
      route: "Mapa orientativo de la ruta",
      routeShort: "Ruta",
      itinerary: "Itinerario",
      stage: "Etapa",
      included: "Qué incluye",
      excluded: "Qué no incluye",
      recommendations: "Recomendaciones",
      price: "Precio",
      conditions: "Condiciones",
      pdf: "Descargar el programa (PDF)",
      otherTours: "Otras giras",
      back: "Todas las giras",
      original: "Original en alemán",
      translation: "Traducción del original en alemán",
      showOriginal: "Ver original",
      showTranslation: "Ver traducción",
      excerpt: "Extracto",
      moreVoices: "Leer más comentarios",
      lessVoices: "Mostrar menos",
      video: "Reproducir el video",
      videoNote: "Al reproducirlo, el video se carga desde YouTube.",
      videoKicker: "Nicaragua en video",
      faqCats: "Temas",
      sources: "Fuentes oficiales consultadas",
      channels: { wa: "WhatsApp", mail: "Correo electrónico", messenger: "Messenger", fb: "Facebook", ig: "Instagram" },
      notFound: "Esta página no existe.",
      toHome: "Volver al inicio",
      rights: "Todos los derechos reservados.",
      menu: "Menú",
      photo: "Foto",
      west: "O",
      admin: "Acceso al panel",
      statTours: "giras",
      statDays: "días por ruta",
      statYears: "años de experiencia",
      scroll: "Desliza",
      gallery: "Nicaragua en imágenes",
      exploreKicker: n => `${n} rutas, un país`,
      exploreHint: "Pasa el cursor o toca una gira para ver su recorrido en el mapa.",
      exploreMap: "Mapa de todas las rutas"
    },
    de: {
      nav: { home: "Startseite", about: "Über mich", ven: "Nicaragua erleben", faq: "Häufig gestellte Fragen", contact: "Kontakt" },
      skip: "Zum Inhalt springen",
      seeTour: "Zur Reise",
      allTours: "Alle fünf Reisen ansehen",
      requestProgram: "Ausführliches Reiseprogramm anfordern",
      writeWa: "Per WhatsApp schreiben",
      writeMail: "E-Mail schreiben",
      waTourMsg: t => `Hallo Walter, ich interessiere mich für die Reise „${t}“. Können Sie mir das ausführliche Reiseprogramm senden?`,
      waMsg: "Hallo Walter, ich möchte gerne Informationen zu einer Reise nach Nicaragua erhalten.",
      mailSubject: t => `Anfrage Reiseprogramm: ${t}`,
      days: "Tage",
      years: "Jahre",
      yearsLabel: "Erfahrung mit deutschsprachigen Reisenden in Mittelamerika",
      route: "Orientierungskarte der Route",
      routeShort: "Route",
      itinerary: "Reiseverlauf",
      stage: "Etappe",
      included: "Im Reisepreis enthalten",
      excluded: "Nicht im Reisepreis enthalten",
      recommendations: "Empfehlungen",
      price: "Reisepreis",
      conditions: "Bedingungen",
      pdf: "Reiseprogramm herunterladen (PDF)",
      otherTours: "Weitere Reisen",
      back: "Alle Reisen",
      original: "Original auf Deutsch",
      translation: "Übersetzung",
      showOriginal: "Original anzeigen",
      showTranslation: "Übersetzung anzeigen",
      excerpt: "Auszug",
      moreVoices: "Weitere Stimmen lesen",
      lessVoices: "Weniger anzeigen",
      video: "Video abspielen",
      videoNote: "Beim Abspielen wird das Video von YouTube geladen.",
      videoKicker: "Nicaragua im Video",
      faqCats: "Themen",
      sources: "Geprüfte offizielle Quellen",
      channels: { wa: "WhatsApp", mail: "E-Mail", messenger: "Messenger", fb: "Facebook", ig: "Instagram" },
      notFound: "Diese Seite existiert nicht.",
      toHome: "Zur Startseite",
      rights: "Alle Rechte vorbehalten.",
      menu: "Menü",
      photo: "Foto",
      west: "W",
      admin: "Verwaltung",
      statTours: "Reisen",
      statDays: "Tage pro Route",
      statYears: "Jahre Erfahrung",
      scroll: "Scrollen",
      gallery: "Nicaragua in Bildern",
      exploreKicker: n => `${n} Routen, ein Land`,
      exploreHint: "Fahren Sie mit der Maus über eine Reise oder tippen Sie darauf, um ihre Route auf der Karte zu sehen.",
      exploreMap: "Karte aller Routen"
    }
  };

  // Fotografías de la portada (rotan). Lugar = clave en WE_PLACES para mostrar coordenadas.
  const HERO = [
    { img: "cerro-negro-trekking", place: "cerro-negro", es: "Cerro Negro, León", de: "Cerro Negro, León" },
    { img: "granada-atardecer", place: "granada", es: "Granada y el volcán Mombacho", de: "Granada und der Vulkan Mombacho" },
    { img: "ometepe-concepcion", place: "concepcion", es: "Volcán Concepción, isla de Ometepe", de: "Vulkan Concepción, Insel Ometepe" },
    { img: "solentiname-islas", place: "solentiname", es: "Archipiélago de Solentiname", de: "Archipel Solentiname" },
    { img: "el-castillo", place: "el-castillo", es: "El Castillo, río San Juan", de: "El Castillo, Río San Juan" }
  ];

  // Fotos de la galería en movimiento (Inicio). Solo se rotulan lugares seguros.
  const GALLERY = [
    { img: "portada-isletas", es: "Isletas de Granada", de: "Isletas von Granada" },
    { img: "cerro-negro-boarding", es: "Cerro Negro", de: "Cerro Negro" },
    { img: "leon-catedral", es: "León", de: "León" },
    { img: "solentiname-ocaso", es: "Solentiname", de: "Solentiname" },
    { img: "ometepe-playa", es: "Ometepe", de: "Ometepe" },
    { img: "san-juan-del-sur", es: "San Juan del Sur", de: "San Juan del Sur" },
    { img: "los-guatuzos", es: "Los Guatuzos", de: "Los Guatuzos" },
    { img: "granada-atardecer", es: "Granada", de: "Granada" },
    { img: "trekking-grupo", es: "", de: "" },
    { img: "solentiname-petroglifos", es: "Solentiname", de: "Solentiname" },
    { img: "el-castillo", es: "El Castillo", de: "El Castillo" },
    { img: "crater-aereo", es: "", de: "" }
  ];
  const ROUTE_COLORS = ["#e0261c", "#0a6f9c", "#1f7d22", "#f39019", "#102f73", "#bc1888", "#5fb82f"];

  // Título dividido en palabras para animarlo (se lee igual en lectores de pantalla)
  function words(text) {
    return esc(text).split(/\s+/).filter(Boolean).map((w, i) =>
      `<span class="w"><span style="--i:${i}">${w}</span></span>`).join(" ");
  }

  const PREVIEW = new URLSearchParams(location.search).has("tema");

  // ------------------------------------------------------------ estado
  const S = { lang: "es", d: null, route: "" };
  const P = () => window.WE_PLACES || {};
  const $ = (sel, el) => (el || document).querySelector(sel);
  const $$ = (sel, el) => Array.from((el || document).querySelectorAll(sel));
  const u = () => UI[S.lang];

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  // Texto con párrafos (línea en blanco), saltos simples y *cursiva*
  function fmt(s) {
    if (!s) return "";
    return String(s).trim().split(/\n\s*\n/).map(p =>
      "<p>" + esc(p).replace(/\*(.+?)\*/g, "<em>$1</em>").replace(/\n/g, "<br>") + "</p>").join("");
  }
  function inline(s) { return esc(s).replace(/\*(.+?)\*/g, "<em>$1</em>"); }
  // Campo bilingüe sin mezclar idiomas: si falta la traducción, no se muestra.
  const f = (o, k) => (o && o[`${k}_${S.lang}`]) || "";
  const b = k => (S.d.blocks[k] && S.d.blocks[k][S.lang]) || "";
  const set = k => S.d.settings[k] || "";

  function imgSrc(name, w) {
    if (!name) return "";
    if (/^https?:\/\//.test(name)) return name;
    return `assets/img/${name}-${w}.webp`;
  }
  // url() dentro de una variable CSS se resuelve contra la hoja de estilos: se pasa siempre absoluta
  const absUrl = x => new URL(x, location.href).href;
  function pic(name, alt, opts) {
    opts = opts || {};
    if (!name) return "";
    const remote = /^https?:\/\//.test(name);
    const src = remote ? name : imgSrc(name, 900);
    const srcset = remote ? "" : ` srcset="${imgSrc(name, 900)} 900w, ${imgSrc(name, 2000)} 2000w" sizes="${opts.sizes || "100vw"}"`;
    return `<img src="${src}"${srcset} alt="${esc(alt || "")}" ${opts.eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"${opts.cls ? ` class="${opts.cls}"` : ""}>`;
  }

  // Foto como obra: marco (mat | polaroid | offset | tape | arch), halo desenfocado de la propia foto,
  // efecto de entrada (fx: wipe | iris | rise | focus | curtain), parallax interior y, si se pide, inclinación 3D.
  // Movimientos que recorre cada foto mientras se hace scroll:
  // zin = se acerca · zout = se aleja · par = parallax vertical · pan = barrido lateral · spin = giro con zoom
  const MOTIONS = ["zout", "par", "zin", "pan", "spin"];
  let motionN = 0;

  // ------------------------------------------------------------ composición de viaje alrededor de las fotos
  // tropic = hojas de palmera y banano + flor de sacuanjoche (la del logotipo)
  // voyage = ruta punteada con un avión que la recorre + rosa de los vientos
  // stamp  = sello de correo con matasellos + estampilla del volcán
  // tag    = etiqueta de equipaje colgando
  let decoN = 0;
  function frond(len, flip) {
    // hoja de palmera: tallo curvo con foliolos a ambos lados
    let leaf = "";
    for (let i = 2; i < 17; i++) {
      const t = i / 17, x = len * t, y = -Math.sin(t * Math.PI * .9) * len * .18;
      const L = len * (.36 - t * .22) + 8, a = -30 - t * 25;
      for (const sd of [1, -1]) {
        leaf += `<path d="M0 0 q ${L / 2} ${-L * .16} ${L} ${-L * .05} q ${-L / 2} ${L * .12} ${-L} ${L * .05}z" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(sd * a + (sd < 0 ? 180 : 0)).toFixed(1)})" />`;
      }
    }
    return `<g class="dc-frond"${flip ? ' transform="scale(1 -1)"' : ""}><path class="dc-stem" d="M0 0 Q ${len * .5} ${-len * .3} ${len} ${-len * .05}" />${leaf}</g>`;
  }
  const BANANA = `<g class="dc-banana"><path d="M0 0 C 40 -46 140 -60 230 -14 C 150 22 50 30 0 0 Z" /><path class="dc-rib" d="M0 0 C 70 -16 150 -22 230 -14" />${Array.from({ length: 9 }, (_, i) => { const x = 22 + i * 22; return `<path class="dc-vein" d="M${x} ${-3 - i * .9} q 8 -16 18 -${26 - Math.abs(4 - i) * 2}" /><path class="dc-vein" d="M${x} ${-3 - i * .9} q 8 12 16 ${18 - Math.abs(4 - i) * 1.5}" />`; }).join("")}</g>`;
  const FLOWER = `<g class="dc-flower">${[0, 72, 144, 216, 288].map(a => `<path transform="rotate(${a})" d="M0 0 C 6 -10 22 -30 10 -44 C 0 -52 -14 -44 -12 -30 C -10 -18 -4 -8 0 0 Z" />`).join("")}<circle r="7" /></g>`;
  const PLANE = `<path class="dc-plane" d="M15 0 C15 -1.6 13 -2.2 10.5 -2.2 L3.5 -2.2 L-3 -12 L-6.5 -12 L-2.6 -2.2 L-9 -2.2 L-12 -6.5 L-14.5 -6.5 L-12.8 0 L-14.5 6.5 L-12 6.5 L-9 2.2 L-2.6 2.2 L-6.5 12 L-3 12 L3.5 2.2 L10.5 2.2 C13 2.2 15 1.6 15 0 Z" />`;
  const COMPASS = `<g class="dc-compass"><circle r="34" class="dc-cring" /><circle r="27" class="dc-cring2" />${[0, 90, 180, 270].map(a => `<path transform="rotate(${a})" d="M0 -30 L6 0 L0 6 L-6 0Z" class="${a ? "" : "dc-north"}" />`).join("")}${[45, 135, 225, 315].map(a => `<path transform="rotate(${a})" d="M0 -20 L3.5 0 L0 3 L-3.5 0Z" class="dc-minor" />`).join("")}<text y="-38" text-anchor="middle">N</text></g>`;
  function deco(kinds, place) {
    if (!kinds || !kinds.length) return "";
    const id = "dc" + (++decoN);
    const P = esc((place || "Nicaragua").toUpperCase().slice(0, 24));
    let back = "", front = "";
    if (kinds.includes("tropic")) {
      back += `<svg class="dc dc-tl" viewBox="-20 -150 300 220">${frond(250)}<g transform="translate(30 -10) rotate(-25)">${BANANA}</g></svg>`;
      back += `<svg class="dc dc-br" viewBox="-20 -150 300 220">${frond(230, false)}<g transform="translate(20 0) rotate(-12)">${BANANA}</g></svg>`;
      front += `<svg class="dc dc-flw" viewBox="-60 -60 120 120">${FLOWER}</svg>`;
    }
    if (kinds.includes("voyage")) {
      front += `<svg class="dc dc-route" viewBox="0 0 100 100" preserveAspectRatio="none"><path id="${id}r" class="dc-dash" d="M8 92 C -8 40 18 4 52 3 C 88 2 104 40 96 70" vector-effect="non-scaling-stroke" /></svg>
        <svg class="dc dc-fly" viewBox="0 0 100 100" preserveAspectRatio="none"><g><animateMotion dur="9s" repeatCount="indefinite" rotate="auto" keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines=".45 0 .55 1"><mpath href="#${id}r" /></animateMotion><g transform="scale(.32 .4)">${PLANE}</g></g></svg>
        <svg class="dc dc-pin" viewBox="-14 -36 28 40"><path d="M0 0 C -4 -10 -12 -16 -12 -24 A12 12 0 1 1 12 -24 C 12 -16 4 -10 0 0Z" /><circle cy="-24" r="5" /></svg>
        <svg class="dc dc-cmp" viewBox="-46 -52 92 92">${COMPASS}</svg>`;
    }
    if (kinds.includes("stamp")) {
      front += `<svg class="dc dc-post" viewBox="-70 -70 260 140"><defs><path id="${id}c" d="M-46 0 A46 46 0 1 1 46 0 A46 46 0 1 1 -46 0" /></defs>
        <circle r="56" class="dc-pr" /><circle r="38" class="dc-pr2" />
        <text class="dc-pt"><textPath href="#${id}c" startOffset="0">· WE TOURS &amp; TRAVELS · ${P} ·</textPath></text>
        <text class="dc-pc" y="-4" text-anchor="middle">NICARAGUA</text><text class="dc-pc2" y="12" text-anchor="middle">★ 2026 ★</text>
        ${[-18, -6, 6, 18].map(y => `<path class="dc-wave" d="M66 ${y} q 12 -9 24 0 t 24 0 t 24 0 t 24 0" />`).join("")}</svg>
        <span class="dc-stampw"><svg class="dc-stamp" viewBox="-6 -6 92 112"><defs><mask id="${id}m"><rect x="-6" y="-6" width="92" height="112" fill="#fff"/><g fill="#000" transform="translate(-6 -6)">${(() => { let h = ""; for (let x = 0; x <= 92; x += 8) h += `<circle cx="${x}" cy="0" r="2.6"/><circle cx="${x}" cy="112" r="2.6"/>`; for (let y = 8; y < 112; y += 8) h += `<circle cx="0" cy="${y}" r="2.6"/><circle cx="92" cy="${y}" r="2.6"/>`; return h; })()}</g></mask></defs><rect x="-6" y="-6" width="92" height="112" fill="#fff" mask="url(#${id}m)"/><rect width="80" height="100" class="dc-sbg" />
        <circle cx="58" cy="26" r="10" class="dc-sun" /><path d="M0 72 L22 50 L30 56 L44 28 L52 36 L60 30 L80 54 L80 100 L0 100Z" class="dc-volc" />
        <path d="M0 78 Q 20 72 40 78 T 80 78 L80 100 L0 100Z" class="dc-lake" /><text x="6" y="16" class="dc-sv">C$ 15</text><text x="40" y="94" text-anchor="middle" class="dc-sn">NICARAGUA</text></svg></span>`;
    }
    if (kinds.includes("tag")) {
      front += `<span class="dc-tagw"><svg class="dc-tag" viewBox="0 -60 120 210"><path class="dc-string" d="M60 -60 C 50 -30 70 -20 60 6" />
        <path class="dc-tagbody" d="M22 4 H98 L112 22 V138 a8 8 0 0 1 -8 8 H16 a8 8 0 0 1 -8 -8 V22 Z" /><circle cx="60" cy="20" r="6" class="dc-hole" />
        <rect x="18" y="40" width="84" height="22" class="dc-tband" /><text x="60" y="56" text-anchor="middle" class="dc-tt">NICARAGUA</text>
        <text x="60" y="84" text-anchor="middle" class="dc-ts">WE TOURS</text><text x="60" y="100" text-anchor="middle" class="dc-ts2">&amp; TRAVELS</text>
        <g transform="translate(60 122) scale(.9)">${PLANE}</g></svg></span>`;
    }
    return `<span class="art__deco art__deco--back" aria-hidden="true">${back}</span>` + (front ? `<span class="art__deco art__deco--front" aria-hidden="true">${front}</span>` : "");
  }
  // Nombre del lugar que se muestra sobre la foto (pedido del cliente: «Cerro Negro»)
  const IMG_PLACE = { "cerro-negro-trekking": "Cerro Negro", "cerro-negro-boarding": "Cerro Negro" };
  const PIN_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>';
  const placeChip = img => IMG_PLACE[img] ? `<span class="pchip">${PIN_SVG}${esc(IMG_PLACE[img])}</span>` : "";
  function art(name, alt, o) {
    o = o || {};
    if (!name) return "";
    const tag = o.href ? "a" : "figure";
    const cls = ["art", "art--" + (o.style || "mat"), o.cls || "", o.tilt ? "tilt" : "", o.deco ? "art--deco" : ""].filter(Boolean).join(" ");
    const attrs = [
      `class="${cls}"`,
      o.href ? `href="${o.href}"` : "",
      o.attrs || "",
      o.fx ? `data-fx="${o.fx}"` : "",
      o.motion !== false ? `data-motion="${o.motion || MOTIONS[(motionN++) % MOTIONS.length]}"` : "",
      o.depth ? `data-depth` : "",
      `style="--src:url('${esc(absUrl(imgSrc(name, 900)))}')${o.rot != null ? `;--rot:${o.rot}deg` : ""}${o.depth ? `;--depth:${o.depth}` : ""}"`
    ].filter(Boolean).join(" ");
    const capTag = tag === "figure" && o.style !== "polaroid" ? "figcaption" : "span";
    const cap = o.cap ? `<${capTag} class="art__cap">${esc(o.cap)}</${capTag}>` : (o.style === "polaroid" ? `<span class="art__cap" aria-hidden="true"></span>` : "");
    return `<${tag} ${attrs}>
      <span class="art__glow" aria-hidden="true"></span>${deco(o.deco, o.place)}
      <span class="art__frame"><span class="art__win">${pic(name, alt, { sizes: o.sizes, eager: o.eager })}${placeChip(name)}</span>${o.style === "polaroid" ? cap : ""}</span>
      ${o.style === "polaroid" ? "" : cap}${o.extra || ""}
    </${tag}>`;
  }

  function dms(v, pos, neg) {
    const a = Math.abs(v), d = Math.floor(a), m = Math.round((a - d) * 60);
    return `${d}°${String(m).padStart(2, "0")}′ ${v >= 0 ? pos : neg}`;
  }
  function coords(id) {
    const p = P()[id];
    return p ? `${dms(p.lat, "N", "S")} · ${dms(p.lon, "E", u().west)}` : "";
  }

  function waLink(msg) {
    const n = set("whatsapp_number").replace(/\D/g, "");
    return `https://wa.me/${n}${msg ? "?text=" + encodeURIComponent(msg) : ""}`;
  }
  function mailLink(subject) {
    return `mailto:${set("email")}${subject ? "?subject=" + encodeURIComponent(subject) : ""}`;
  }

  const ARROW = `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="square"/></svg>`;
  const ICONS = {
    wa: `<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.4.7 4.7 1.9 6.7L3 29l6.9-2.1c1.9 1 4 1.6 6.1 1.6 7 0 12.7-5.7 12.7-12.7S23 3 16 3zm0 23.2c-1.9 0-3.8-.5-5.4-1.5l-.4-.2-4.1 1.2 1.2-4-.3-.4c-1.1-1.7-1.7-3.6-1.7-5.7C5.3 9.8 10.1 5 16 5s10.7 4.8 10.7 10.6S21.9 26.2 16 26.2zm5.9-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.3-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.6.1-.2.1-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.2-1.2 2.9s1.2 3.4 1.4 3.6c.2.2 2.4 3.7 5.9 5.1 2.9 1.1 3.5.9 4.1.8.6-.1 1.9-.8 2.2-1.6.3-.8.3-1.4.2-1.6-.1-.1-.3-.2-.6-.4z"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18v14H3z M3 6l9 7 9-7" fill="none" stroke="currentColor" stroke-width="2"/></svg>`,
    messenger: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2C6.4 2 2 6.1 2 11.4c0 2.8 1.2 5.2 3.2 6.9V22l3.3-1.8c1.1.3 2.3.5 3.5.5 5.6 0 10-4.1 10-9.3S17.6 2 12 2zm1 12.5-2.5-2.7-5 2.7 5.5-5.8 2.6 2.7 4.9-2.7-5.5 5.8z"/></svg>`,
    fb: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M14 8V6.3c0-.8.2-1.3 1.4-1.3H17V2h-2.6C11.3 2 10.3 3.6 10.3 6.1V8H8v3h2.3v11H14V11h2.6l.4-3z"/></svg>`,
    ig: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.4" cy="6.6" r="1.3" fill="currentColor"/></svg>`
  };

  // ------------------------------------------------------------ rutas
  const ROUTES = [
    { re: /^\/?$/, view: viewHome, nav: "home" },
    { re: /^\/sobre-mi\/?$/, view: viewAbout, nav: "about" },
    { re: /^\/ven-a-nicaragua\/?$/, view: viewVen, nav: "ven" },
    { re: /^\/ven-a-nicaragua\/([a-z0-9-]+)\/?$/, view: viewTour, nav: "ven" },
    { re: /^\/preguntas-frecuentes\/?$/, view: viewFaq, nav: "faq" },
    { re: /^\/contacto\/?$/, view: viewContact, nav: "contact" }
  ];
  const HREF = { home: "#/", about: "#/sobre-mi", ven: "#/ven-a-nicaragua", faq: "#/preguntas-frecuentes", contact: "#/contacto" };

  function currentPath() {
    const h = location.hash.replace(/^#/, "");
    return h.startsWith("/") ? h : "/";
  }

  function render(scrollTop) {
    const path = currentPath();
    let match = null, r = null;
    for (const x of ROUTES) { const m = path.match(x.re); if (m) { match = m; r = x; break; } }
    const main = $("#main");
    stopHero();
    main.innerHTML = r ? r.view(match) : viewNotFound();
    renderNav(r ? r.nav : "");
    renderFooter();
    $("#wa-fab").href = waLink(u().waMsg);
    document.documentElement.lang = S.lang;
    $(".skip").textContent = u().skip;
    afterRender();
    if (scrollTop !== false) window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
    S.route = path;
  }

  function renderNav(active) {
    const n = u().nav;
    n.ven = b("ven.title") || n.ven;
    $("#nav").innerHTML = Object.keys(HREF).map(k =>
      `<a href="${HREF[k]}"${k === active ? ' aria-current="page"' : ""}>${esc(n[k])}</a>`).join("") +
      `<a class="top__wa" href="${waLink(u().waMsg)}" target="_blank" rel="noopener">${ICONS.wa}<span>${esc(set("whatsapp_display"))}</span></a>`;
    $$(".lang button").forEach(btn => btn.setAttribute("aria-pressed", String(btn.dataset.lang === S.lang)));
  }

  function setTitle(t, desc) {
    document.title = t ? `${t} · WE Tours & Travels` : `WE Tours & Travels – ${b("brand.presentation")}`;
    const m = $('meta[name="description"]');
    if (m) m.setAttribute("content", desc || b("brand.presentation") + " " + b("brand.slogan"));
  }

  // ------------------------------------------------------------ piezas comunes
  function tourUrl(t) { return `#/ven-a-nicaragua/${t.slug}`; }
  function nDays(t) { return t.days_count || ""; }

  function tourCard(t, i) {
    const map = window.WE_MAP.render(t, P(), { mini: true, label: u().routeShort });
    return `<a class="tcard reveal" href="${tourUrl(t)}" style="--d:${(i % 3) * 90}ms">
      <div class="tcard__pic" data-motion="card">${pic(t.card_image || t.cover_image, "", { sizes: "(min-width: 1000px) 46vw, 92vw" })}${placeChip(t.card_image || t.cover_image)}</div>
      <div class="tcard__shade" aria-hidden="true"></div>
      ${nDays(t) ? `<span class="tcard__days"><b data-count="${nDays(t)}">${nDays(t)}</b><small>${esc(u().days)}</small></span>` : ""}
      <div class="tcard__map" aria-hidden="true">${map}</div>
      <div class="tcard__body">
        <p class="tcard__dur">${esc(f(t, "duration"))}</p>
        <h3>${esc(f(t, "title"))}</h3>
        ${f(t, "tagline") ? `<p class="tcard__tag">${esc(f(t, "tagline"))}</p>` : ""}
        <span class="tcard__go">${esc(u().seeTour)} <i>${ARROW}</i></span>
      </div>
    </a>`;
  }

  function stars(n) {
    if (!n) return "";
    return `<span class="stars" aria-label="${n}/5">${"★".repeat(n)}</span>`;
  }

  function testimonial(t, i, hidden) {
    const de = S.lang === "de";
    const main = de ? t.original_text : (t.translation_es || t.original_text);
    const alt = de ? "" : t.original_text;
    return `<figure class="voice reveal${hidden ? " voice--more" : ""}" style="--d:${(i % 3) * 80}ms"${hidden ? " hidden" : ""}>
      <p class="voice__theme">${esc(f(t, "theme"))}</p>
      <blockquote lang="${de ? "de" : "es"}" data-alt-lang="de">${fmt(main)}</blockquote>
      ${alt ? `<blockquote class="voice__orig" lang="de" hidden>${fmt(alt)}</blockquote>` : ""}
      <figcaption>
        <span class="voice__who"><b>${esc(t.author)}</b> · ${esc(t.travel_date)} ${stars(t.rating)}</span>
        ${alt ? `<button type="button" class="voice__toggle" data-a="${esc(u().showOriginal)}" data-b="${esc(u().showTranslation)}">${esc(u().showOriginal)}</button>
        <span class="voice__note">${esc(u().translation)}</span>` : ""}
      </figcaption>
    </figure>`;
  }

  function ctaBand(title, text, btnLabel, href, img) {
    return `<section class="cta">
      <div class="cta__bg">${pic(img, "", { sizes: "100vw" })}</div>
      <div class="cta__in wrap reveal">
        <h2>${esc(title)}</h2>
        ${text ? `<p>${esc(text)}</p>` : ""}
        <div class="btns">
          <a class="btn btn--sun" href="${href}">${esc(btnLabel)} ${ARROW}</a>
          <a class="btn btn--ghost-light" href="${waLink(u().waMsg)}" target="_blank" rel="noopener">${ICONS.wa} ${esc(u().writeWa)}</a>
        </div>
      </div>
    </section>`;
  }

  // ------------------------------------------------------------ INICIO
  function viewHome() {
    setTitle("", "");
    const tours = S.d.tours;
    const featured = S.d.testimonials.filter(t => t.featured);
    const rest = S.d.testimonials.filter(t => !t.featured);
    const items = b("home.diff_items").split("\n").filter(Boolean).map(l => {
      const [h, ...r] = l.split("::"); return { h: h.trim(), t: r.join("::").trim() };
    });
    const tagline = b("home.hero_tagline").split(/(?<=\.)\s+/).filter(Boolean);
    const dc = tours.map(t => +t.days_count).filter(Boolean);
    const dmin = dc.length ? Math.min(...dc) : 0, dmax = dc.length ? Math.max(...dc) : 0;
    const marquee = (tagline.concat(b("brand.slogan") ? [b("brand.slogan")] : [])).map(x => `<span>${esc(x)}</span><i aria-hidden="true"></i>`).join("");

    return `
    <section class="hero" aria-label="${esc(b("home.hero_title"))}">
      <div class="hero__slides">
        ${HERO.map((h, i) => `<figure class="hero__slide${i === 0 ? " is-on" : ""}" data-i="${i}">
          ${pic(h.img, h[S.lang], { eager: i === 0, sizes: "100vw" })}
        </figure>`).join("")}
      </div>
      <div class="hero__shade"></div>
      <div class="hero__in wrap">
        <p class="kicker kicker--light hero__kick">${esc(b("brand.presentation"))}</p>
        <h1 class="hero__title">${words(b("home.hero_title"))}</h1>
        <p class="hero__text">${esc(b("home.hero_text"))}</p>
        <div class="btns hero__btns">
          <a class="btn btn--sun" href="#/ven-a-nicaragua">${esc(b("home.cta_button"))} ${ARROW}</a>
          <a class="btn btn--ghost-light" href="#/sobre-mi">${esc(u().nav.about)}</a>
        </div>
      </div>
      <ul class="hero__stats" aria-label="WE Tours &amp; Travels">
        ${tours.length ? `<li><b data-count="${tours.length}">${tours.length}</b><span>${esc(u().statTours)}</span></li>` : ""}
        ${dmax ? `<li><b>${dmin === dmax ? dmax : `${dmin}–${dmax}`}</b><span>${esc(u().statDays)}</span></li>` : ""}
        <li><b data-count="15">15</b><span>${esc(u().statYears)}</span></li>
      </ul>
      <a class="hero__scroll" href="#/" data-jump="intro" aria-label="${esc(u().scroll)}"><span>${esc(u().scroll)}</span><i></i></a>
      <div class="hero__cap wrap" aria-live="polite">
        <span class="hero__num"><b>01</b> / ${String(HERO.length).padStart(2, "0")}</span>
        <span class="hero__place"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg><span>${esc(HERO[0][S.lang])}</span></span>
        <span class="hero__coord">${coords(HERO[0].place)}</span>
        <span class="hero__dots">${HERO.map((_, i) => `<button type="button" aria-label="${u().photo} ${i + 1}"${i === 0 ? ' aria-current="true"' : ""} data-go="${i}"></button>`).join("")}</span>
      </div>
    </section>

    <section class="strip" id="intro" aria-label="${esc(b("home.hero_tagline"))}">
      <div class="strip__track" aria-hidden="true">${marquee}${marquee}${marquee}${marquee}</div>
      <p class="sr-only">${esc(b("home.hero_tagline"))}</p>
    </section>

    <section class="guide wrap">
      <div class="guide__pics reveal">
        ${art("walter-lancha", "Walter Espinoza", { style: "mat", cls: "guide__main", fx: "focus", tilt: true, rot: -1.5, motion: "zout", depth: 30, deco: ["tropic", "voyage"], place: "Río San Juan", sizes: "(min-width: 900px) 40vw, 90vw" })}
        ${art("walter-retrato", "Walter Espinoza", { style: "polaroid", cls: "guide__inset", cap: "Walter Espinoza", fx: "rise", motion: "zin", depth: 110, deco: ["tag"], sizes: "220px" })}
        <div class="guide__stat"><b data-count="15">15</b><span>${esc(u().years)}</span></div>
      </div>
      <div class="guide__text reveal" style="--d:120ms">
        <p class="kicker">${esc(b("home.guide_kicker"))}</p>
        <h2 class="h-xl">${esc(b("home.guide_title"))}</h2>
        <div class="prose">${fmt(b("home.guide_text"))}</div>
        <a class="link" href="#/sobre-mi">${esc(u().nav.about)} ${ARROW}</a>
      </div>
    </section>

    <section class="diff">
      <div class="wrap diff__in">
        <header class="diff__head reveal">
          <p class="kicker">${esc(b("home.diff_kicker"))}</p>
          <h2 class="h-xl">${esc(b("home.diff_title"))}</h2>
        </header>
        <ol class="diff__list">
          ${items.map((it, i) => `<li class="reveal" style="--d:${i * 90}ms"><span class="diff__n">0${i + 1}</span><h3>${esc(it.h)}</h3><p>${esc(it.t)}</p></li>`).join("")}
        </ol>
        <p class="diff__close reveal">${esc(b("home.diff_closing"))}</p>
      </div>
    </section>

    ${b("home.promise_quote") ? `<section class="promise">
      <div class="promise__bg">${pic("solentiname-ocaso", "", { sizes: "100vw" })}</div>
      <div class="promise__in wrap reveal">
        ${b("home.promise_question") ? `<p class="promise__q">${esc(b("home.promise_question"))}</p>` : ""}
        <blockquote class="promise__quote">«${esc(b("home.promise_quote"))}»</blockquote>
        <p class="promise__who"><b>Walter Espinoza</b></p>
      </div>
    </section>` : ""}

    <section class="tours wrap" id="giras">
      <header class="sec-head reveal">
        <div>
          <p class="kicker">${esc(b("home.tours_kicker"))}</p>
          <h2 class="h-xl">${esc(b("home.tours_title"))}</h2>
        </div>
        <p class="sec-head__text">${esc(b("home.tours_text"))}</p>
      </header>
      <div class="tgrid">${tours.map(tourCard).join("")}</div>
    </section>

    ${S.d.testimonials.length ? `<section class="voices">
      <div class="wrap">
        <header class="sec-head reveal">
          <div>
            <p class="kicker">★★★★★</p>
            <h2 class="h-xl">${esc(b("home.testimonials_title"))}</h2>
          </div>
          <p class="sec-head__text voices__note">${esc(b("home.testimonials_note"))}</p>
        </header>
        <div class="voices__grid">
          ${featured.map((t, i) => testimonial(t, i)).join("")}
          ${rest.map((t, i) => testimonial(t, i, true)).join("")}
        </div>
        ${rest.length ? `<button type="button" class="btn btn--line voices__more" data-a="${esc(u().moreVoices)}" data-b="${esc(u().lessVoices)}">${esc(u().moreVoices)} (${rest.length})</button>` : ""}
      </div>
    </section>` : ""}

    <section class="gallery" aria-label="${esc(u().gallery)}">
      <div class="wrap"><p class="kicker reveal">${esc(u().gallery)}</p></div>
      <div class="gallery__track">
        ${GALLERY.concat(GALLERY).map((g, i) => art(g.img, g[S.lang], {
          style: "polaroid", cls: "gallery__item" + (i % 3 === 1 ? " gallery__item--tall" : ""), cap: g[S.lang], motion: ["zin", "pan", "zout", "spin"][i % 4], depth: [20, 60, 35, 80][i % 4],
          attrs: i >= GALLERY.length ? 'aria-hidden="true"' : "", sizes: "420px" })).join("")}
      </div>
    </section>

    ${ctaBand(b("home.cta_title"), b("home.cta_text"), b("home.cta_button"), "#/ven-a-nicaragua", "san-juan-del-sur")}
    `;
  }

  // ------------------------------------------------------------ SOBRE MÍ
  function viewAbout() {
    setTitle(u().nav.about, b("about.title"));
    const sec = n => ({ t: b(`about.s${n}_title`), x: b(`about.s${n}_text`) });
    const s1 = sec(1), s2 = sec(2), s3 = sec(3), s4 = sec(4), s5 = sec(5);
    return `
    <section class="phead phead--about">
      <div class="wrap phead__grid">
        <div class="phead__text reveal">
          <p class="kicker">${esc(u().nav.about)}</p>
          <h1 class="h-hero">${esc(b("about.title"))}</h1>
          <div class="prose prose--lead">${fmt(b("about.intro"))}</div>
        </div>
        ${art("walter-microfono", "Walter Espinoza", { style: "arch", cls: "phead__pic", fx: "iris", eager: true, motion: "zout", depth: 40, deco: ["tropic", "stamp"], place: "Granada", cap: `Walter Espinoza · ${b("contact.signature_role")}`, sizes: "(min-width: 900px) 38vw, 90vw" })}
      </div>
    </section>

    <section class="chapter wrap">
      <div class="chapter__num reveal"><b>15</b><span>${esc(u().years)}</span><small>${esc(u().yearsLabel)}</small></div>
      <div class="chapter__body reveal" style="--d:100ms"><h2 class="h-lg">${esc(s1.t)}</h2><div class="prose">${fmt(s1.x)}</div></div>
    </section>

    <section class="chapter chapter--pic wrap">
      ${art("walter-lancha", "Walter Espinoza", { style: "tape", cls: "chapter__photo", fx: "wipe", tilt: true, motion: "par", depth: 70, deco: ["stamp", "voyage"], place: "Río San Juan", sizes: "(min-width: 900px) 40vw, 90vw" })}
      <div class="chapter__body reveal" style="--d:100ms"><h2 class="h-lg">${esc(s2.t)}</h2><div class="prose">${fmt(s2.x)}</div></div>
    </section>

    <section class="philo">
      <div class="wrap philo__in reveal">
        <h2 class="h-lg">${esc(s3.t)}</h2>
        <div class="prose prose--big">${fmt(s3.x)}</div>
      </div>
    </section>

    <section class="chapter wrap">
      <div class="chapter__body chapter__body--wide reveal"><h2 class="h-lg">${esc(s4.t)}</h2><div class="prose prose--cols">${fmt(s4.x)}</div></div>
    </section>

    <section class="invite">
      <div class="invite__bg">${pic("crater-aereo", "", { sizes: "100vw" })}</div>
      <div class="wrap invite__in reveal">
        <h2 class="h-xl">${esc(s5.t)}</h2>
        <div class="prose prose--lead">${fmt(s5.x)}</div>
        <p class="invite__sig">Walter Espinoza</p>
        <div class="btns">
          <a class="btn btn--sun" href="#/ven-a-nicaragua">${esc(b("home.cta_button"))} ${ARROW}</a>
          <a class="btn btn--ghost-light" href="#/contacto">${esc(u().nav.contact)}</a>
        </div>
      </div>
    </section>`;
  }

  // ------------------------------------------------------------ VEN A NICARAGUA
  function viewVen() {
    const title = b("ven.title") || u().nav.ven;
    setTitle(title, b("ven.intro"));
    const yt = set("youtube_id");
    return `
    <section class="phead phead--ven">
      <div class="phead__bg">${pic("crater-aereo", "", { eager: true, sizes: "100vw" })}</div>
      <div class="wrap phead__in reveal">
        <p class="kicker kicker--light">${esc(b("brand.slogan"))}</p>
        <h1 class="h-hero">${words(title)}</h1>
        <p class="phead__lead">${esc(b("ven.intro"))}</p>
      </div>
    </section>

    ${S.d.tours.length ? `<section class="explore">
      <div class="wrap explore__in">
        <div class="explore__list reveal">
          <p class="kicker">${esc(u().exploreKicker(S.d.tours.length))}</p>
          <ol>${S.d.tours.map((t, i) => `<li><a href="${tourUrl(t)}" data-r="${i}" style="--c:${ROUTE_COLORS[i % ROUTE_COLORS.length]}">
            <span class="explore__n">${String(i + 1).padStart(2, "0")}</span>
            <span class="explore__t"><b>${esc(f(t, "title"))}</b><small>${esc(f(t, "duration"))}</small></span>${ARROW}</a></li>`).join("")}</ol>
          <p class="explore__hint">${esc(u().exploreHint)}</p>
        </div>
        <div class="explore__map reveal" style="--d:120ms">${window.WE_MAP.renderAll(S.d.tours, P(), { lang: S.lang, label: u().exploreMap, colors: ROUTE_COLORS })}</div>
      </div>
    </section>` : ""}

    <section class="catalog wrap">
      ${S.d.tours.map((t, i) => {
        const map = window.WE_MAP.render(t, P(), { lang: S.lang, label: u().route + ": " + f(t, "title") });
        return `<article class="crow reveal${i % 2 ? " crow--flip" : ""}">
          ${art(t.cover_image, "", { style: "offset", cls: "crow__pic", href: tourUrl(t), attrs: 'tabindex="-1" aria-hidden="true"', fx: i % 2 ? "wipe" : "curtain", tilt: true, motion: ["par", "zin", "pan", "zout", "spin"][i % 5], depth: 45, deco: [["voyage"], ["tropic"], ["stamp"]][i % 3], place: f(t, "title"), sizes: "(min-width: 1000px) 46vw, 92vw",
            extra: nDays(t) ? `<span class="crow__days"><b>${nDays(t)}</b>${esc(u().days)}</span>` : "" })}
          <div class="crow__body">
            <p class="crow__idx">${String(i + 1).padStart(2, "0")} / ${String(S.d.tours.length).padStart(2, "0")} · ${esc(f(t, "duration"))}</p>
            <h2 class="h-lg"><a href="${tourUrl(t)}">${esc(f(t, "title"))}</a></h2>
            ${f(t, "tagline") ? `<p class="crow__tag">${esc(f(t, "tagline"))}</p>` : ""}
            <div class="prose">${fmt(f(t, "intro").split(/\n\s*\n/)[0])}</div>
            <a class="btn btn--sky" href="${tourUrl(t)}">${esc(u().seeTour)} ${ARROW}</a>
          </div>
          <div class="crow__map" aria-hidden="true">${map}</div>
        </article>`;
      }).join("")}
    </section>

    ${yt ? `<section class="video">
      <div class="wrap video__in">
        <p class="kicker kicker--light reveal">${esc(u().videoKicker)}</p>
        <div class="video__frame reveal ambient" data-yt="${esc(yt)}" style="--src:url('${absUrl(imgSrc("ometepe-concepcion", 900))}')">
          ${pic("ometepe-concepcion", "", { sizes: "(min-width: 1100px) 1000px, 92vw" })}
          <button type="button" class="video__play"><span class="video__btn">▶</span><span>${esc(u().video)}</span></button>
        </div>
        <p class="video__note">${esc(u().videoNote)}</p>
      </div>
    </section>` : ""}

    ${ctaBand(b("contact.question_title"), b("contact.question_text"), u().nav.contact, "#/contacto", "solentiname-atardecer")}`;
  }

  // ------------------------------------------------------------ FICHA DE GIRA
  function viewTour(m) {
    const t = S.d.tours.find(x => x.slug === m[1]);
    if (!t) return viewNotFound();
    const title = f(t, "title");
    setTitle(title, f(t, "tagline") || f(t, "intro").slice(0, 160));
    const days = t.days || [];
    const hasLabels = days.some(d => f(d, "label"));
    const others = S.d.tours.filter(x => x.slug !== t.slug);
    const idx = S.d.tours.indexOf(t);
    const waMsg = u().waTourMsg(title);
    const map = window.WE_MAP.render(t, P(), { lang: S.lang, label: u().route + ": " + title });
    const info = (label, text) => text ? `<div class="tinfo__item reveal"><h3>${esc(label)}</h3>${fmt(text)}</div>` : "";

    return `
    <article class="tour">
      <header class="thero">
        <div class="thero__bg">${pic(t.cover_image, title, { eager: true, sizes: "100vw" })}</div>${placeChip(t.cover_image).replace('class="pchip"', 'class="pchip pchip--hero"')}
        <div class="thero__shade"></div>
        <div class="wrap thero__in">
          <a class="thero__back" href="#/ven-a-nicaragua">← ${esc(u().back)}</a>
          <p class="thero__meta"><span class="chip">${esc(f(t, "duration"))}</span><span>${String(idx + 1).padStart(2, "0")} / ${String(S.d.tours.length).padStart(2, "0")}</span></p>
          <h1 class="h-hero">${words(title)}</h1>
          ${f(t, "tagline") ? `<p class="thero__tag">${esc(f(t, "tagline"))}</p>` : ""}
        </div>
      </header>

      <div class="tbar"><div class="wrap tbar__in">
        <span class="tbar__title">${esc(title)}</span>
        <a class="btn btn--wa btn--sm" href="${waLink(waMsg)}" target="_blank" rel="noopener">${ICONS.wa} ${esc(u().requestProgram)}</a>
      </div></div>

      <section class="wrap tintro${t.card_image && t.card_image !== t.cover_image ? " tintro--pic" : ""}">
        <div class="prose prose--lead reveal">${fmt(f(t, "intro"))}</div>
        ${t.card_image && t.card_image !== t.cover_image ? art(t.card_image, "", { style: "polaroid", cls: "tintro__art", cap: f(t, "duration"), fx: "focus", tilt: true, motion: "zin", depth: 90, deco: ["tag", "tropic"], sizes: "(min-width: 900px) 30vw, 80vw" }) : ""}
      </section>

      <section class="wrap tplan">
        <div class="tplan__map">
          <div class="tplan__sticky">
            <p class="kicker">${esc(u().route)}</p>
            ${map}
          </div>
        </div>
        <div class="tplan__days">
          <h2 class="h-lg reveal">${esc(f(t, "itinerary_title") || u().itinerary)}</h2>
          <ol class="days">
            ${days.map((d, i) => `<li class="day reveal" data-places="${esc((d.places || []).join(","))}">
              <span class="day__lab">${esc(hasLabels ? f(d, "label") : `${u().stage} ${i + 1}`)}</span>
              <div><h3>${esc(f(d, "title"))}</h3>${fmt(f(d, "body"))}</div>
            </li>`).join("")}
          </ol>
        </div>
      </section>

      ${(f(t, "closing_title") || f(t, "closing") || f(t, "motto")) ? `<section class="tclose">
        <div class="wrap tclose__in reveal">
          ${f(t, "closing_title") ? `<h2 class="h-xl">${esc(f(t, "closing_title"))}</h2>` : ""}
          ${fmt(f(t, "closing"))}
          ${f(t, "motto") ? `<p class="tclose__motto">${esc(f(t, "motto"))}</p>` : ""}
        </div>
      </section>` : ""}

      ${(t.show_services || f(t, "recommendations") || (t.price_visible && f(t, "price")) || f(t, "conditions")) ? `<section class="wrap tinfo">
        ${t.price_visible ? info(u().price, f(t, "price")) : ""}
        ${t.show_services ? info(u().included, f(t, "included")) : ""}
        ${t.show_services ? info(u().excluded, f(t, "excluded")) : ""}
        ${info(u().recommendations, f(t, "recommendations"))}
        ${info(u().conditions, f(t, "conditions"))}
      </section>` : ""}

      <section class="tcta wrap reveal">
        <div class="tcta__text">
          <h2 class="h-lg">${esc(u().requestProgram)}</h2>
          ${fmt(f(t, "cta"))}
        </div>
        <div class="btns">
          <a class="btn btn--wa" href="${waLink(waMsg)}" target="_blank" rel="noopener">${ICONS.wa} ${esc(u().writeWa)}</a>
          <a class="btn btn--line" href="${mailLink(u().mailSubject(title))}">${esc(u().writeMail)}</a>
          ${t.pdf_url ? `<a class="btn btn--line" href="${esc(t.pdf_url)}" target="_blank" rel="noopener">${esc(u().pdf)}</a>` : ""}
        </div>
      </section>

      <div class="wrap cform-wrap">${contactForm(t.slug, true)}</div>

      <section class="tmore wrap">
        <h2 class="h-lg reveal">${esc(u().otherTours)}</h2>
        <div class="tgrid tgrid--4">${others.map(tourCard).join("")}</div>
      </section>
    </article>`;
  }

  // ------------------------------------------------------------ PREGUNTAS FRECUENTES
  function viewFaq() {
    setTitle(b("faq.title"), b("faq.subtitle"));
    const cats = [];
    S.d.faqs.forEach(q => {
      const c = f(q, "category");
      let g = cats.find(x => x.name === c);
      if (!g) { g = { name: c, items: [] }; cats.push(g); }
      g.items.push(q);
    });
    const sources = b("faq.sources") || (S.d.blocks["faq.sources"] || {}).es || "";
    return `
    <section class="phead phead--plain">
      <div class="wrap reveal">
        <p class="kicker">${esc(b("faq.subtitle"))}</p>
        <h1 class="h-hero">${esc(b("faq.title"))}</h1>
        <aside class="notice"><b>!</b><p>${esc(b("faq.disclaimer"))}</p></aside>
      </div>
    </section>
    <section class="faq wrap">
      <nav class="faq__nav" aria-label="${esc(u().faqCats)}">
        <p class="kicker">${esc(u().faqCats)}</p>
        ${cats.map((c, i) => `<a href="#/preguntas-frecuentes" data-jump="cat-${i}"><span>${String.fromCharCode(65 + i)}</span>${esc(c.name)}</a>`).join("")}
      </nav>
      <div class="faq__list">
        ${cats.map((c, i) => `<section class="faq__cat" id="cat-${i}">
          <h2 class="h-md"><span>${String.fromCharCode(65 + i)}</span>${esc(c.name)}</h2>
          ${c.items.map(q => `<details class="qa"><summary>${esc(f(q, "question"))}<i aria-hidden="true"></i></summary><div class="qa__a">${fmt(f(q, "answer"))}</div></details>`).join("")}
        </section>`).join("")}
        <section class="faq__meta">
          <h2 class="h-md">${esc(b("faq.updated_label"))}</h2>
          ${fmt(b("faq.updated"))}
          ${sources ? `<h3>${esc(u().sources)}</h3><ul class="sources">${sources.split("\n").filter(Boolean).map(l => {
            const [n, ...r] = l.split("::"); const url = r.join("::").trim();
            return `<li><a href="${esc(url)}" target="_blank" rel="noopener">${esc(n.trim())}</a></li>`;
          }).join("")}</ul>` : ""}
        </section>
      </div>
    </section>
    ${ctaBand(b("contact.question_title"), b("contact.question_text"), u().nav.contact, "#/contacto", "solentiname-muelle")}`;
  }

  // ------------------------------------------------------------ CONTACTO
  function viewContact() {
    setTitle(u().nav.contact, b("contact.title"));
    const ch = [
      ["wa", waLink(u().waMsg), set("whatsapp_display")],
      ["mail", mailLink(""), set("email")],
      ["messenger", set("messenger_url"), set("messenger_url").replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")],
      ["fb", set("facebook_url"), set("facebook_url").replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")],
      ["ig", set("instagram_url"), "@" + set("instagram_url").replace(/\/$/, "").split("/").pop()]
    ].filter(c => c[1]);
    return `
    <section class="contact">
      <div class="contact__bg">${pic("solentiname-muelle", "", { eager: true, sizes: "100vw" })}</div>
      <div class="wrap contact__grid">
        <div class="contact__text reveal">
          <p class="kicker kicker--light">${esc(u().nav.contact)}</p>
          <h1 class="h-hero">${esc(b("contact.title"))}</h1>
          <div class="prose prose--lead">${fmt(b("contact.text"))}</div>
          <p class="contact__sig"><b>${esc(b("contact.signature_name"))}</b><br>${esc(b("contact.signature_role"))}<br>WE Tours &amp; Travels</p>
        </div>
        <div class="contact__card reveal" style="--d:120ms">
          <h2 class="h-md">${esc(b("contact.channels_title"))}</h2>
          <ul class="channels">
            ${ch.map(([k, href, label]) => `<li><a class="ch ch--${k}" href="${esc(href)}"${k === "mail" ? "" : ' target="_blank" rel="noopener"'}>
              <span class="ch__ico">${ICONS[k]}</span><span class="ch__t"><b>${esc(u().channels[k])}</b><small>${esc(label).replace(/(\w@|\/|_(?=\w))/g, "$1<wbr>")}</small></span>${ARROW}</a></li>`).join("")}
          </ul>
          <div class="contact__q">
            <h3>${esc(b("contact.question_title"))}</h3>
            <p>${esc(b("contact.question_text"))}</p>
          </div>
        </div>
      </div>
      <p class="contact__close wrap reveal">${esc(b("contact.closing"))}</p>
    </section>
    <div class="wrap cform-wrap">${contactForm("")}</div>`;
  }


  // ------------------------------------------------------------ formulario de contacto
  // Envía a la función «contacto» de Supabase, que guarda una copia y avisa por correo.
  const FORM_UI = {
    es: {
      kicker: "Formulario de contacto", title: "Escríbame directamente desde aquí",
      lead: "Cuénteme qué le interesa y le responderé personalmente por correo o WhatsApp.",
      name: "Nombre completo", email: "Correo electrónico", phone: "WhatsApp o teléfono", phoneHint: "Opcional, con código de país",
      country: "País de residencia", tour: "Gira de interés", tourAny: "Otra / aún no lo sé", message: "Su mensaje",
      msgPh: "Fechas aproximadas, número de personas, preguntas…",
      consent: "Acepto que WE Tours & Travels use estos datos solo para responder mi consulta.",
      send: "Enviar mensaje", sending: "Enviando…",
      okT: "¡Gracias! Su mensaje fue enviado.", okP: "Walter Espinoza le responderá personalmente lo antes posible.", again: "Enviar otro mensaje",
      err: "No se pudo enviar el mensaje. Inténtelo de nuevo o escríbame por WhatsApp.", errSlow: "Espere un momento antes de enviar otro mensaje.",
      req: "Complete los campos obligatorios.", wa: "Escribir por WhatsApp"
    },
    de: {
      kicker: "Kontaktformular", title: "Schreiben Sie mir direkt hier",
      lead: "Erzählen Sie mir, wofür Sie sich interessieren. Ich antworte Ihnen persönlich per E-Mail oder WhatsApp.",
      name: "Vollständiger Name", email: "E-Mail-Adresse", phone: "WhatsApp oder Telefon", phoneHint: "Optional, mit Ländervorwahl",
      country: "Wohnsitzland", tour: "Gewünschte Rundreise", tourAny: "Andere / weiß ich noch nicht", message: "Ihre Nachricht",
      msgPh: "Ungefähre Reisedaten, Anzahl der Personen, Fragen …",
      consent: "Ich bin einverstanden, dass WE Tours & Travels diese Angaben nur zur Beantwortung meiner Anfrage verwendet.",
      send: "Nachricht senden", sending: "Wird gesendet …",
      okT: "Vielen Dank! Ihre Nachricht wurde gesendet.", okP: "Walter Espinoza wird Ihnen so bald wie möglich persönlich antworten.", again: "Weitere Nachricht senden",
      err: "Die Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie mir per WhatsApp.", errSlow: "Bitte warten Sie einen Moment, bevor Sie eine weitere Nachricht senden.",
      req: "Bitte füllen Sie die Pflichtfelder aus.", wa: "Per WhatsApp schreiben"
    }
  };
  function contactForm(slug, compact) {
    const L = FORM_UI[S.lang] || FORM_UI.es;
    const opts = S.d.tours.map(t => `<option value="${esc(t.slug)}"${t.slug === slug ? " selected" : ""}>${esc(f(t, "title"))}</option>`).join("");
    const id = "cf" + Math.random().toString(36).slice(2, 7);
    return `<section class="cform${compact ? " cform--tour" : ""} reveal">
      <div class="cform__head">
        <p class="kicker">${esc(L.kicker)}</p>
        <h2 class="h-lg">${esc(L.title)}</h2>
        <p>${esc(L.lead)}</p>
      </div>
      <form class="cform__f" novalidate data-t0="">
        <label class="cf"><span>${esc(L.name)} *</span><input name="name" autocomplete="name" required maxlength="120"></label>
        <label class="cf"><span>${esc(L.email)} *</span><input name="email" type="email" autocomplete="email" required maxlength="160"></label>
        <label class="cf"><span>${esc(L.phone)}</span><input name="phone" type="tel" autocomplete="tel" maxlength="40" placeholder="${esc(L.phoneHint)}"></label>
        <label class="cf"><span>${esc(L.country)}</span><input name="country" autocomplete="country-name" maxlength="80"></label>
        <label class="cf cf--wide"><span>${esc(L.tour)}</span><select name="tour"><option value="">${esc(L.tourAny)}</option>${opts}</select></label>
        <label class="cf cf--wide"><span>${esc(L.message)} *</span><textarea name="message" rows="5" required maxlength="4000" placeholder="${esc(L.msgPh)}"></textarea></label>
        <label class="cf-hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
        <label class="cf-check cf--wide"><input type="checkbox" name="consent" required><span>${esc(L.consent)} *</span></label>
        <p class="cf-msg cf--wide" role="status" aria-live="polite"></p>
        <div class="cf--wide cf-actions"><button class="btn btn--sky" type="submit">${esc(L.send)} ${ARROW}</button></div>
      </form>
      <div class="cform__ok" hidden>
        <span class="cform__okico">${ICONS.mail || ""}</span>
        <h3>${esc(L.okT)}</h3><p>${esc(L.okP)}</p>
        <button class="btn btn--line" type="button" data-again>${esc(L.again)}</button>
      </div>
    </section>`;
  }
  function bindForms() {
    const L = FORM_UI[S.lang] || FORM_UI.es;
    $$(".cform__f").forEach(form => {
      form.dataset.t0 = String(Date.now());
      const box = form.closest(".cform"), msg = $(".cf-msg", form), btn = $("button[type=submit]", form);
      const say = (t, bad) => { msg.textContent = t; msg.classList.toggle("is-bad", !!bad); };
      form.addEventListener("submit", async e => {
        e.preventDefault();
        const d = Object.fromEntries(new FormData(form).entries());
        const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email || "");
        $$("[required]", form).forEach(el => el.classList.toggle("is-bad", el.type === "checkbox" ? !el.checked : !el.value.trim() || (el.name === "email" && !okEmail)));
        if (!d.name.trim() || !okEmail || !d.message.trim() || !d.consent) return say(L.req, true);
        btn.disabled = true; const label = btn.innerHTML; btn.textContent = L.sending; say("");
        try {
          const C = window.WE_CONFIG;
          const r = await fetch(`${C.supabaseUrl}/functions/v1/contacto`, {
            method: "POST",
            headers: { "Content-Type": "application/json", apikey: C.supabaseKey },
            body: JSON.stringify({ name: d.name, email: d.email, phone: d.phone, country: d.country, tour: d.tour, message: d.message,
              website: d.website, lang: S.lang, elapsed: Date.now() - +form.dataset.t0, page: location.hash })
          });
          if (r.status === 429) throw new Error("slow");
          const j = await r.json().catch(() => ({}));
          if (!r.ok || !j.ok) throw new Error("fail");
          form.reset(); form.hidden = true; $(".cform__ok", box).hidden = false;
          box.scrollIntoView({ behavior: "smooth", block: "center" });
        } catch (err) {
          say(err.message === "slow" ? L.errSlow : L.err, true);
          if (err.message !== "slow" && !$(".cf-wa", form)) msg.insertAdjacentHTML("afterend", `<a class="cf-wa cf--wide" href="${waLink(u().waMsg)}" target="_blank" rel="noopener">${ICONS.wa} ${esc(L.wa)}</a>`);
        } finally { btn.disabled = false; btn.innerHTML = label; }
      });
      const again = $("[data-again]", box);
      if (again) again.addEventListener("click", () => { form.hidden = false; $(".cform__ok", box).hidden = true; form.dataset.t0 = String(Date.now()); });
    });
  }

  function viewNotFound() {
    setTitle("404", "");
    return `<section class="phead phead--plain"><div class="wrap"><h1 class="h-hero">404</h1><p>${esc(u().notFound)}</p><p><a class="btn btn--sky" href="#/">${esc(u().toHome)}</a></p></div></section>`;
  }

  // ------------------------------------------------------------ pie
  function renderFooter() {
    const n = u().nav; n.ven = b("ven.title") || n.ven;
    $("#foot").innerHTML = `
      <div class="foot__in wrap">
        <div class="foot__brand">
          <img src="assets/logo-alpha.webp" alt="WE Tours &amp; Travels · Nicaragua · Experiencias inolvidables" width="768" height="512" loading="lazy">
        </div>
        <div class="foot__claim">
          <p class="foot__slogan">${esc(b("brand.slogan"))}</p>
          <p>${esc(b("brand.presentation"))}</p>
        </div>
        <nav class="foot__nav">${Object.keys(HREF).map(k => `<a href="${HREF[k]}">${esc(n[k])}</a>`).join("")}</nav>
        <div class="foot__contact">
          <a href="${waLink(u().waMsg)}" target="_blank" rel="noopener">${ICONS.wa} ${esc(set("whatsapp_display"))}</a>
          <a href="${mailLink("")}">${ICONS.mail} ${esc(set("email"))}</a>
          <span class="foot__social">
            ${set("facebook_url") ? `<a href="${esc(set("facebook_url"))}" target="_blank" rel="noopener" aria-label="Facebook">${ICONS.fb}</a>` : ""}
            ${set("messenger_url") ? `<a href="${esc(set("messenger_url"))}" target="_blank" rel="noopener" aria-label="Messenger">${ICONS.messenger}</a>` : ""}
            ${set("instagram_url") ? `<a href="${esc(set("instagram_url"))}" target="_blank" rel="noopener" aria-label="Instagram">${ICONS.ig}</a>` : ""}
          </span>
        </div>
      </div>
      <div class="foot__base wrap"><span>© ${new Date().getFullYear()} WE Tours &amp; Travels · Walter Espinoza. ${esc(u().rights)}</span>
        <a class="foot__admin" href="admin/" rel="nofollow"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 10V8a6 6 0 1 1 12 0v2M5 10h14v11H5z" fill="none" stroke="currentColor" stroke-width="2"/></svg>${esc(u().admin)}</a></div>`;
  }

  // ------------------------------------------------------------ comportamiento
  let heroTimer = null;
  function stopHero() { if (heroTimer) clearInterval(heroTimer); heroTimer = null; }
  function heroGo(i) {
    const slides = $$(".hero__slide");
    if (!slides.length) return;
    slides.forEach((s, k) => {
      const was = s.classList.contains("is-on");
      s.classList.toggle("is-on", k === i);
      if (was && k !== i) { s.classList.add("is-out"); setTimeout(() => s.classList.remove("is-out"), 1700); }
    });
    $$(".hero__dots button").forEach((d, k) => d.toggleAttribute("aria-current", k === i));
    $(".hero__place span").textContent = HERO[i][S.lang];
    const num = $(".hero__num b"); if (num) num.textContent = String(i + 1).padStart(2, "0");
    $(".hero__coord").textContent = coords(HERO[i].place);
    // precarga la siguiente
    const nx = slides[(i + 1) % slides.length].querySelector("img");
    if (nx) nx.loading = "eager";
  }
  function startHero() {
    const slides = $$(".hero__slide");
    if (slides.length < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0;
    const sec = Math.min(30, Math.max(3, parseFloat(String(set("hero_interval")).replace(",", ".")) || 6.5));
    const h = $(".hero"); if (h) h.style.setProperty("--hero-int", sec + "s");
    heroTimer = setInterval(() => { i = (i + 1) % slides.length; heroGo(i); }, sec * 1000);
    $$(".hero__dots button").forEach(btn => btn.addEventListener("click", () => {
      stopHero(); i = +btn.dataset.go; heroGo(i);
      const h = $(".hero"); if (h) h.classList.add("is-paused");
    }));
  }

  // Inclinación 3D que sigue al cursor (solo con ratón, no en pantallas táctiles)
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  function tiltOn() {
    if (!fine || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    $$(".tilt, .tcard").forEach(el => {
      if (el.dataset.tilt) return; el.dataset.tilt = "1";
      const card = el.classList.contains("tcard");
      const tgt = card ? el : el.querySelector(".art__frame");
      if (!tgt) return;
      const g = document.createElement("span"); g.className = "glare"; g.setAttribute("aria-hidden", "true"); tgt.appendChild(g);
      el.classList.add("tilt");
      el.addEventListener("pointermove", e => {
        const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.classList.add("is-tilting");
        tgt.style.transform = `perspective(900px) rotateX(${((.5 - y) * 7).toFixed(2)}deg) rotateY(${((x - .5) * 9).toFixed(2)}deg)${card ? " translateY(-8px)" : ""}`;
        tgt.style.setProperty("--mx", (x * 100).toFixed(1) + "%"); tgt.style.setProperty("--my", (y * 100).toFixed(1) + "%");
      });
      el.addEventListener("pointerleave", () => { el.classList.remove("is-tilting"); tgt.style.transform = ""; });
    });
  }

  let io = null;
  function afterRender() {
    // aparición al hacer scroll
    if (io) io.disconnect();
    io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    $$(".reveal, .map, [data-fx]").forEach(el => io.observe(el));
    tiltOn();
    motionCollect(); motionKick();
    if (window.WE_THEMES) WE_THEMES.refresh(S.lang);
    bindForms();

    // contadores
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cio = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      cio.unobserve(e.target);
      const el = e.target, to = +el.dataset.count;
      if (reduce || !to) return;
      const t0 = performance.now(), dur = 1400;
      const step = now => {
        const k = Math.min(1, (now - t0) / dur), v = Math.round(to * (1 - Math.pow(1 - k, 3)));
        el.textContent = v;
        if (k < 1) requestAnimationFrame(step);
      };
      el.textContent = "0"; requestAnimationFrame(step);
    }), { threshold: 0.6 });
    $$("[data-count]").forEach(el => cio.observe(el));

    // mapa general: resaltar la ruta de la gira señalada
    const all = $(".map--all");
    if (all) {
      const hot = i => {
        all.classList.toggle("has-hot", i != null);
        $$(".map__r", all).forEach(g => g.classList.toggle("is-hot", g.dataset.r === String(i)));
        $$(".explore__list a").forEach(a => a.classList.toggle("is-hot", a.dataset.r === String(i)));
      };
      $$(".explore__list a").forEach(a => {
        a.addEventListener("mouseenter", () => hot(a.dataset.r));
        a.addEventListener("focus", () => hot(a.dataset.r));
        a.addEventListener("mouseleave", () => hot(null));
        a.addEventListener("blur", () => hot(null));
      });
    }

    // entrada suave de cada página
    const m = $("#main");
    m.classList.remove("enter"); void m.offsetWidth; m.classList.add("enter");
    fxScroll();

    startHero();

    // testimonios: original / traducción
    $$(".voice__toggle").forEach(btn => btn.addEventListener("click", () => {
      const fig = btn.closest(".voice");
      const tr = fig.querySelector("blockquote:not(.voice__orig)"), or = fig.querySelector(".voice__orig");
      const showOrig = or.hidden;
      or.hidden = !showOrig; tr.hidden = showOrig;
      btn.textContent = showOrig ? btn.dataset.b : btn.dataset.a;
      fig.querySelector(".voice__note").textContent = showOrig ? u().original : u().translation;
    }));
    const more = $(".voices__more");
    if (more) more.addEventListener("click", () => {
      const hidden = $$(".voice--more");
      const open = hidden[0] && hidden[0].hidden;
      hidden.forEach(h => { h.hidden = !open; if (open) h.classList.add("in"); });
      more.textContent = open ? more.dataset.b : `${more.dataset.a} (${hidden.length})`;
    });

    // video con fachada (no carga YouTube hasta que el visitante lo pide)
    $$(".video__frame").forEach(fr => fr.querySelector(".video__play").addEventListener("click", () => {
      fr.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(fr.dataset.yt)}?autoplay=1&rel=0" title="YouTube" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
    }));

    // FAQ: saltos a categoría sin romper el enrutador
    $$("[data-jump]").forEach(a => a.addEventListener("click", e => {
      e.preventDefault();
      const el = document.getElementById(a.dataset.jump);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }));

    // ficha: resaltar en el mapa los lugares del día visible
    const daysEls = $$(".day[data-places]");
    if (daysEls.length) {
      const dio = new IntersectionObserver(es => es.forEach(e => {
        if (!e.isIntersecting) return;
        daysEls.forEach(d => d.classList.toggle("is-cur", d === e.target));
        const ids = (e.target.dataset.places || "").split(",");
        $$(".tplan .map__stop").forEach(st => st.classList.toggle("is-hot", ids.includes(st.dataset.p)));
      }), { rootMargin: "-45% 0px -45% 0px" });
      daysEls.forEach(d => dio.observe(d));
    }

    // barra fija de la ficha
    const bar = $(".tbar");
    if (bar) {
      const hero = $(".thero");
      const bio = new IntersectionObserver(([e]) => bar.classList.toggle("is-on", !e.isIntersecting));
      bio.observe(hero);
    }

    closeMenu();
  }

  function closeMenu() {
    document.body.classList.remove("menu-open");
    const bt = $(".burger"); if (bt) bt.setAttribute("aria-expanded", "false");
  }

  function setLang(l, rerender) {
    S.lang = l === "de" ? "de" : "es";
    if (!PREVIEW) { try { localStorage.setItem("we-lang", S.lang); } catch (e) {} }
    if (rerender) render(false);
  }

  function initialLang() {
    const q = new URLSearchParams(location.search).get("lang");
    if (q) return q;
    try { const s = localStorage.getItem("we-lang"); if (s) return s; } catch (e) {}
    return (navigator.language || "es").toLowerCase().startsWith("de") ? "de" : "es";
  }

  // cabecera compacta al bajar
  const PAR = ".hero__slides, .promise__bg, .cta__bg, .invite__bg, .phead__bg, .thero__bg, .contact__bg";
  const noMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let ticking = false;
  function fxScroll() {
    ticking = false;
    const y = window.scrollY, H = document.documentElement.scrollHeight - innerHeight;
    document.body.classList.toggle("scrolled", y > 40);
    const bar = $(".progress"); if (bar) bar.style.transform = `scaleX(${H > 0 ? Math.min(1, y / H) : 0})`;
    if (!noMotion) motionKick();
  }

  // ------------------------------------------------------------ motor de movimiento
  // Cada elemento recibe --p: -1 al entrar por abajo, 0 en el centro de la pantalla, 1 al salir por arriba.
  // El valor se suaviza con inercia, así el zoom y el parallax se sienten fluidos y no a saltos.
  // La portada recibe --hp (0 → 1 mientras se baja) y --hmx/--hmy con la posición del ratón.
  let MO = [], moRaf = 0;
  function motionCollect() {
    MO = []; // las fotos se animan solas (CSS); el scroll solo atenúa el texto de la portada
    const hero = $(".hero");
    if (hero) MO.push({ el: hero, box: hero, cur: null, hero: true });
  }
  function motionStep() {
    moRaf = 0;
    let moving = false;
    const vh = innerHeight;
    for (const m of MO) {
      const r = m.box.getBoundingClientRect();
      if (!m.hero && (r.bottom < -250 || r.top > vh + 250)) { m.cur = null; continue; }
      const target = m.hero ? Math.min(1, Math.max(0, -r.top / r.height))
        : Math.max(-1, Math.min(1, -((r.top + r.height / 2) - vh / 2) / (vh / 2 + r.height / 2)));
      m.cur = m.cur == null ? target : m.cur + (target - m.cur) * 0.14;
      if (Math.abs(target - m.cur) > 0.0005) moving = true; else m.cur = target;
      m.el.style.setProperty(m.hero ? "--hp" : "--p", m.cur.toFixed(4));
    }
    if (moving) moRaf = requestAnimationFrame(motionStep);
  }
  function motionKick() { if (!moRaf) moRaf = requestAnimationFrame(motionStep); }
  // ratón sobre la portada: las fotos se desplazan levemente en sentido contrario (profundidad)
  document.addEventListener("pointermove", e => {
    if (noMotion || !fine) return;
    const h = e.target.closest && e.target.closest(".hero");
    if (!h) return;
    const r = h.getBoundingClientRect();
    h.style.setProperty("--hmx", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
    h.style.setProperty("--hmy", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
  }, { passive: true });

  // ------------------------------------------------------------ transición entre páginas (cortina)
  function pageTransition(fn) {
    const o = $(".ptrans");
    if (noMotion || !o || !S.d) return fn();
    o.classList.remove("is-out"); void o.offsetWidth; o.classList.add("is-in");
    setTimeout(() => {
      fn();
      o.classList.remove("is-in"); o.classList.add("is-out");
      setTimeout(() => o.classList.remove("is-out"), 900);
    }, 520);
  }
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(fxScroll); } }, { passive: true });
  window.addEventListener("resize", () => requestAnimationFrame(fxScroll));

  $$(".lang button").forEach(btn => btn.addEventListener("click", () => setLang(btn.dataset.lang, true)));
  $(".burger").addEventListener("click", () => {
    const open = !document.body.classList.contains("menu-open");
    document.body.classList.toggle("menu-open", open);
    $(".burger").setAttribute("aria-expanded", String(open));
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });
  window.addEventListener("hashchange", () => pageTransition(() => render(true)));

  // Lo usa la animación de bienvenida al elegir idioma
  window.WE_APP = {
    lang: () => S.lang,
    setLang: l => setLang(l, !!S.d)
  };

  setLang(initialLang(), false);
  window.WE_DATA.load().then(d => {
    S.d = d;
    document.body.dataset.source = d.source;
    if (window.WE_THEMES) WE_THEMES.init(d.settings, S.lang);
    render(false);
  });
})();
