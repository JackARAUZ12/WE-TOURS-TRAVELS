// Función «contacto»: recibe el formulario de la página, guarda una copia en
// public.contact_messages y avisa por correo (Resend) a la dirección configurada
// en el panel (ajuste contact_notify_email; si está vacío, se usa el ajuste email).
//
// Secretos (Supabase → Edge Functions → Secrets):
//   RESEND_API_KEY  clave de Resend (obligatoria para enviar correos)
//   CONTACT_FROM    remitente; mientras no haya dominio verificado en Resend
//                   se usa "WE Tours & Travels <onboarding@resend.dev>"
import { createClient } from "npm:@supabase/supabase-js@2";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "content-type, apikey, authorization, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, "Content-Type": "application/json" } });

const clean = (v: unknown, max: number) => String(v ?? "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max);
const html = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));

async function sha256(s: string) {
  const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return Array.from(new Uint8Array(b)).map((x) => x.toString(16).padStart(2, "0")).join("");
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ ok: false, error: "method" }, 405);

  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return json({ ok: false, error: "json" }, 400); }

  // Protección contra robots: campo trampa vacío y al menos 3 s llenando el formulario.
  // A los robots se les responde «ok» para que no insistan, pero no se guarda nada.
  if (clean(b.website, 200) || Number(b.elapsed) < 3000) return json({ ok: true });

  const m = {
    name: clean(b.name, 120),
    email: clean(b.email, 160).toLowerCase(),
    phone: clean(b.phone, 40),
    country: clean(b.country, 80),
    tour: clean(b.tour, 120),
    message: clean(b.message, 4000),
    lang: clean(b.lang, 2) === "de" ? "de" : "es",
    page: clean(b.page, 200),
  };
  if (!m.name || !m.message || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m.email)) return json({ ok: false, error: "fields" }, 400);

  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });

  // Límite: 3 mensajes cada 10 minutos por conexión.
  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim();
  const ip_hash = ip ? await sha256(ip + ":we-tours") : null;
  if (ip_hash) {
    const since = new Date(Date.now() - 10 * 60 * 1000).toISOString();
    const { count } = await db.from("contact_messages").select("id", { count: "exact", head: true }).eq("ip_hash", ip_hash).gte("created_at", since);
    if ((count ?? 0) >= 3) return json({ ok: false, error: "rate" }, 429);
  }

  // Nombre de la gira en español (para el aviso) a partir del identificador.
  let tourTitle = "Otra / aún no lo sabe";
  if (m.tour) {
    const { data } = await db.from("tours").select("title_es").eq("slug", m.tour).maybeSingle();
    tourTitle = data?.title_es || m.tour;
  }

  const { data: row, error: insErr } = await db.from("contact_messages")
    .insert({ ...m, tour: tourTitle, ip_hash }).select("id").single();
  if (insErr) { console.error("insert", insErr); return json({ ok: false, error: "save" }, 500); }

  // Destinatario configurable desde el panel.
  const { data: st } = await db.from("settings").select("key,value").in("key", ["contact_notify_email", "email"]);
  const get = (k: string) => (st || []).find((r) => r.key === k)?.value?.trim() || "";
  const to = get("contact_notify_email") || get("email");
  const key = Deno.env.get("RESEND_API_KEY");

  let emailed = false, email_error: string | null = null;
  if (!key) email_error = "Falta RESEND_API_KEY";
  else if (!to) email_error = "Sin destinatario";
  else {
    const digits = m.phone.replace(/\D/g, "");
    const replyLink = `mailto:${encodeURIComponent(m.email)}?subject=${encodeURIComponent((m.lang === "de" ? "Ihre Anfrage – " : "Su consulta – ") + tourTitle)}`;
    const rowHtml = (k: string, v: string) => v ? `<tr><td style="padding:8px 14px 8px 0;color:#5a6b85;font-size:13px;white-space:nowrap;vertical-align:top">${k}</td><td style="padding:8px 0;font-size:15px;color:#0c1d38">${v}</td></tr>` : "";
    const body = `<!doctype html><html><body style="margin:0;background:#eef4fb;font-family:Arial,Helvetica,sans-serif">
<table width="100%" cellpadding="0" cellspacing="0" style="padding:24px 12px"><tr><td align="center">
<table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#fff;border-radius:14px;overflow:hidden">
<tr><td style="background:linear-gradient(120deg,#0648b8,#0a6fe0,#1d9df6);background-color:#0a6fe0;padding:22px 26px;color:#fff">
<div style="font-size:12px;letter-spacing:2px;text-transform:uppercase;opacity:.85">WE Tours &amp; Travels · Formulario de la página</div>
<div style="font-size:22px;font-weight:bold;margin-top:6px">Nueva consulta de ${html(m.name)}</div></td></tr>
<tr><td style="padding:22px 26px">
<table cellpadding="0" cellspacing="0">
${rowHtml("Gira", `<b>${html(tourTitle)}</b>`)}
${rowHtml("Nombre", html(m.name))}
${rowHtml("Correo", `<a href="mailto:${html(m.email)}" style="color:#0a56b8">${html(m.email)}</a>`)}
${rowHtml("WhatsApp / tel.", html(m.phone))}
${rowHtml("País", html(m.country))}
${rowHtml("Idioma", m.lang === "de" ? "Alemán (DE)" : "Español (ES)")}
</table>
<div style="margin-top:18px;padding:16px 18px;background:#f4f8ff;border-left:4px solid #0a6fe0;border-radius:6px;font-size:15px;line-height:1.55;color:#0c1d38;white-space:pre-wrap">${html(m.message)}</div>
<table cellpadding="0" cellspacing="0" style="margin-top:22px"><tr>
<td style="padding-right:10px"><a href="${replyLink}" style="display:inline-block;background:#0a6fe0;color:#fff;text-decoration:none;font-weight:bold;padding:12px 18px;border-radius:8px">Responder por correo</a></td>
${digits.length >= 7 ? `<td><a href="https://wa.me/${digits}" style="display:inline-block;background:#25d366;color:#fff;text-decoration:none;font-weight:bold;padding:12px 18px;border-radius:8px">Escribir por WhatsApp</a></td>` : ""}
</tr></table>
<p style="margin-top:22px;font-size:12px;color:#8a97ab">También puede pulsar «Responder» en su correo: la respuesta irá directamente a ${html(m.email)}.</p>
</td></tr></table></td></tr></table></body></html>`;
    const text = [`Nueva consulta desde la página`, ``, `Gira: ${tourTitle}`, `Nombre: ${m.name}`, `Correo: ${m.email}`,
      m.phone && `WhatsApp/tel.: ${m.phone}`, m.country && `País: ${m.country}`, `Idioma: ${m.lang.toUpperCase()}`, ``, m.message].filter((x) => x !== "" && x).join("\n");

    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: Deno.env.get("CONTACT_FROM") || "WE Tours & Travels <onboarding@resend.dev>",
        to: [to],
        reply_to: m.email,
        subject: `Nueva consulta: ${tourTitle} – ${m.name}`,
        html: body,
        text,
      }),
    });
    if (r.ok) emailed = true;
    else { email_error = `Resend ${r.status}: ${(await r.text()).slice(0, 300)}`; console.error(email_error); }
  }
  await db.from("contact_messages").update({ emailed, email_error }).eq("id", row.id);

  // El mensaje ya quedó guardado: para el visitante el envío fue correcto.
  return json({ ok: true });
});
