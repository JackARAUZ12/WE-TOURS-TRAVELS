/* Mapas de ruta: Nicaragua y sus lagos (Natural Earth) + paradas del itinerario. */
(function () {
  const G = window.WE_GEO;

  function proj(p) {
    return [(p.lon - G.lon0) * G.k * G.s, (G.lat1 - p.lat) * G.s];
  }

  // Ruta = secuencia de lugares sin repeticiones consecutivas
  function routeOf(tour, places) {
    const seq = [];
    (tour.days || []).forEach(d => (d.places || []).forEach(id => {
      if (places[id] && seq[seq.length - 1] !== id) seq.push(id);
    }));
    return seq;
  }

  function bbox(pts, minW, pad) {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    pts.forEach(([x, y]) => { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); });
    x0 -= pad; y0 -= pad; x1 += pad; y1 += pad;
    let w = x1 - x0, h = y1 - y0;
    // proporción cercana a 4:5 (vertical) para que funcione al lado del itinerario
    const ratio = 0.9;
    if (w < minW) { x0 -= (minW - w) / 2; w = minW; }
    if (w / h > ratio) { const nh = w / ratio; y0 -= (nh - h) / 2; h = nh; }
    else { const nw = h * ratio; x0 -= (nw - w) / 2; w = nw; }
    return [x0, y0, w, h];
  }

  function smoothPath(pts) {
    if (pts.length < 2) return "";
    let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
    for (let i = 1; i < pts.length; i++) {
      const [ax, ay] = pts[i - 1], [bx, by] = pts[i];
      const mx = (ax + bx) / 2, my = (ay + by) / 2;
      const dx = bx - ax, dy = by - ay;
      const bend = (i % 2 ? 1 : -1) * 0.18; // ligera curva, alterna lado
      d += ` Q${(mx - dy * bend).toFixed(1)},${(my + dx * bend).toFixed(1)} ${bx.toFixed(1)},${by.toFixed(1)}`;
    }
    return d;
  }

  function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }

  /**
   * opts: { mini: bool, lang, label }
   */
  function render(tour, places, opts) {
    opts = opts || {};
    const seq = routeOf(tour, places);
    const pts = seq.map(id => proj(places[id]));
    if (!pts.length) return "";
    const mini = !!opts.mini;
    const [vx, vy, vw, vh] = mini ? bbox(pts, 230, 34) : bbox(pts, 250, 48);
    const u = vw / 100; // unidad relativa al tamaño visible
    const uid = "m" + Math.random().toString(36).slice(2, 8);

    let s = `<svg class="map${mini ? " map--mini" : ""}" viewBox="${vx.toFixed(1)} ${vy.toFixed(1)} ${vw.toFixed(1)} ${vh.toFixed(1)}" role="img" aria-label="${esc(opts.label || "")}">`;
    s += `<defs><clipPath id="${uid}"><rect x="${vx}" y="${vy}" width="${vw}" height="${vh}"/></clipPath></defs>`;
    s += `<g clip-path="url(#${uid})">`;
    s += `<rect class="map__sea" x="${vx}" y="${vy}" width="${vw}" height="${vh}"/>`;
    s += `<path class="map__others" d="${G.others}"/>`;
    s += `<path class="map__land" d="${G.nic}"/>`;
    s += `<path class="map__lake" d="${G.lakes}"/>`;
    s += `<path class="map__route" pathLength="1" d="${smoothPath(pts)}" style="stroke-width:${(mini ? 1.6 : 0.9) * u}px"/>`;

    if (!mini) {
      // Paradas en orden de aparición; etiquetas colocadas sin solaparse
      const boxes = [];
      const unique = [];
      seq.forEach(id => { if (!unique.includes(id)) unique.push(id); });
      const fs = 3.3 * u;
      // los puntos también ocupan espacio
      unique.forEach(id => { const [x, y] = proj(places[id]); boxes.push([x - 1.6 * u, y - 1.6 * u, x + 1.6 * u, y + 1.6 * u]); });
      const hit = (a, c) => a[0] < c[2] && a[2] > c[0] && a[1] < c[3] && a[3] > c[1];
      unique.forEach((id, i) => {
        const [x, y] = proj(places[id]);
        const r = 1.35 * u;
        s += `<g class="map__stop" data-p="${id}" style="--i:${i}"><title>${esc(places[id].n)}</title>`;
        s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(2)}"/></g>`;
        const name = places[id].n;
        const w = name.length * fs * 0.56, h = fs * 1.1, gap = 2.4 * u;
        const cands = [
          [x + gap, y - h / 2, "start"], [x - gap - w, y - h / 2, "end"],
          [x - w / 2, y - gap - h, "middle"], [x - w / 2, y + gap, "middle"]
        ];
        for (const [bx, by, anchor] of cands) {
          const box = [bx, by, bx + w, by + h];
          if (box[0] < vx + 1 || box[2] > vx + vw - 1 || box[1] < vy + 1 || box[3] > vy + vh - 1) continue;
          if (boxes.some((c, k) => k !== i && hit(box, c))) continue;
          boxes.push(box);
          const tx = anchor === "start" ? bx : anchor === "end" ? bx + w : bx + w / 2;
          s += `<text class="map__label" x="${tx.toFixed(1)}" y="${(by + h * 0.8).toFixed(1)}" text-anchor="${anchor}" style="font-size:${fs.toFixed(2)}px;stroke-width:${(0.9 * u).toFixed(2)}px">${esc(name)}</text>`;
          break;
        }
      });
      // Rótulos de referencia
      const ref = (txt, lon, lat, cls) => {
        const [x, y] = proj({ lon, lat });
        if (x > vx && x < vx + vw && y > vy && y < vy + vh)
          s += `<text class="map__ref ${cls || ""}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" style="font-size:${(2.7 * u).toFixed(2)}px">${txt}</text>`;
      };
      ref(opts.lang === "de" ? "PAZIFIK" : "OCÉANO PACÍFICO", -86.75, 11.55, "map__ref--sea");
      ref(opts.lang === "de" ? "KARIBIK" : "MAR CARIBE", -83.1, 12.2, "map__ref--sea");
      ref("Cocibolca", -85.25, 11.62, "map__ref--lake");
      ref("COSTA RICA", -84.6, 10.62);
      ref("HONDURAS", -86.4, 14.25);
    } else {
      const [ex, ey] = pts[pts.length - 1];
      s += `<circle class="map__end" cx="${pts[0][0]}" cy="${pts[0][1]}" r="${1.8 * u}"/>`;
      s += `<circle class="map__end" cx="${ex}" cy="${ey}" r="${1.8 * u}"/>`;
    }
    s += `</g></svg>`;
    return s;
  }

  /**
   * Mapa general con todas las rutas superpuestas (una por gira).
   * opts: { lang, label, colors: [] }
   */
  function renderAll(tours, places, opts) {
    opts = opts || {};
    const all = [];
    const routes = tours.map(t => routeOf(t, places).map(id => proj(places[id])));
    routes.forEach(r => r.forEach(p => all.push(p)));
    if (!all.length) return "";
    const [vx, vy, vw, vh] = bbox(all, 260, 30);
    const u = vw / 100;
    const uid = "a" + Math.random().toString(36).slice(2, 8);
    let s = `<svg class="map map--all" viewBox="${vx.toFixed(1)} ${vy.toFixed(1)} ${vw.toFixed(1)} ${vh.toFixed(1)}" role="img" aria-label="${esc(opts.label || "")}">`;
    s += `<defs><clipPath id="${uid}"><rect x="${vx}" y="${vy}" width="${vw}" height="${vh}"/></clipPath></defs><g clip-path="url(#${uid})">`;
    s += `<rect class="map__sea" x="${vx}" y="${vy}" width="${vw}" height="${vh}"/>`;
    s += `<path class="map__others" d="${G.others}"/><path class="map__land" d="${G.nic}"/><path class="map__lake" d="${G.lakes}"/>`;
    routes.forEach((r, i) => {
      if (r.length < 2) return;
      const c = (opts.colors || [])[i % ((opts.colors || []).length || 1)] || "#e0261c";
      s += `<g class="map__r" data-r="${i}" style="--c:${c};--i:${i}">`;
      s += `<path class="map__route" pathLength="1" d="${smoothPath(r)}" style="stroke:${c};stroke-width:${(0.95 * u).toFixed(2)}px"/>`;
      s += `<circle class="map__dot" cx="${r[0][0].toFixed(1)}" cy="${r[0][1].toFixed(1)}" r="${(1.3 * u).toFixed(2)}" style="fill:${c}"/>`;
      s += `<circle class="map__dot" cx="${r[r.length - 1][0].toFixed(1)}" cy="${r[r.length - 1][1].toFixed(1)}" r="${(1.3 * u).toFixed(2)}" style="fill:${c}"/>`;
      s += `</g>`;
    });
    const ref = (txt, lon, lat, cls) => {
      const [x, y] = proj({ lon, lat });
      if (x > vx && x < vx + vw && y > vy && y < vy + vh)
        s += `<text class="map__ref ${cls || ""}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" style="font-size:${(2.6 * u).toFixed(2)}px">${txt}</text>`;
    };
    ref(opts.lang === "de" ? "PAZIFIK" : "OCÉANO PACÍFICO", -86.9, 11.45, "map__ref--sea");
    ref(opts.lang === "de" ? "KARIBIK" : "MAR CARIBE", -83.2, 12.6, "map__ref--sea");
    ref("Cocibolca", -85.3, 11.55, "map__ref--lake");
    ref("COSTA RICA", -84.6, 10.62);
    ref("HONDURAS", -86.0, 14.35);
    // nombres de las ciudades principales como referencia
    ["managua", "granada", "leon", "san-carlos", "matagalpa"].forEach(id => {
      const p = places[id]; if (!p) return;
      const [x, y] = proj(p);
      if (x > vx && x < vx + vw && y > vy && y < vy + vh)
        s += `<circle class="map__city" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(0.7 * u).toFixed(2)}"/><text class="map__label map__label--city" x="${(x + 1.6 * u).toFixed(1)}" y="${(y - 1.2 * u).toFixed(1)}" style="font-size:${(2.6 * u).toFixed(2)}px;stroke-width:${(0.8 * u).toFixed(2)}px">${esc(p.n)}</text>`;
    });
    s += `</g></svg>`;
    return s;
  }

  window.WE_MAP = { render, renderAll, routeOf, proj };
})();
