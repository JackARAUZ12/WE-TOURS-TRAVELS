/* Carga de contenido: Supabase primero; si no responde, copia de respaldo local. */
(function () {
  const C = window.WE_CONFIG;
  const TIMEOUT = 4500;

  async function rest(path) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), TIMEOUT);
    try {
      const r = await fetch(`${C.supabaseUrl}/rest/v1/${path}`, {
        headers: { apikey: C.supabaseKey, Authorization: `Bearer ${C.supabaseKey}` },
        signal: ctrl.signal
      });
      if (!r.ok) throw new Error(r.status + " " + path);
      return await r.json();
    } finally {
      clearTimeout(timer);
    }
  }

  async function fromSupabase() {
    const [settings, blocks, tours, testimonials, faqs] = await Promise.all([
      rest("settings?select=key,value"),
      rest("content_blocks?select=key,es,de"),
      rest("tours?select=*,days:tour_days(*)&status=eq.published&order=sort.asc"),
      rest("testimonials?select=*&published=is.true&order=sort.asc"),
      rest("faqs?select=*&published=is.true&order=sort.asc")
    ]);
    if (!tours.length && !blocks.length) throw new Error("base de datos vacía");
    const out = { settings: {}, blocks: {}, tours, testimonials, faqs, source: "supabase" };
    settings.forEach(s => (out.settings[s.key] = s.value));
    blocks.forEach(b => (out.blocks[b.key] = { es: b.es, de: b.de }));
    tours.forEach(t => (t.days || []).sort((a, b) => a.sort - b.sort));
    return out;
  }

  function fromFallback() {
    const f = JSON.parse(JSON.stringify(window.WE_FALLBACK));
    f.source = "fallback";
    return f;
  }

  window.WE_DATA = {
    load: async function () {
      try {
        return await fromSupabase();
      } catch (e) {
        console.warn("[WE] Usando contenido de respaldo:", e.message);
        return fromFallback();
      }
    }
  };
})();
