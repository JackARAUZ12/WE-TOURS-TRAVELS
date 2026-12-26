/* WE Tours & Travels · Panel administrativo (Supabase Auth + RLS) */
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

const C = window.WE_CONFIG;
const sb = createClient(C.supabaseUrl, C.supabaseKey);
const BUCKET = C.mediaBucket || "media";
const PLACES = window.WE_PLACES || {};
const SITE = new URL("../", location.href).href;

// Fotos incluidas en el sitio (carpeta assets/img)
const BUILTIN = ["cerro-negro-trekking", "cerro-negro-boarding", "crater-aereo", "trekking-grupo", "granada-atardecer",
  "leon-catedral", "ometepe-concepcion", "ometepe-playa", "san-juan-del-sur", "el-castillo", "flor-de-cana",
  "los-guatuzos", "solentiname-islas", "solentiname-ocaso", "solentiname-atardecer", "solentiname-muelle",
  "solentiname-petroglifos", "solentiname-cabanas", "solentiname-archipielago", "solentiname-san-fernando",
  "portada-isletas", "walter-lancha", "walter-microfono", "walter-retrato"];

const $ = (s, el) => (el || document).querySelector(s);
const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const app = $("#app");

function toast(msg, bad) {
  const t = $("#toast"); t.textContent = msg; t.className = "on" + (bad ? " bad" : "");
  clearTimeout(toast._t); toast._t = setTimeout(() => (t.className = ""), 3200);
}
function imgUrl(v) {
  if (!v) return "";
  return /^https?:\/\//.test(v) ? v : `${SITE}assets/img/${v}-900.webp`;
}
async function must(p) {
  const { data, error } = await p;
  if (error) { toast(error.message, true); throw error; }
  return data;
}

// ------------------------------------------------------------------ sesión
let SECTION = "tours";

async function boot() {
  const { data: { session } } = await sb.auth.getSession();
  sb.auth.onAuthStateChange((ev, s) => {
    if (ev === "PASSWORD_RECOVERY") return viewNewPassword();
    if (ev === "SIGNED_OUT") viewLogin();
  });
  if (location.hash.includes("type=recovery")) return; // lo atiende onAuthStateChange
  session ? enter() : viewLogin();
}

function viewLogin(note, bad) {
  app.innerHTML = `<div class="login"><form class="login__card" id="lf">
    <img src="../assets/logo-alpha.webp" alt="WE Tours &amp; Travels">
    <h1>Panel administrativo</h1>
    <div class="f"><label for="em">Correo electrónico</label><input id="em" type="email" autocomplete="username" required></div>
    <div class="f"><label for="pw">Contraseña</label><input id="pw" type="password" autocomplete="current-password" minlength="8"></div>
    <button class="btn" style="width:100%;justify-content:center" type="submit">Entrar</button>
    <div class="login__links">
      <button type="button" id="first">Primer acceso: crear contraseña</button>
      <button type="button" id="forgot">Olvidé mi contraseña</button>
    </div>
    ${note ? `<p class="msg${bad ? " msg--bad" : " msg--ok"}">${esc(note)}</p>` : ""}
  </form></div>`;
  const em = $("#em"), pw = $("#pw");
  $("#lf").addEventListener("submit", async e => {
    e.preventDefault();
    const { error } = await sb.auth.signInWithPassword({ email: em.value.trim(), password: pw.value });
    if (error) return viewLogin(error.message === "Invalid login credentials" ? "Correo o contraseña incorrectos." : error.message, true);
    enter();
  });
  $("#first").addEventListener("click", async () => {
    if (!em.value || pw.value.length < 8) return viewLogin("Escribe tu correo autorizado y una contraseña nueva de al menos 8 caracteres; luego pulsa «Primer acceso».", true);
    const { data, error } = await sb.auth.signUp({ email: em.value.trim(), password: pw.value, options: { emailRedirectTo: location.href.split("#")[0] } });
    if (error) return viewLogin(/no permitido|Database error/i.test(error.message) ? "Este correo no está autorizado para el panel." : error.message, true);
    if (data.session) return enter();
    viewLogin("Cuenta creada. Revisa tu correo y confirma la dirección; después podrás entrar.");
  });
  $("#forgot").addEventListener("click", async () => {
    if (!em.value) return viewLogin("Escribe tu correo y vuelve a pulsar «Olvidé mi contraseña».", true);
    await sb.auth.resetPasswordForEmail(em.value.trim(), { redirectTo: location.href.split("#")[0] });
    viewLogin("Si el correo está registrado, recibirás un enlace para crear una nueva contraseña.");
  });
}

function viewNewPassword() {
  app.innerHTML = `<div class="login"><form class="login__card" id="np">
    <img src="../assets/logo-we-tours.webp" alt=""><h1>Nueva contraseña</h1>
    <div class="f"><label for="p1">Contraseña nueva (mínimo 8 caracteres)</label><input id="p1" type="password" minlength="8" required autocomplete="new-password"></div>
    <button class="btn" type="submit">Guardar</button></form></div>`;
  $("#np").addEventListener("submit", async e => {
    e.preventDefault();
    const { error } = await sb.auth.updateUser({ password: $("#p1").value });
    if (error) return toast(error.message, true);
    toast("Contraseña actualizada"); history.replaceState(null, "", location.pathname); enter();
  });
}

async function enter() {
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return viewLogin();
  const { data: adm } = await sb.from("admins").select("email").eq("email", (user.email || "").toLowerCase());
  if (!adm || !adm.length) {
    await sb.auth.signOut();
    return viewLogin("Tu cuenta no tiene permiso de administración.", true);
  }
  shell(user.email);
}

const SECTIONS = [
  ["tours", "Giras"], ["testimonials", "Testimonios"], ["faqs", "Preguntas frecuentes"],
  ["blocks", "Textos del sitio"], ["themes", "Plantillas de temporada"], ["settings", "Contacto y ajustes"], ["media", "Fotos y PDF"]
];

function shell(email) {
  app.innerHTML = `<div class="shell">
    <aside class="side">
      <img src="../assets/logo-wordmark-alpha.webp" alt="WE Tours &amp; Travels">
      <nav>${SECTIONS.map(([k, n]) => `<button type="button" data-s="${k}">${n}</button>`).join("")}</nav>
      <div class="side__foot">
        <a href="${SITE}" target="_blank" rel="noopener">Ver el sitio ↗</a>
        <span>${esc(email)}</span>
        <button type="button" id="out">Cerrar sesión</button>
      </div>
    </aside>
    <main class="main" id="main"></main></div>`;
  $$(".side nav button").forEach(b => b.addEventListener("click", () => go(b.dataset.s)));
  $("#out").addEventListener("click", () => sb.auth.signOut());
  go(SECTION);
}

function go(s) {
  SECTION = s;
  $$(".side nav button").forEach(b => b.toggleAttribute("aria-current", b.dataset.s === s));
  ({ tours: listTours, testimonials: listTestimonials, faqs: listFaqs, blocks: editBlocks, themes: viewThemes, settings: editSettings, media: viewMedia })[s]();
}

// ------------------------------------------------------------------ utilidades de formulario
function field(name, label, value, opts) {
  opts = opts || {};
  const id = "f_" + name;
  const v = esc(value);
  let input;
  if (opts.type === "textarea") input = `<textarea id="${id}" name="${name}" rows="${opts.rows || 4}">${v}</textarea>`;
  else if (opts.type === "check") return `<div class="f"><label class="check"><input type="checkbox" id="${id}" name="${name}" ${value ? "checked" : ""}> ${esc(label)}</label>${opts.hint ? `<p class="hint">${esc(opts.hint)}</p>` : ""}</div>`;
  else if (opts.type === "select") input = `<select id="${id}" name="${name}">${opts.options.map(([k, n]) => `<option value="${esc(k)}"${String(value) === String(k) ? " selected" : ""}>${esc(n)}</option>`).join("")}</select>`;
  else input = `<input id="${id}" name="${name}" type="${opts.type || "text"}" value="${v}"${opts.required ? " required" : ""}${opts.pattern ? ` pattern="${opts.pattern}"` : ""}>`;
  return `<div class="f"><label for="${id}">${esc(label)}</label>${input}${opts.hint ? `<p class="hint">${esc(opts.hint)}</p>` : ""}</div>`;
}
function bi(name, label, obj, opts) {
  return `<div class="grid2">${field(name + "_es", label + " · ES", obj[name + "_es"], opts)}${field(name + "_de", label + " · DE", obj[name + "_de"], opts)}</div>`;
}
function readForm(form) {
  const o = {};
  $$("input, textarea, select", form).forEach(el => {
    if (!el.name || el.closest("[data-skip]")) return;
    if (el.type === "checkbox") o[el.name] = el.checked;
    else if (el.type === "number") o[el.name] = el.value === "" ? null : Number(el.value);
    else o[el.name] = el.value;
  });
  return o;
}
function imageField(name, label, value) {
  return `<div class="f"><label>${esc(label)}</label><div class="imgf" data-img="${name}">
    <img src="${esc(imgUrl(value))}" alt="">
    <input type="hidden" name="${name}" value="${esc(value)}">
    <div class="row"><button type="button" class="btn btn--line btn--sm" data-pick="${name}">Elegir o subir foto</button>
    <small class="hint">${esc(value || "")}</small></div></div></div>`;
}
function bindImageFields(root) {
  $$("[data-pick]", root).forEach(b => b.addEventListener("click", () => pickImage(v => {
    const box = $(`[data-img="${b.dataset.pick}"]`, root);
    $("input", box).value = v; $("img", box).src = imgUrl(v); $("small", box).textContent = v;
  })));
}

function modal(title, html) {
  const m = document.createElement("div");
  m.className = "modal";
  m.innerHTML = `<div class="modal__box" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="modal__h"><h2>${esc(title)}</h2><button type="button" class="btn btn--ghost" data-close>Cerrar ✕</button></div>${html}</div>`;
  document.body.appendChild(m);
  const close = () => m.remove();
  m.addEventListener("click", e => { if (e.target === m || e.target.closest("[data-close]")) close(); });
  return { el: m, close };
}

// ------------------------------------------------------------------ fotos
async function resizeToWebp(file) {
  if (!/^image\//.test(file.type) || file.type === "image/gif") return file;
  try {
    const bmp = await createImageBitmap(file);
    const max = 2200, k = Math.min(1, max / Math.max(bmp.width, bmp.height));
    const cv = document.createElement("canvas");
    cv.width = Math.round(bmp.width * k); cv.height = Math.round(bmp.height * k);
    cv.getContext("2d").drawImage(bmp, 0, 0, cv.width, cv.height);
    const blob = await new Promise(r => cv.toBlob(r, "image/webp", 0.84));
    return blob ? new File([blob], file.name.replace(/\.\w+$/, "") + ".webp", { type: "image/webp" }) : file;
  } catch (e) { return file; }
}
function slugify(s) {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9.]+/g, "-").replace(/^-|-$/g, "");
}
async function upload(file, folder) {
  const f = await resizeToWebp(file);
  const path = `${folder}/${Date.now()}-${slugify(f.name)}`;
  await must(sb.storage.from(BUCKET).upload(path, f, { contentType: f.type, upsert: false, cacheControl: "31536000" }));
  return sb.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
}
async function listMedia() {
  const out = [];
  for (const folder of ["fotos", "pdf"]) {
    const { data } = await sb.storage.from(BUCKET).list(folder, { limit: 500, sortBy: { column: "created_at", order: "desc" } });
    (data || []).filter(o => o.name && !o.name.startsWith(".")).forEach(o => out.push({
      path: `${folder}/${o.name}`, url: sb.storage.from(BUCKET).getPublicUrl(`${folder}/${o.name}`).data.publicUrl, pdf: folder === "pdf"
    }));
  }
  return out;
}
async function pickImage(cb) {
  const m = modal("Elegir foto", `<div class="row" style="margin-bottom:14px"><label class="btn">Subir foto nueva<input type="file" accept="image/*" hidden id="up"></label><span class="hint">Se optimiza automáticamente (WebP, máx. 2200 px).</span></div>
    <h3>Fotos subidas</h3><div class="gallery" id="g1"><p class="hint">Cargando…</p></div>
    <h3 style="margin-top:20px">Fotos incluidas en el sitio</h3><div class="gallery">${BUILTIN.map(n => `<figure><img src="${imgUrl(n)}" data-v="${n}" alt=""><figcaption>${n}</figcaption></figure>`).join("")}</div>`);
  const choose = v => { cb(v); m.close(); };
  $$("img[data-v]", m.el).forEach(i => i.addEventListener("click", () => choose(i.dataset.v)));
  const media = (await listMedia()).filter(x => !x.pdf);
  $("#g1", m.el).innerHTML = media.length ? media.map(x => `<figure><img src="${esc(x.url)}" data-u="${esc(x.url)}" alt=""><figcaption>${esc(x.path.split("/").pop())}</figcaption></figure>`).join("") : `<p class="hint">Aún no hay fotos subidas.</p>`;
  $$("img[data-u]", m.el).forEach(i => i.addEventListener("click", () => choose(i.dataset.u)));
  $("#up", m.el).addEventListener("change", async e => {
    const f = e.target.files[0]; if (!f) return;
    toast("Subiendo…"); choose(await upload(f, "fotos")); toast("Foto subida");
  });
}

async function viewMedia() {
  const main = $("#main");
  main.innerHTML = `<div class="head"><div><h1>Fotos y PDF</h1><p>Sube fotografías para el sitio o el PDF de cada programa. Las fotos se optimizan automáticamente antes de subir. Para usarlas, elígelas desde la ficha de cada gira.</p></div>
    <div class="row"><label class="btn">Subir fotos<input type="file" accept="image/*" multiple hidden id="upf"></label>
    <label class="btn btn--line">Subir PDF<input type="file" accept="application/pdf" hidden id="upp"></label></div></div>
    <div class="gallery" id="gal"><p class="hint">Cargando…</p></div>`;
  const draw = async () => {
    const items = await listMedia();
    $("#gal").innerHTML = items.length ? items.map(x => `<figure>${x.pdf ? `<a class="pdf" href="${esc(x.url)}" target="_blank">PDF</a>` : `<img src="${esc(x.url)}" alt="">`}
      <figcaption><span>${esc(x.path.split("/").pop())}</span><span class="row"><button class="btn btn--ghost btn--sm" data-copy="${esc(x.url)}">Copiar enlace</button><button class="btn btn--ghost btn--sm" data-del="${esc(x.path)}" style="color:var(--bad)">Borrar</button></span></figcaption></figure>`).join("")
      : `<p class="hint">Todavía no hay archivos subidos. Las fotos actuales del sitio están incluidas en el código y siguen disponibles al elegir imagen.</p>`;
    $$("[data-copy]").forEach(b => b.addEventListener("click", () => { navigator.clipboard.writeText(b.dataset.copy); toast("Enlace copiado"); }));
    $$("[data-del]").forEach(b => b.addEventListener("click", async () => {
      if (!confirm("¿Borrar este archivo? Si una gira lo usa, dejará de verse.")) return;
      await must(sb.storage.from(BUCKET).remove([b.dataset.del])); toast("Archivo borrado"); draw();
    }));
  };
  $("#upf").addEventListener("change", async e => { for (const f of e.target.files) { toast("Subiendo " + f.name); await upload(f, "fotos"); } toast("Listo"); draw(); });
  $("#upp").addEventListener("change", async e => { const f = e.target.files[0]; if (!f) return; toast("Subiendo PDF…"); await upload(f, "pdf"); toast("PDF subido"); draw(); });
  draw();
}

// ------------------------------------------------------------------ giras
async function listTours() {
  const main = $("#main");
  const tours = await must(sb.from("tours").select("id,slug,code,sort,status,title_es,duration_es,card_image,cover_image,price_visible,show_services,updated_at").order("sort"));
  main.innerHTML = `<div class="head"><div><h1>Giras · Ven a Nicaragua</h1><p>Publica, oculta, ordena o edita las giras. Una gira oculta no aparece en el sitio, pero se conserva aquí.</p></div>
    <button class="btn" id="new">+ Nueva gira</button></div>
    <div class="list">${tours.map((t, i) => `<div class="item">
      <img src="${esc(imgUrl(t.card_image || t.cover_image))}" alt="">
      <div class="item__t"><b>${esc(t.title_es || "(sin título)")}</b><small>${esc(t.duration_es)} · /${esc(t.slug)}</small><br>
        <span class="tag ${t.status === "published" ? "tag--on" : "tag--off"}">${t.status === "published" ? "Publicada" : "Oculta"}</span>
        <span class="tag ${t.price_visible ? "tag--on" : "tag--mid"}">${t.price_visible ? "Precio visible" : "Precio oculto"}</span>
        <span class="tag ${t.show_services ? "tag--on" : "tag--mid"}">${t.show_services ? "Servicios visibles" : "Servicios ocultos"}</span></div>
      <div class="row">
        <button class="btn btn--ghost btn--sm" data-up="${i}" ${i === 0 ? "disabled" : ""} aria-label="Subir">↑</button>
        <button class="btn btn--ghost btn--sm" data-down="${i}" ${i === tours.length - 1 ? "disabled" : ""} aria-label="Bajar">↓</button>
        <button class="btn btn--line btn--sm" data-tog="${t.id}" data-st="${t.status}">${t.status === "published" ? "Ocultar" : "Publicar"}</button>
        <a class="btn btn--line btn--sm" href="${SITE}#/ven-a-nicaragua/${esc(t.slug)}" target="_blank" rel="noopener">Ver</a>
        <button class="btn btn--sm" data-edit="${t.id}">Editar</button>
      </div></div>`).join("")}</div>`;
  $("#new").addEventListener("click", async () => {
    const slug = prompt("Dirección web de la nueva gira (solo minúsculas, números y guiones):", "nueva-gira");
    if (!slug) return;
    const s = slugify(slug).replace(/\./g, "-");
    const t = await must(sb.from("tours").insert({ slug: s, sort: tours.length + 1, status: "hidden", title_es: "Nueva gira", title_de: "Neue Reise" }).select().single());
    editTour(t.id);
  });
  $$("[data-edit]").forEach(b => b.addEventListener("click", () => editTour(b.dataset.edit)));
  $$("[data-tog]").forEach(b => b.addEventListener("click", async () => {
    await must(sb.from("tours").update({ status: b.dataset.st === "published" ? "hidden" : "published" }).eq("id", b.dataset.tog));
    toast("Estado actualizado"); listTours();
  }));
  const swap = async (i, j) => {
    await must(sb.from("tours").update({ sort: j + 1 }).eq("id", tours[i].id));
    await must(sb.from("tours").update({ sort: i + 1 }).eq("id", tours[j].id));
    listTours();
  };
  $$("[data-up]").forEach(b => b.addEventListener("click", () => swap(+b.dataset.up, +b.dataset.up - 1)));
  $$("[data-down]").forEach(b => b.addEventListener("click", () => swap(+b.dataset.down, +b.dataset.down + 1)));
}

function dayEditor(d, i) {
  const sel = new Set(d.places || []);
  return `<div class="dayed" data-day="${i}" data-id="${esc(d.id || "")}">
    <div class="dayed__h"><b>Día / etapa ${i + 1}</b><div class="row">
      <button type="button" class="btn btn--ghost btn--sm" data-dup>↑</button><button type="button" class="btn btn--ghost btn--sm" data-ddown>↓</button>
      <button type="button" class="btn btn--ghost btn--sm" data-drem style="color:var(--bad)">Quitar</button></div></div>
    <div class="grid2">${field("d_label_es", "Rótulo · ES (ej. Día 1)", d.label_es)}${field("d_label_de", "Rótulo · DE (z. B. Tag 1)", d.label_de)}</div>
    <div class="grid2">${field("d_title_es", "Título · ES", d.title_es)}${field("d_title_de", "Título · DE", d.title_de)}</div>
    <div class="grid2">${field("d_body_es", "Descripción · ES", d.body_es, { type: "textarea", rows: 4 })}${field("d_body_de", "Descripción · DE", d.body_de, { type: "textarea", rows: 4 })}</div>
    <details class="more"><summary>Lugares en el mapa (${sel.size})</summary><div class="places">${Object.entries(PLACES).map(([k, p]) =>
      `<label><input type="checkbox" value="${k}" ${sel.has(k) ? "checked" : ""}>${esc(p.n)}</label>`).join("")}</div></details>
  </div>`;
}

async function editTour(id) {
  const main = $("#main");
  const t = await must(sb.from("tours").select("*").eq("id", id).single());
  let days = await must(sb.from("tour_days").select("*").eq("tour_id", id).order("sort"));
  main.innerHTML = `<div class="head"><div><button class="btn btn--ghost" id="back">← Todas las giras</button><h1>${esc(t.title_es)}</h1>
    <p>Los campos en blanco no se muestran en el sitio. Si un idioma queda vacío, ese texto no aparece en ese idioma.</p></div>
    <a class="btn btn--line" href="${SITE}#/ven-a-nicaragua/${esc(t.slug)}" target="_blank" rel="noopener">Ver en el sitio ↗</a></div>
  <form id="tf">
    <div class="card"><h2>Datos generales</h2>
      <div class="grid3">
        ${field("slug", "Dirección web", t.slug, { required: true, pattern: "[a-z0-9-]+", hint: "Ej.: grupo-jaguar" })}
        ${field("status", "Estado", t.status, { type: "select", options: [["published", "Publicada"], ["hidden", "Oculta"]] })}
        ${field("days_count", "Número de días (cifra grande)", t.days_count, { type: "number" })}
      </div>
      ${bi("title", "Título", t)}
      ${bi("duration", "Duración", t, { hint: "Ej.: 7 días / 6 noches" })}
      ${bi("tagline", "Frase principal", t)}
      <div class="grid2">${imageField("cover_image", "Foto de portada de la ficha", t.cover_image)}${imageField("card_image", "Foto de la tarjeta (Inicio)", t.card_image)}</div>
    </div>
    <div class="card"><h2>Presentación</h2>
      ${bi("intro", "Introducción", t, { type: "textarea", rows: 6, hint: "Deja una línea en blanco entre párrafos. *texto* = cursiva." })}
      ${bi("itinerary_title", "Título del itinerario", t)}
    </div>
    <div class="card"><h2>Itinerario</h2><div id="days"></div>
      <button type="button" class="btn btn--line" id="addday">+ Añadir día o etapa</button></div>
    <div class="card"><h2>Cierre e invitación</h2>
      ${bi("closing_title", "Título de cierre", t)}
      ${bi("closing", "Texto de cierre", t, { type: "textarea" })}
      ${bi("motto", "Frase final", t)}
      ${bi("cta", "Invitación a solicitar el programa", t, { type: "textarea", rows: 3 })}
    </div>
    <div class="card"><h2>Precio, servicios y condiciones</h2>
      ${field("price_visible", "Mostrar el precio en el sitio", t.price_visible, { type: "check", hint: "Publicar solo precios aprobados por WE Tours & Travels." })}
      ${bi("price", "Precio", t, { type: "textarea", rows: 2 })}
      ${field("show_services", "Mostrar «Qué incluye» y «Qué no incluye»", t.show_services, { type: "check", hint: "Desactivado hasta confirmar el texto definitivo de servicios." })}
      ${bi("included", "Qué incluye", t, { type: "textarea" })}
      ${bi("excluded", "Qué no incluye", t, { type: "textarea" })}
      ${bi("recommendations", "Recomendaciones", t, { type: "textarea" })}
      ${bi("conditions", "Condiciones", t, { type: "textarea" })}
      <div class="f"><label for="f_pdf_url">PDF del programa (enlace)</label><div class="row"><input id="f_pdf_url" name="pdf_url" type="url" value="${esc(t.pdf_url)}" style="flex:1"><label class="btn btn--line btn--sm" style="margin:0">Subir PDF<input type="file" accept="application/pdf" hidden id="pdfup"></label></div></div>
    </div>
    <div class="savebar"><button class="btn btn--ok" type="submit">Guardar cambios</button>
      <button class="btn btn--bad" type="button" id="del">Eliminar gira</button><span class="hint" id="state"></span></div>
  </form>`;
  const tf = $("#tf");
  bindImageFields(tf);
  $("#back").addEventListener("click", listTours);
  $("#pdfup").addEventListener("change", async e => { const f = e.target.files[0]; if (!f) return; toast("Subiendo PDF…"); $("#f_pdf_url").value = await upload(f, "pdf"); toast("PDF subido; guarda los cambios"); });

  const collect = () => $$(".dayed", tf).map(el => ({
    id: el.dataset.id || undefined,
    label_es: $('[name="d_label_es"]', el).value, label_de: $('[name="d_label_de"]', el).value,
    title_es: $('[name="d_title_es"]', el).value, title_de: $('[name="d_title_de"]', el).value,
    body_es: $('[name="d_body_es"]', el).value, body_de: $('[name="d_body_de"]', el).value,
    places: $$(".places input:checked", el).map(i => i.value)
  }));
  const drawDays = () => {
    $("#days").innerHTML = days.map(dayEditor).join("");
    $$(".dayed", tf).forEach((el, i) => {
      $("[data-drem]", el).addEventListener("click", () => { days = collect(); days.splice(i, 1); drawDays(); });
      $("[data-dup]", el).addEventListener("click", () => { days = collect(); if (i > 0) { [days[i - 1], days[i]] = [days[i], days[i - 1]]; } drawDays(); });
      $("[data-ddown]", el).addEventListener("click", () => { days = collect(); if (i < days.length - 1) { [days[i + 1], days[i]] = [days[i], days[i + 1]]; } drawDays(); });
    });
  };
  drawDays();
  $("#addday").addEventListener("click", () => { days = collect(); days.push({ places: [] }); drawDays(); });

  tf.addEventListener("submit", async e => {
    e.preventDefault();
    const btn = $('[type="submit"]', tf); btn.disabled = true; $("#state").textContent = "Guardando…";
    try {
      const body = readForm(tf);
      Object.keys(body).forEach(k => { if (k.startsWith("d_")) delete body[k]; });
      await must(sb.from("tours").update(body).eq("id", id));
      const nd = collect();
      const keep = nd.filter(d => d.id).map(d => d.id);
      const before = await must(sb.from("tour_days").select("id").eq("tour_id", id));
      const gone = before.map(d => d.id).filter(x => !keep.includes(x));
      if (gone.length) await must(sb.from("tour_days").delete().in("id", gone));
      for (let i = 0; i < nd.length; i++) {
        const row = { ...nd[i], tour_id: id, sort: i };
        if (row.id) await must(sb.from("tour_days").update(row).eq("id", row.id));
        else { delete row.id; await must(sb.from("tour_days").insert(row)); }
      }
      toast("Gira guardada");
      editTour(id);
    } catch (err) {
      $("#state").textContent = "No se pudo guardar.";
      btn.disabled = false;
    }
  });
  $("#del").addEventListener("click", async () => {
    if (!confirm("¿Eliminar definitivamente esta gira y su itinerario? Para retirarla temporalmente usa «Oculta».")) return;
    await must(sb.from("tours").delete().eq("id", id)); toast("Gira eliminada"); listTours();
  });
}

// ------------------------------------------------------------------ testimonios
async function listTestimonials() {
  const rows = await must(sb.from("testimonials").select("*").order("sort"));
  $("#main").innerHTML = `<div class="head"><div><h1>Testimonios</h1><p>Se muestran en Inicio. «Destacado» = visible de entrada; el resto aparece al pulsar «Leer más comentarios». Muestra estrellas solo si la valoración está confirmada en la fuente.</p></div>
    <button class="btn" id="new">+ Nuevo testimonio</button></div>
    <div class="list">${rows.map((t, i) => `<div class="item item--noimg"><div class="item__t"><b>${esc(t.author)} · ${esc(t.travel_date)} ${t.rating ? "★".repeat(t.rating) : ""}</b>
      <small>${esc((t.translation_es || t.original_text).slice(0, 140))}…</small><br>
      <span class="tag ${t.published ? "tag--on" : "tag--off"}">${t.published ? "Publicado" : "Oculto"}</span> ${t.featured ? '<span class="tag tag--mid">Destacado</span>' : ""}</div>
      <div class="row"><button class="btn btn--ghost btn--sm" data-up="${i}" ${i ? "" : "disabled"}>↑</button><button class="btn btn--ghost btn--sm" data-down="${i}" ${i < rows.length - 1 ? "" : "disabled"}>↓</button>
      <button class="btn btn--sm" data-edit="${i}">Editar</button></div></div>`).join("")}</div>`;
  const open = t => {
    const m = modal(t.id ? "Editar testimonio" : "Nuevo testimonio", `<form id="tf">
      <div class="grid3">${field("author", "Nombre (como aparece en la fuente)", t.author, { required: true })}${field("travel_date", "Fecha", t.travel_date)}${field("rating", "Estrellas", t.rating == null ? "" : t.rating, { type: "select", options: [["", "Sin valoración"], ["5", "★★★★★"], ["4", "★★★★"], ["3", "★★★"], ["2", "★★"], ["1", "★"]] })}</div>
      ${bi("theme", "Tema", t)}
      ${field("original_text", "Texto original (alemán)", t.original_text, { type: "textarea", rows: 5 })}
      ${field("translation_es", "Traducción al español", t.translation_es, { type: "textarea", rows: 5 })}
      <div class="row">${field("featured", "Destacado en Inicio", t.featured, { type: "check" })}${field("published", "Publicado", t.published !== false, { type: "check" })}${field("is_excerpt", "Es un extracto ([...])", t.is_excerpt, { type: "check" })}</div>
      <div class="savebar"><button class="btn btn--ok">Guardar</button>${t.id ? '<button type="button" class="btn btn--bad" id="del">Eliminar</button>' : ""}</div></form>`);
    $("#tf", m.el).addEventListener("submit", async e => {
      e.preventDefault();
      const b = readForm($("#tf", m.el)); b.rating = b.rating ? Number(b.rating) : null;
      if (t.id) await must(sb.from("testimonials").update(b).eq("id", t.id));
      else await must(sb.from("testimonials").insert({ ...b, sort: rows.length }));
      m.close(); toast("Testimonio guardado"); listTestimonials();
    });
    const d = $("#del", m.el);
    if (d) d.addEventListener("click", async () => { if (!confirm("¿Eliminar este testimonio?")) return; await must(sb.from("testimonials").delete().eq("id", t.id)); m.close(); listTestimonials(); });
  };
  $("#new").addEventListener("click", () => open({ published: true }));
  $$("[data-edit]").forEach(b => b.addEventListener("click", () => open(rows[+b.dataset.edit])));
  reorder(rows, "testimonials", listTestimonials);
}

function reorder(rows, table, redraw) {
  const swap = async (i, j) => {
    await must(sb.from(table).update({ sort: j }).eq("id", rows[i].id));
    await must(sb.from(table).update({ sort: i }).eq("id", rows[j].id));
    redraw();
  };
  $$("[data-up]").forEach(b => b.addEventListener("click", () => swap(+b.dataset.up, +b.dataset.up - 1)));
  $$("[data-down]").forEach(b => b.addEventListener("click", () => swap(+b.dataset.down, +b.dataset.down + 1)));
}

// ------------------------------------------------------------------ FAQ
async function listFaqs() {
  const rows = await must(sb.from("faqs").select("*").order("sort"));
  $("#main").innerHTML = `<div class="head"><div><h1>Preguntas frecuentes</h1><p>Las preguntas se agrupan por categoría en el sitio. Revisa las disposiciones oficiales antes de cada temporada.</p></div>
    <button class="btn" id="new">+ Nueva pregunta</button></div>
    <div class="list">${rows.map((q, i) => `<div class="item item--noimg"><div class="item__t"><small>${esc(q.category_es)}</small><b>${esc(q.question_es)}</b><small>${esc(q.question_de)}</small>
      ${q.published ? "" : '<br><span class="tag tag--off">Oculta</span>'}</div>
      <div class="row"><button class="btn btn--ghost btn--sm" data-up="${i}" ${i ? "" : "disabled"}>↑</button><button class="btn btn--ghost btn--sm" data-down="${i}" ${i < rows.length - 1 ? "" : "disabled"}>↓</button>
      <button class="btn btn--sm" data-edit="${i}">Editar</button></div></div>`).join("")}</div>`;
  const cats = [...new Set(rows.map(r => r.category_es + "|" + r.category_de))];
  const open = q => {
    const m = modal(q.id ? "Editar pregunta" : "Nueva pregunta", `<form id="qf">
      <p class="hint">Categorías existentes: ${cats.map(c => esc(c.replace("|", " / "))).join(" · ")}</p>
      ${bi("category", "Categoría", q)}${bi("question", "Pregunta", q)}${bi("answer", "Respuesta", q, { type: "textarea", rows: 7 })}
      ${field("published", "Publicada", q.published !== false, { type: "check" })}
      <div class="savebar"><button class="btn btn--ok">Guardar</button>${q.id ? '<button type="button" class="btn btn--bad" id="del">Eliminar</button>' : ""}</div></form>`);
    $("#qf", m.el).addEventListener("submit", async e => {
      e.preventDefault();
      const b = readForm($("#qf", m.el));
      if (q.id) await must(sb.from("faqs").update(b).eq("id", q.id)); else await must(sb.from("faqs").insert({ ...b, sort: rows.length }));
      m.close(); toast("Pregunta guardada"); listFaqs();
    });
    const d = $("#del", m.el);
    if (d) d.addEventListener("click", async () => { if (!confirm("¿Eliminar esta pregunta?")) return; await must(sb.from("faqs").delete().eq("id", q.id)); m.close(); listFaqs(); });
  };
  $("#new").addEventListener("click", () => open({ published: true, category_es: rows.length ? rows[rows.length - 1].category_es : "", category_de: rows.length ? rows[rows.length - 1].category_de : "" }));
  $$("[data-edit]").forEach(b => b.addEventListener("click", () => open(rows[+b.dataset.edit])));
  reorder(rows, "faqs", listFaqs);
}

// ------------------------------------------------------------------ textos
async function editBlocks() {
  const rows = await must(sb.from("content_blocks").select("*").order("sort"));
  const groups = [...new Set(rows.map(r => r.grp))];
  const GN = { brand: "Marca", home: "Inicio", about: "Sobre mí", ven: "Ven a Nicaragua", contact: "Contacto", faq: "Preguntas frecuentes" };
  $("#main").innerHTML = `<div class="head"><div><h1>Textos del sitio</h1><p>Textos de Inicio, Sobre mí, Ven a Nicaragua, Contacto y Preguntas frecuentes. Línea en blanco = nuevo párrafo; *texto* = cursiva.</p></div></div>
    <div class="row" style="margin-bottom:16px">${groups.map(g => `<button class="btn btn--line btn--sm" data-g="${esc(g)}">${esc(GN[g] || g)}</button>`).join("")}</div>
    <form id="bf">${groups.map(g => `<div class="card" id="g-${esc(g)}"><h2>${esc(GN[g] || g)}</h2>
      <div class="lang-h"><span>Español</span><span>Deutsch</span></div>
      ${rows.filter(r => r.grp === g).map(r => {
        const long = (r.es + r.de).length > 120 || /\n/.test(r.es);
        const o = { type: long ? "textarea" : "text", rows: Math.min(12, Math.max(3, Math.ceil(r.es.length / 90) + (r.es.split("\n").length - 1))) };
        return `<div data-key="${esc(r.key)}"><label>${esc(r.label)}</label><div class="grid2">${long
          ? `<textarea name="es" rows="${o.rows}">${esc(r.es)}</textarea><textarea name="de" rows="${o.rows}">${esc(r.de)}</textarea>`
          : `<input type="text" name="es" value="${esc(r.es)}"><input type="text" name="de" value="${esc(r.de)}">`}</div><div style="height:14px"></div></div>`;
      }).join("")}</div>`).join("")}
      <div class="savebar"><button class="btn btn--ok">Guardar textos modificados</button><span class="hint" id="state"></span></div></form>`;
  $$("[data-g]").forEach(b => b.addEventListener("click", () => document.getElementById("g-" + b.dataset.g).scrollIntoView({ behavior: "smooth" })));
  $("#bf").addEventListener("submit", async e => {
    e.preventDefault();
    let n = 0;
    for (const el of $$("[data-key]")) {
      const r = rows.find(x => x.key === el.dataset.key);
      const es = $('[name="es"]', el).value, de = $('[name="de"]', el).value;
      if (es !== r.es || de !== r.de) { await must(sb.from("content_blocks").update({ es, de }).eq("key", r.key)); r.es = es; r.de = de; n++; }
    }
    toast(n ? `${n} texto(s) guardado(s)` : "No había cambios");
  });
}

// ------------------------------------------------------------------ ajustes
async function editSettings() {
  const rows = (await must(sb.from("settings").select("*").order("key"))).filter(r => !r.key.startsWith("theme") && r.key !== "hero_interval");
  const hi = (await must(sb.from("settings").select("value").eq("key", "hero_interval")))[0];
  const heroSec = hi && hi.value ? hi.value : "6.5";
  $("#main").innerHTML = `<div class="head"><div><h1>Contacto y ajustes</h1><p>Canales de contacto que aparecen en todo el sitio y el video de la sección Ven a Nicaragua.</p></div></div>
    <form id="sf" class="card">
    <fieldset class="hint-box"><legend>Carrusel de fotos de la portada</legend>
      <label class="fld"><span>Segundos que se muestra cada foto</span>
        <span class="range"><input type="range" name="__hero" min="3" max="20" step="0.5" value="${esc(heroSec)}" oninput="this.nextElementSibling.value=this.value+' s'"><output>${esc(heroSec)} s</output></span>
        <small>Entre 3 y 20 segundos. Recomendado: 6 a 8. El cambio se ve al recargar la página.</small></label>
    </fieldset>
    ${rows.map(r => field(r.key, r.label || r.key, r.value)).join("")}
    <div class="savebar"><button class="btn btn--ok">Guardar</button></div></form>`;
  $("#sf").addEventListener("submit", async e => {
    e.preventDefault();
    const b = readForm($("#sf"));
    for (const r of rows) if (b[r.key] !== r.value) await must(sb.from("settings").update({ value: b[r.key] }).eq("key", r.key));
    if (b.__hero && b.__hero !== heroSec) await saveSetting("hero_interval", String(b.__hero), "Carrusel de portada: segundos por foto");
    toast("Ajustes guardados");
  });
}

// ------------------------------------------------------------------ plantillas de temporada
const ORIGIN = { de: "Alemania", ni: "Nicaragua", "de-ni": "Alemania y Nicaragua" };
const fmtDay = d => d.toLocaleDateString("es-ES", { day: "numeric", month: "short" }).replace(".", "");
function nextRange(t) {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const y = today.getFullYear();
  const cands = [t.when(y), t.when(y + 1)];
  if (t.also) cands.unshift(t.also(y));
  return cands.find(([, e]) => e >= today) || cands[cands.length - 1];
}
async function saveSetting(key, value, label) {
  await must(sb.from("settings").upsert({ key, value, label }, { onConflict: "key" }));
}

async function viewThemes() {
  const T = window.WE_THEMES;
  const rows = await must(sb.from("settings").select("key,value").in("key", ["theme", "theme_texts"]));
  const get = k => (rows.find(r => r.key === k) || {}).value || "";
  const cur = get("theme");
  let texts = {}; try { texts = JSON.parse(get("theme_texts") || "{}") || {}; } catch (e) { texts = {}; }
  const today = T.forDate(new Date());
  const live = cur === "auto" ? today : T.BY[cur] || null;
  const state = cur === "auto"
    ? `<b>Automático</b> · cambia sola según la fecha. Hoy: <b>${live ? esc(live.name.es) : "diseño normal (no hay festividad)"}</b>`
    : live ? `<b>${esc(live.name.es)}</b> · fija hasta que la cambies o la quites` : `<b>Diseño normal</b> · sin plantilla de temporada`;

  $("#main").innerHTML = `<div class="head"><div><h1>Plantillas de temporada</h1>
    <p>Decora el sitio para una festividad alemana o nicaragüense con un solo clic: saludo en español y alemán, adornos, colores y animaciones. Las fotos y los textos no cambian. Usa «Vista previa» para verla antes; nadie más la ve hasta que pulses «Activar».</p></div></div>
    <div class="card thnow">
      <div><span class="thnow__k">Ahora en el sitio</span><p>${state}</p></div>
      <div class="row">
        <button class="btn btn--line btn--sm" id="th-normal-prev">Vista previa del diseño normal</button>
        ${cur === "auto" ? "" : `<button class="btn btn--line btn--sm" id="th-auto">Modo automático por fecha</button>`}
        ${cur ? `<button class="btn btn--bad btn--sm" id="th-off">Quitar plantilla (diseño normal)</button>` : ""}
      </div>
    </div>
    <div class="ths">${T.LIST.map(t => {
      const [a, b] = nextRange(t);
      const on = cur === t.id, auto = cur === "auto" && today && today.id === t.id;
      const c = texts[t.id] || {};
      return `<article class="th${on || auto ? " is-on" : ""}" data-id="${t.id}" style="--c1:${t.colors[0]};--c2:${t.colors[1] || t.colors[0]};--c3:${t.colors[2] || t.colors[0]}">
        <div class="th__art"><span class="th__ico">${T.ICON[t.icon]}</span>${on ? '<span class="th__badge">Activa</span>' : auto ? '<span class="th__badge">Activa hoy (automático)</span>' : ""}</div>
        <div class="th__body">
          <h3>${esc(t.name.es)}</h3>
          <p class="th__de" lang="de">${esc(t.name.de)}</p>
          <p class="th__when">${a.getTime() === b.getTime() ? fmtDay(a) : `${fmtDay(a)} – ${fmtDay(b)}`} ${b.getFullYear()} · ${ORIGIN[t.origin]}</p>
          <div class="row">
            <button class="btn btn--line btn--sm" data-prev="${t.id}">Vista previa</button>
            ${on ? `<button class="btn btn--sm btn--ok" disabled>✓ Activa</button>` : `<button class="btn btn--sm" data-on="${t.id}">Activar</button>`}
          </div>
          <details class="more th__msg"><summary>Cambiar el saludo</summary>
            <div class="f"><label>Saludo · ES</label><textarea name="es" rows="2" placeholder="${esc(t.msg.es)}">${esc(c.es || "")}</textarea></div>
            <div class="f"><label>Saludo · DE</label><textarea name="de" rows="2" lang="de" placeholder="${esc(t.msg.de)}">${esc(c.de || "")}</textarea></div>
            <p class="hint">Vacío = se usa el saludo sugerido (el texto gris).</p>
            <div class="row"><button class="btn btn--ok btn--sm" data-msg="${t.id}">Guardar saludo</button></div>
          </details>
        </div>
      </article>`;
    }).join("")}</div>`;

  const activate = async (id, label) => {
    await saveSetting("theme", id, "Plantilla de temporada");
    toast(label);
    viewThemes();
  };
  const msgOf = id => {
    const box = $(`.th[data-id="${id}"]`);
    return { es: $('[name="es"]', box).value.trim(), de: $('[name="de"]', box).value.trim() };
  };
  $$("[data-on]").forEach(b => b.addEventListener("click", () => activate(b.dataset.on, `Plantilla «${T.BY[b.dataset.on].name.es}» activada en el sitio`)));
  $$("[data-prev]").forEach(b => b.addEventListener("click", () => previewTheme(b.dataset.prev, msgOf(b.dataset.prev), activate)));
  $("#th-normal-prev").addEventListener("click", () => previewTheme("none", {}, activate));
  const auto = $("#th-auto"); if (auto) auto.addEventListener("click", () => activate("auto", "Modo automático activado: el sitio cambia de plantilla según la fecha"));
  const off = $("#th-off"); if (off) off.addEventListener("click", () => activate("", "Plantilla quitada: el sitio vuelve al diseño normal"));
  $$("[data-msg]").forEach(b => b.addEventListener("click", async () => {
    const id = b.dataset.msg, m = msgOf(id);
    if (m.es || m.de) texts[id] = m; else delete texts[id];
    await saveSetting("theme_texts", JSON.stringify(texts), "Saludos de las plantillas (JSON)");
    toast("Saludo guardado");
  }));
}

function previewTheme(id, msg, activate) {
  const T = window.WE_THEMES;
  const t = T.BY[id];
  let lang = "es", device = "pc";
  const url = () => {
    const q = new URLSearchParams({ tema: id, lang });
    if (msg.es) q.set("msg_es", msg.es);
    if (msg.de) q.set("msg_de", msg.de);
    return `${SITE}?${q}#/`;
  };
  const m = modal(t ? `Vista previa · ${t.name.es}` : "Vista previa · diseño normal", `
    <div class="pv__bar">
      <div class="seg" role="group" aria-label="Idioma"><button type="button" data-l="es" aria-pressed="true">Español</button><button type="button" data-l="de" aria-pressed="false">Deutsch</button></div>
      <div class="seg" role="group" aria-label="Pantalla"><button type="button" data-d="pc" aria-pressed="true">Computadora</button><button type="button" data-d="mobile" aria-pressed="false">Celular</button></div>
      <a class="btn btn--line btn--sm" id="pv-tab" target="_blank" rel="noopener">Abrir en otra pestaña ↗</a>
      ${t ? `<button type="button" class="btn btn--ok btn--sm" id="pv-on">Activar esta plantilla</button>` : ""}
    </div>
    <div class="pv__stage" data-d="pc"><iframe title="Vista previa del sitio" id="pv-frame"></iframe></div>
    <p class="hint">Solo tú ves esta vista previa. El sitio público no cambia hasta que pulses «Activar».</p>`);
  m.el.classList.add("modal--wide");
  const load = () => { $("#pv-frame", m.el).src = url(); $("#pv-tab", m.el).href = url(); };
  $$("[data-l]", m.el).forEach(b => b.addEventListener("click", () => {
    lang = b.dataset.l; $$("[data-l]", m.el).forEach(x => x.setAttribute("aria-pressed", String(x === b))); load();
  }));
  $$("[data-d]", m.el).forEach(b => b.addEventListener("click", () => {
    device = b.dataset.d; $$("button[data-d]", m.el).forEach(x => x.setAttribute("aria-pressed", String(x === b)));
    $(".pv__stage", m.el).dataset.d = device;
  }));
  const on = $("#pv-on", m.el);
  if (on) on.addEventListener("click", () => { m.close(); activate(id, `Plantilla «${t.name.es}» activada en el sitio`); });
  load();
}

boot();
