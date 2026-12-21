# WE Tours & Travels — Análisis del material y decisiones

Documento de trabajo de TechWorld Studio. Recoge lo que se encontró al revisar el
documento maestro y las carpetas 01–07, cómo se resolvió en el sitio y lo que
sigue pendiente de confirmar con Walter Espinoza.

Regla aplicada en todo el sitio: **no se inventaron servicios, precios, hoteles,
fechas ni cifras.** Todo el texto publicado está copiado de los documentos
entregados. Lo que se tuvo que proponer está marcado abajo como **[PROPUESTA]**.

---

## 1. Lo que se construyó (según el documento maestro)

| Requisito | Cómo quedó |
|---|---|
| Bilingüe ES–DE con selector visible | Botones ES/DE en la cabecera; recuerda la elección; `?lang=de` en enlaces |
| Menú: Inicio · Sobre mí · Ven a Nicaragua · Preguntas frecuentes · Contacto | Exactamente esos cinco, en ese orden |
| Testimonios dentro de Inicio, no en el menú | Sección en Inicio, 3 destacados + «Leer más comentarios» |
| Celeste predominante + colores del logo | Celeste tomado del fondo del logo (#3BCBFC), azul marino, verde, rojo y naranja del logo |
| Arial, base 13 pt, títulos/botones/etiquetas en negrita | `html { font-size: 13pt }`, Arial en todo el sitio y el panel |
| 5 giras de la carpeta 03 | A–E con itinerario completo día por día y mapa real de la ruta |
| Precios ocultos si no están confirmados | `price_visible = false` en todas; el panel lo activa por gira |
| Fotos generales, no galerías por gira | Fotos de la carpeta 06 repartidas por el sitio |
| Video de YouTube en Ven a Nicaragua | Video `NefqGZhhhCA`, carga solo al hacer clic (youtube-nocookie) |
| WhatsApp, correo, Messenger | Botón flotante de WhatsApp, mensajes prellenados según la gira, página de Contacto |
| Panel administrativo | `/admin/`: giras, días, mapa, fotos, PDF, precios, condiciones, publicar/ocultar, testimonios, FAQ, textos, contacto |
| Sin reservas ni pagos en línea, sin CRM | No hay; todo termina en WhatsApp o correo |
| Solo Supabase + GitHub | Base de datos, acceso y fotos en Supabase; código en GitHub; sitio estático sin servicios de pago |

Detalles que buscan que el sitio no parezca hecho con plantilla:
mapas de Nicaragua reales (Natural Earth) con la ruta de cada gira dibujada
y sus paradas, que se iluminan al leer cada día del itinerario; textos en
primera persona de Walter; los testimonios se muestran en su alemán original
con la traducción a un clic; coordenadas reales en las fotos de portada.

---

## 2. Inconsistencias encontradas en el material

### Giras
1. **Inicio, bloque 4 nombra dos giras que no existen en el catálogo:**
   «Naturaleza, volcanes y aventura» y «La Nicaragua profunda – Experiencia Premium».
   El catálogo (carpeta 03) tiene D = *Grupo Guardabarranco* (archivo
   `D_Nicaragua_Colonial`) y E = *Grupo Jaguar* (archivo `E_Rio_San_Juan_Solentiname`).
   → Se usó el catálogo, como indica el documento maestro §5.
2. **Nombre alemán de la gira C:** catálogo «Kultur- und Kolonialrouten» vs. Inicio
   «Kultur- und Kolonialrundreisen». → Se usó el del catálogo.
3. **Gira E sin frase principal en español** (solo alemán: «Nicaragua: Natur und Kultur»)
   y sin número de noches. → En español no se muestra frase; duración «12 días».
4. **«Qué incluye / no incluye» de D y E** están redactados como notas internas
   («El programa original señala…», «debe confirmarse antes de publicar»).
   → Guardados en el panel pero **ocultos** (`show_services = false`) hasta tener el texto final.
5. Ninguna gira trae precio confirmado → todos ocultos.

### Tono
6. La gira C y la página de Contacto usan «usted»; el resto del sitio y las FAQ usan «tú».
   → Se respetó el texto tal cual. **Recomendación:** unificar en «tú» (el alemán ya usa «Sie» en todo, correcto).

### Testimonios
7. Los testimonios vienen de viajes a **Costa Rica y Panamá** con el operador
   Puraventura. → No se presentan como reseñas de Nicaragua; nota pública **[PROPUESTA]**
   bajo la sección aclarando que son de viajeros que Walter guió en Centroamérica.
8. En los testimonios aparece «Espinosa» (con s). Se dejó como en la fuente.
9. El documento de testimonios pide consentimiento de los autores; el maestro dice que no es necesario. → **Confirmar.** Se usan nombres tal como aparecen en la fuente.
10. Ramona L. no tiene valoración en la fuente → se muestra sin estrellas.

### Textos y traducciones
11. «Ven a Nicaragua» en alemán: el documento dice «se definirá». → **[PROPUESTA]** «Nicaragua erleben».
12. FAQ de tortugas: la pregunta en la versión española estaba escrita en alemán.
    → **[PROPUESTA]** «¿Cuándo se pueden observar tortugas marinas en Nicaragua?».
13. Inicio: la pregunta de la «promesa» no tiene versión alemana → no se muestra en DE.
14. Documento de marca menciona a «Mauricio Paredes»; «Sobre mí» dice «un amigo». → Se usó «Sobre mí».
15. Fecha del documento maestro «17/12/2027» (probable 2025); carpeta «Walter Espiniza»;
    archivos «Sasn Fernando», «Fernndo_Solentinme». Solo afecta nombres internos.

### Contacto
16. **Messenger:** no se entregó enlace. → **[PROPUESTA]** `https://m.me/Walllyespinoza`
    (deducido del Facebook entregado). Confirmar que abre el chat correcto.
17. El correo es de Gmail. **Recomendación:** correo con dominio propio cuando haya dominio.

---

## 3. Fotografías y logo

- **«Foto de portada» mide 610 px de ancho:** insuficiente para portada a pantalla completa. Se usó como apoyo, no como portada principal.
- Muchas fotos de la carpeta 06 son miniaturas (~300 px) o llevan **marcas de agua de terceros** (GHL, LUXURY…, «Nicaragua»). → **Excluidas**: publicarlas podría infringir derechos de autor.
- 9 archivos duplicados (mismo contenido, distinto nombre).
- Se publicaron 24 fotos, optimizadas a WebP en 900 px y 2000 px (≈5 MB en total).
- **Logo:** solo existe en imagen con fondo celeste incrustado. Para la cabecera se recortó la palabra «WE Tours & Travels». **Pedir versión vectorial (SVG/PDF/AI) con fondo transparente.** El eslogan del logo solo está en español.
- **Recomendación:** fotos originales en alta resolución tomadas por Walter o con licencia; idealmente horizontales, ≥2000 px.

---

## 4. Pendiente de confirmar con el cliente

1. Nombre alemán de «Ven a Nicaragua» (propuesto: «Nicaragua erleben»).
2. Enlace de Messenger.
3. Texto de la nota pública sobre el origen de los testimonios.
4. Corrección de la pregunta de tortugas en español.
5. Textos finales de «Qué incluye / no incluye» de D y E, y precios (si se publicarán).
6. Frase en español de la gira E.
7. Logo vectorial y fotos en alta resolución sin marcas de agua.
8. Unificar «usted»/«tú».
9. Consentimiento de los autores de testimonios.

## 5. Recomendaciones fuera del alcance (cotizar aparte)

- **Impressum y Datenschutzerklärung:** obligatorios en la práctica si el sitio se dirige al mercado alemán/austriaco/suizo. Requieren datos legales del titular.
- Dominio propio y correo profesional.
- SEO: el sitio es una sola página con rutas `#/`; funciona en GitHub Pages sin costo, pero para posicionar mejor cada gira convendría prerenderizar páginas estáticas.

## 6. Seguridad del panel

- Acceso con correo y contraseña de Supabase. **Solo pueden registrarse correos de la tabla `admins`** (un disparador rechaza cualquier otro).
- Lectura pública solo de contenido publicado; escritura solo para administradores (RLS en todas las tablas y en el almacenamiento de fotos).
- La clave del sitio es la clave pública (publishable) de Supabase; no hay secretos en el repositorio.
- Recomendado en el panel de Supabase: Authentication → desactivar «Allow new users to sign up» después de que los administradores creen su cuenta.
