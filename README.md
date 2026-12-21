# WE Tours & Travels — Sitio web

Sitio bilingüe (español / alemán) de Walter Espinoza, guía turístico en Nicaragua.
Desarrollado por TechWorld Studio.

- **Sitio público:** `index.html` (Inicio, Sobre mí, Ven a Nicaragua + 5 giras, Preguntas frecuentes, Contacto).
- **Panel administrativo:** `admin/` — editar giras, itinerarios, mapa, fotos, PDF, precios, condiciones, publicar/ocultar, testimonios, preguntas frecuentes, textos y datos de contacto.
- **Backend:** Supabase (base de datos, acceso al panel y almacenamiento de fotos).
- **Análisis del material y pendientes del cliente:** [`docs/ANALISIS.md`](docs/ANALISIS.md).

## Estructura

```
index.html                 sitio público (HTML/CSS/JS sin compilación)
assets/js/config.js        URL y clave pública de Supabase
assets/js/data.js          carga del contenido desde Supabase (con respaldo local)
assets/js/map.js           mapas de ruta de cada gira
assets/js/app.js           vistas, rutas e idiomas
assets/content-fallback.js copia del contenido inicial (si Supabase no responde)
assets/geo.js              contornos de Nicaragua (Natural Earth, dominio público)
assets/img/                fotos optimizadas (WebP 900 y 2000 px)
admin/                     panel administrativo
supabase/migrations/       esquema, seguridad (RLS) y almacenamiento
supabase/seed.sql          contenido inicial
tools/contenido.py         fuente del contenido inicial (textos del cliente)
tools/generar.py           genera seed.sql y content-fallback.js
```

## Publicar

Es un sitio estático: GitHub Pages (Settings → Pages → rama `main`, carpeta `/`) o cualquier hosting estático.

## Administradores

1. Añadir el correo en la tabla `public.admins` (Supabase → Table editor).
2. Esa persona abre `/admin/`, escribe su correo y una contraseña y pulsa **«Primer acceso: crear contraseña»**; confirma el correo que le llega.
3. Después, en Supabase → Authentication → Sign In / Providers, se recomienda desactivar el registro de nuevos usuarios.

## Regenerar el contenido inicial

```bash
python3 tools/generar.py
```

Solo hace falta si se cambia `tools/contenido.py`. Una vez cargado, el contenido se edita desde el panel.
