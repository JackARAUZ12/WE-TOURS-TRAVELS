# -*- coding: utf-8 -*-
"""Genera supabase/seed.sql y assets/content-fallback.js desde tools/contenido.py.
Uso: python3 tools/generar.py
"""
import json, os, sys
sys.path.insert(0, os.path.dirname(__file__))
import contenido as C

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# Lugares del mapa (coordenadas aproximadas, uso orientativo).
PLACES = {
    "managua": ("Managua", 12.136, -86.251),
    "masaya": ("Volcán Masaya", 11.984, -86.161),
    "granada": ("Granada", 11.930, -85.956),
    "isletas": ("Isletas", 11.880, -85.920),
    "mombacho": ("Volcán Mombacho", 11.826, -85.968),
    "laguna-apoyo": ("Laguna de Apoyo", 11.915, -86.035),
    "catarina": ("Catarina", 11.912, -86.074),
    "san-juan-oriente": ("San Juan de Oriente", 11.905, -86.073),
    "rivas": ("Rivas", 11.437, -85.826),
    "san-jorge": ("San Jorge", 11.455, -85.800),
    "moyogalpa": ("Moyogalpa", 11.540, -85.697),
    "punta-jesus-maria": ("Punta Jesús María", 11.553, -85.717),
    "concepcion": ("Volcán Concepción", 11.538, -85.622),
    "maderas": ("Volcán Maderas", 11.446, -85.515),
    "charco-verde": ("Charco Verde", 11.481, -85.643),
    "el-ceibo": ("Museo El Ceibo", 11.519, -85.668),
    "ojo-de-agua": ("Ojo de Agua", 11.513, -85.585),
    "el-porvenir": ("Finca El Porvenir", 11.470, -85.560),
    "finca-magdalena": ("Finca Magdalena", 11.452, -85.552),
    "san-ramon": ("Cascada San Ramón", 11.418, -85.516),
    "san-juan-del-sur": ("San Juan del Sur", 11.253, -85.870),
    "leon": ("León", 12.435, -86.879),
    "leon-viejo": ("León Viejo", 12.398, -86.617),
    "cerro-negro": ("Cerro Negro", 12.506, -86.702),
    "rota": ("Volcán Rota", 12.552, -86.745),
    "telica": ("Volcán Telica", 12.602, -86.845),
    "cosiguina": ("Volcán Cosigüina", 12.980, -87.570),
    "las-penitas": ("Las Peñitas", 12.360, -87.020),
    "juan-venado": ("Juan Venado", 12.330, -86.990),
    "chichigalpa": ("Chichigalpa", 12.577, -87.027),
    "nagarote": ("Nagarote", 12.266, -86.565),
    "san-jacinto": ("Hervideros de San Jacinto", 12.600, -86.780),
    "matagalpa": ("Matagalpa", 12.927, -85.917),
    "selva-negra": ("Selva Negra", 13.000, -85.910),
    "san-carlos": ("San Carlos", 11.123, -84.778),
    "solentiname": ("Solentiname", 11.170, -85.020),
    "los-guatuzos": ("Los Guatuzos", 11.040, -84.930),
    "papaturro": ("Río Papaturro", 11.010, -84.990),
    "el-castillo": ("El Castillo", 11.017, -84.400),
    "greytown": ("Greytown", 10.920, -83.700),
}


def q(v):
    if v is None:
        return "null"
    if isinstance(v, bool):
        return "true" if v else "false"
    if isinstance(v, int):
        return str(v)
    if isinstance(v, list):
        return "array[" + ",".join(q(x) for x in v) + "]::text[]" if v else "'{}'::text[]"
    return "'" + str(v).replace("'", "''") + "'"


TOUR_COLS = ["code", "slug", "sort", "days_count", "title_es", "title_de", "duration_es", "duration_de",
             "tagline_es", "tagline_de", "intro_es", "intro_de", "itinerary_title_es", "itinerary_title_de",
             "closing_title_es", "closing_title_de", "closing_es", "closing_de", "motto_es", "motto_de",
             "cta_es", "cta_de", "included_es", "included_de", "excluded_es", "excluded_de",
             "recommendations_es", "recommendations_de", "cover_image", "card_image"]


def build():
    sql = ["-- Generado por tools/generar.py. No editar a mano.", "begin;",
           "delete from public.tour_days; delete from public.tours; delete from public.testimonials;",
           "delete from public.faqs; delete from public.content_blocks; delete from public.settings;"]
    data = {"settings": {}, "blocks": {}, "tours": [], "testimonials": [], "faqs": []}

    for k, v, label in C.SETTINGS:
        sql.append(f"insert into public.settings(key,value,label) values ({q(k)},{q(v)},{q(label)});")
        data["settings"][k] = v

    for i, b in enumerate(C.B):
        sql.append(f"insert into public.content_blocks(key,grp,label,sort,es,de) values "
                   f"({q(b['key'])},{q(b['grp'])},{q(b['label'])},{i},{q(b['es'])},{q(b['de'])});")
        data["blocks"][b["key"]] = {"es": b["es"], "de": b["de"]}

    for t in C.TOURS:
        row = {c: t.get(c, "") for c in TOUR_COLS}
        cols = ",".join(TOUR_COLS)
        vals = ",".join(q(row[c]) for c in TOUR_COLS)
        sql.append(f"insert into public.tours({cols}) values ({vals});")
        jt = dict(row, status="published", show_services=False, price_visible=False,
                  price_es="", price_de="", conditions_es="", conditions_de="", pdf_url="", days=[])
        for j, d in enumerate(t["days"]):
            le, ld, te, td, be, bd, pl = d
            sql.append("insert into public.tour_days(tour_id,sort,label_es,label_de,title_es,title_de,body_es,body_de,places) "
                       f"select id,{j},{q(le)},{q(ld)},{q(te)},{q(td)},{q(be)},{q(bd)},{q(pl)} from public.tours where slug={q(t['slug'])};")
            jt["days"].append(dict(label_es=le, label_de=ld, title_es=te, title_de=td, body_es=be, body_de=bd, places=pl))
        data["tours"].append(jt)

    for i, (a, dt, r, te, td, o, tr, ex, ft) in enumerate(C.TESTIMONIALS):
        sql.append("insert into public.testimonials(sort,author,travel_date,rating,theme_es,theme_de,original_text,translation_es,is_excerpt,featured) values "
                   f"({i},{q(a)},{q(dt)},{q(r)},{q(te)},{q(td)},{q(o)},{q(tr)},{q(ex)},{q(ft)});")
        data["testimonials"].append(dict(author=a, travel_date=dt, rating=r, theme_es=te, theme_de=td,
                                         original_text=o, translation_es=tr, is_excerpt=ex, featured=ft))

    for i, (cat, qe, qd, ae, ad) in enumerate(C.FAQ):
        sql.append("insert into public.faqs(sort,category_es,category_de,question_es,question_de,answer_es,answer_de) values "
                   f"({i},{q(cat[0])},{q(cat[1])},{q(qe)},{q(qd)},{q(ae)},{q(ad)});")
        data["faqs"].append(dict(category_es=cat[0], category_de=cat[1], question_es=qe, question_de=qd,
                                 answer_es=ae, answer_de=ad))
    sql.append("commit;")

    os.makedirs(os.path.join(ROOT, "supabase"), exist_ok=True)
    open(os.path.join(ROOT, "supabase", "seed.sql"), "w", encoding="utf-8").write("\n".join(sql) + "\n")
    js = ("// Copia de respaldo del contenido (se usa solo si Supabase no responde).\n"
          "// Generado por tools/generar.py. No editar a mano.\n"
          "window.WE_FALLBACK=" + json.dumps(data, ensure_ascii=False) + ";\n"
          "window.WE_PLACES=" + json.dumps({k: {"n": n, "lat": la, "lon": lo} for k, (n, la, lo) in PLACES.items()},
                                           ensure_ascii=False) + ";\n")
    open(os.path.join(ROOT, "assets", "content-fallback.js"), "w", encoding="utf-8").write(js)

    # Verificación: todo lugar usado existe
    used = {p for t in C.TOURS for d in t["days"] for p in d[6]}
    missing = used - PLACES.keys()
    assert not missing, missing
    print("ok", len(sql), "sentencias;", len(C.TOURS), "giras;", len(C.TESTIMONIALS), "testimonios;", len(C.FAQ), "FAQ;", len(C.B), "bloques")


if __name__ == "__main__":
    build()
