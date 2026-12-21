# -*- coding: utf-8 -*-
"""
Fuente única del contenido inicial de WE Tours & Travels.

Todos los textos están copiados literalmente de los documentos entregados por
WE Tours & Travels (carpetas 00–06). No se han redactado servicios, precios,
hoteles ni fechas por inferencia. Las pocas líneas de interfaz que no existían
en los documentos están marcadas con  # [PROPUESTA TWS]  y deben aprobarse.

Uso:  python3 tools/generar.py   -> supabase/seed.sql y assets/content-fallback.js
"""

# ---------------------------------------------------------------------------
# AJUSTES / CONTACTO  (05_Contacto_WE_Tours_ES_DE.docx)
# ---------------------------------------------------------------------------
SETTINGS = [
    # key, value, etiqueta en el panel
    ("whatsapp_number", "50587832607", "WhatsApp (solo dígitos, con código de país)"),
    ("whatsapp_display", "+505 8783 2607", "WhatsApp (como se muestra)"),
    ("email", "wallyespinoza@gmail.com", "Correo electrónico"),
    ("facebook_url", "https://www.facebook.com/Walllyespinoza/", "Facebook"),
    # [PROPUESTA TWS] El documento pide Messenger pero no entrega el enlace.
    # m.me/<usuario de Facebook> es el formato estándar: CONFIRMAR con Walter.
    ("messenger_url", "https://m.me/Walllyespinoza", "Messenger (confirmar)"),
    ("instagram_url", "https://www.instagram.com/_we_tours_and_travels/", "Instagram"),
    ("youtube_id", "NefqGZhhhCA", "Video de YouTube (ID) – sección Ven a Nicaragua"),
]

# ---------------------------------------------------------------------------
# BLOQUES DE TEXTO EDITABLES  (key, grupo, descripción, es, de)
# ---------------------------------------------------------------------------
B = []
def blk(key, group, label, es, de=""):
    B.append(dict(key=key, grp=group, label=label, es=es.strip(), de=de.strip()))

# ---- Marca (01_Identidad / Documento maestro) ----
blk("brand.presentation", "Marca", "Presentación personal",
    "Walter Espinoza – Tu guía turístico personal en Nicaragua.",
    "Walter Espinoza – Ihr persönlicher Reiseleiter in Nicaragua.")
blk("brand.slogan", "Marca", "Eslogan",
    "Descubrir Nicaragua. Vivirla de manera personal.",
    "Nicaragua entdecken. Persönlich erleben.")

# ---- Inicio (02_Inicio_WE_Tours_ES_DE.docx) ----
blk("home.hero_title", "Inicio", "Bloque 1 · Título",
    "Nicaragua te espera. Descúbrela conmigo.",
    "Nicaragua erwartet Sie. Entdecken Sie das Land mit mir.")
blk("home.hero_text", "Inicio", "Bloque 1 · Texto",
    "Soy Walter Espinoza, guía turístico profesional. Quiero acompañarte a descubrir una Nicaragua auténtica: sus volcanes, paisajes, playas, historia, cultura y su gente.",
    "Ich bin Walter Espinoza, professioneller Reiseleiter. Ich möchte Sie dabei begleiten, ein authentisches Nicaragua zu entdecken: seine Vulkane, Landschaften, Strände, Geschichte, Kultur und die Menschen, die dieses Land so besonders machen.")
blk("home.hero_tagline", "Inicio", "Bloque 1 · Frase",
    "Viajes personales. Experiencias auténticas. Momentos inolvidables.",
    "Persönliche Reisen. Authentische Erlebnisse. Unvergessliche Momente.")
blk("home.guide_kicker", "Inicio", "Bloque 2 · Rótulo",
    "Conoce a tu guía", "Lernen Sie Ihren Reiseleiter kennen")
blk("home.guide_title", "Inicio", "Bloque 2 · Título",
    "Conoce Nicaragua conmigo", "Entdecken Sie Nicaragua mit mir")
blk("home.guide_text", "Inicio", "Bloque 2 · Texto",
    """Soy Walter Espinoza, guía turístico profesional con 15 años de experiencia acompañando viajeros de habla alemana por Centroamérica.

Conozco Nicaragua, su gente, sus paisajes y sus historias. Me apasiona compartir mucho más que los destinos turísticos: quiero mostrarte esos lugares, costumbres y experiencias que hacen especial a este país.

Mi objetivo es que no solo visites Nicaragua, sino que te lleves una experiencia que permanezca contigo.""",
    """Ich bin Walter Espinoza, professioneller Reiseleiter mit 15 Jahren Erfahrung in der Begleitung deutschsprachiger Reisender in Mittelamerika.

Ich kenne Nicaragua, seine Menschen, Landschaften und Geschichten. Es begeistert mich, Ihnen mehr als nur die bekannten Sehenswürdigkeiten zu zeigen. Ich möchte Ihnen besondere Orte, Traditionen und Erlebnisse näherbringen, die dieses Land einzigartig machen.

Mein Ziel ist es, dass Sie Nicaragua nicht nur besuchen, sondern Erlebnisse mit nach Hause nehmen, die Ihnen lange in Erinnerung bleiben.""")
blk("home.diff_kicker", "Inicio", "Bloque 3 · Rótulo",
    "Nuestra diferencia", "Was uns besonders macht")
blk("home.diff_title", "Inicio", "Bloque 3 · Título",
    "Nicaragua, más allá de los destinos turísticos",
    "Nicaragua – mehr als nur touristische Sehenswürdigkeiten")
blk("home.diff_items", "Inicio", "Bloque 3 · Puntos (uno por línea: Título:: texto)",
    """Experiencia profesional:: 15 años acompañando viajeros internacionales.
Atención personal:: viajarás acompañado directamente por mí o por un guía experimentado de mi entera confianza.
Conocimiento local:: descubrirás la historia, cultura y tradiciones de Nicaragua.
Experiencias auténticas:: volcanes, naturaleza, playas, gastronomía y encuentros con su gente.""",
    """Berufserfahrung:: 15 Jahre Erfahrung in der Begleitung internationaler Reisender.
Persönliche Betreuung:: Sie reisen direkt mit mir oder mit einem erfahrenen Reiseleiter meines vollsten Vertrauens.
Ortskenntnis:: Sie entdecken die Geschichte, Kultur und Traditionen Nicaraguas.
Authentische Erlebnisse:: Vulkane, Natur, Strände, Gastronomie und persönliche Begegnungen mit den Menschen vor Ort.""")
blk("home.diff_closing", "Inicio", "Bloque 3 · Cierre",
    "No se trata solamente de conocer lugares, sino de vivir experiencias que recordarás toda la vida.",
    "Es geht nicht nur darum, Orte zu besuchen, sondern Erlebnisse zu sammeln, die Sie ein Leben lang in Erinnerung behalten werden.")
blk("home.promise_question", "Inicio", "Promesa · Pregunta (Identidad de marca §6)",
    "¿Por qué eligieron Nicaragua?", "")
blk("home.promise_quote", "Inicio", "Promesa · Cita (Identidad de marca §6)",
    "Eligieron bien. Se llevarán el mejor recuerdo de viaje de su vida. Y es una promesa.",
    "Sie haben sich richtig entschieden. Sie werden mit einer unvergesslichen Reiseerinnerung nach Hause zurückkehren. Das verspreche ich Ihnen.")
blk("home.tours_kicker", "Inicio", "Bloque 4 · Rótulo", "Nuestras giras", "Unsere Reisen")
blk("home.tours_title", "Inicio", "Bloque 4 · Título",
    "Descubre nuestras giras por Nicaragua",
    "Entdecken Sie unsere Reisen durch Nicaragua")
blk("home.tours_text", "Inicio", "Bloque 4 · Texto",
    "Cada viajero tiene una manera diferente de descubrir el mundo. Por eso, quiero ofrecerte experiencias que te permitan conocer Nicaragua desde distintas perspectivas: aventura, naturaleza, cultura, historia y descanso.",
    "Jeder Mensch hat seine eigene Art, die Welt zu entdecken. Deshalb möchte ich Ihnen verschiedene Möglichkeiten bieten, Nicaragua kennenzulernen: Abenteuer, Natur, Kultur, Geschichte und Erholung.")
blk("home.cta_title", "Inicio", "Bloque 5 · Título",
    "¿Listo para descubrir Nicaragua?", "Bereit, Nicaragua zu entdecken?")
blk("home.cta_text", "Inicio", "Bloque 5 · Texto",
    "Descubre nuestras cinco propuestas de viaje y encuentra la experiencia que estás buscando.",
    "Entdecken Sie unsere fünf Reiseangebote und finden Sie das Reiseerlebnis, das zu Ihnen passt.")
blk("home.cta_button", "Inicio", "Bloque 5 · Botón",
    "Explorar las giras", "Reisen entdecken")
blk("home.testimonials_title", "Inicio", "Testimonios · Título (Testimonios.docx)",
    "Voces de nuestros viajeros", "Stimmen unserer Reisenden")
# [PROPUESTA TWS] Aviso público obligatorio según Documento maestro §7: los
# comentarios no proceden de viajes por Nicaragua. Redacción a aprobar.
blk("home.testimonials_note", "Inicio", "Testimonios · Aviso de procedencia (aprobar)",
    "Comentarios de viajeros a quienes acompañé como Reiseleiter en Costa Rica, Panamá y otros destinos de Centroamérica. Textos originales en alemán con su traducción.",
    "Rückmeldungen von Reisenden, die ich als Reiseleiter in Costa Rica, Panama und anderen Ländern Mittelamerikas begleitet habe.")

# ---- Sobre mí (03_Sobre_mi_Walter_Espinoza_ES_DE.docx) ----
blk("about.title", "Sobre mí", "Título",
    "Soy Walter Espinoza. Bienvenido a mi mundo.",
    "Ich bin Walter Espinoza. Willkommen in meiner Welt.")
blk("about.intro", "Sobre mí", "Introducción",
    """Mi camino en el turismo comenzó de una manera inesperada. En un momento en el que sentía que muchas puertas se habían cerrado, un amigo me ofreció la oportunidad de incorporarme al mundo de los viajes. Aquella decisión cambió mi vida y abrió una etapa que, desde entonces, me ha permitido conocer personas, culturas y lugares extraordinarios.

Hoy, después de 15 años de experiencia, sigo disfrutando de esta profesión con la misma pasión: compartir Nicaragua y acompañar a quienes desean descubrirla.""",
    """Mein Weg in den Tourismus begann auf unerwartete Weise. In einer Lebensphase, in der ich das Gefühl hatte, dass sich viele Türen geschlossen hatten, bot mir ein Freund die Möglichkeit, in die Welt des Reisens einzusteigen. Diese Entscheidung veränderte mein Leben und eröffnete mir einen neuen Weg, auf dem ich seitdem außergewöhnliche Menschen, Kulturen und Orte kennenlernen durfte.

Heute, nach 15 Jahren Berufserfahrung, übe ich diesen Beruf noch immer mit derselben Leidenschaft aus: Ich möchte Nicaragua mit Ihnen teilen und Menschen dabei begleiten, dieses Land zu entdecken.""")
blk("about.s1_title", "Sobre mí", "Sección 1 · Título",
    "15 años de experiencias en el camino", "15 Jahre Erfahrungen unterwegs")
blk("about.s1_text", "Sobre mí", "Sección 1 · Texto",
    """Durante estos años he acompañado a viajeros de habla alemana por Nicaragua y otros destinos de Centroamérica. Mi experiencia me ha llevado a asumir distintas responsabilidades, desde guía turístico hasta Tour Leader, organizando y acompañando grupos durante sus recorridos.

He aprendido que cada viaje es diferente y que un buen guía necesita mucho más que conocer los lugares: debe saber escuchar, comprender las necesidades de cada viajero, adaptarse a las circunstancias y encontrar soluciones cuando algo no sale como estaba previsto.""",
    """In all diesen Jahren habe ich deutschsprachige Reisende durch Nicaragua und andere Länder Mittelamerikas begleitet. Dabei habe ich unterschiedliche Aufgaben übernommen – vom Reiseleiter bis zum Tour Leader, der Gruppen organisiert und während ihrer Reise betreut.

Ich habe gelernt, dass jede Reise anders ist und ein guter Reiseleiter mehr können muss, als nur die Sehenswürdigkeiten zu kennen. Er sollte zuhören, die Wünsche der Reisenden verstehen, sich auf unterschiedliche Situationen einstellen und Lösungen finden, wenn einmal etwas nicht nach Plan läuft.""")
blk("about.s2_title", "Sobre mí", "Sección 2 · Título",
    "Mi pasión: compartir Nicaragua", "Meine Leidenschaft: Nicaragua zeigen")
blk("about.s2_text", "Sobre mí", "Sección 2 · Texto",
    """Nicaragua es mi país y me apasiona mostrarlo más allá de sus destinos conocidos. Sus volcanes, lagos, playas, ciudades coloniales, naturaleza, gastronomía, tradiciones y, sobre todo, su gente forman parte de una riqueza que quiero compartir contigo.

Me gusta descubrir y mostrar esos lugares, historias y costumbres que muchas veces quedan fuera de las rutas habituales del turismo. Creo que conocer un país también significa acercarse a su cultura y comprender la vida de quienes lo habitan.""",
    """Nicaragua ist mein Heimatland, und es begeistert mich, Ihnen mehr zu zeigen als nur die bekannten Reiseziele. Seine Vulkane, Seen, Strände, Kolonialstädte, die Natur, die Gastronomie, die Traditionen und vor allem die Menschen machen den besonderen Reichtum dieses Landes aus.

Ich entdecke und zeige gerne Orte, Geschichten und Traditionen, die oft abseits der üblichen touristischen Routen liegen. Denn ein Land kennenzulernen bedeutet für mich auch, seiner Kultur näherzukommen und das Leben der Menschen vor Ort besser zu verstehen.""")
blk("about.s3_title", "Sobre mí", "Sección 3 · Título",
    "Mi filosofía de viaje", "Meine Reisephilosophie")
blk("about.s3_text", "Sobre mí", "Sección 3 · Texto",
    """Para mí, viajar es mucho más que trasladarse de un lugar a otro o visitar una lista de atractivos. Es darse tiempo para observar, conversar, disfrutar de la naturaleza y dejarse sorprender.

Quiero que durante tu viaje puedas desconectarte por un momento de las preocupaciones cotidianas y vivir experiencias que te acerquen a la naturaleza y a las personas. Esa manera de entender los viajes también está presente en mi libro *Donde el mundo todavía sorprende*, donde comparto algunas de las experiencias y reflexiones que me ha regalado el camino.""",
    """Reisen bedeutet für mich viel mehr, als von einem Ort zum anderen zu fahren oder Sehenswürdigkeiten abzuhaken. Es bedeutet, sich Zeit zu nehmen, aufmerksam zu sein, Gespräche zu führen, die Natur zu genießen und sich überraschen zu lassen.

Ich möchte, dass Sie während Ihrer Reise für einen Moment Abstand vom Alltag gewinnen und Erlebnisse genießen können, die Sie der Natur und den Menschen näherbringen. Diese Sicht auf das Reisen findet sich auch in meinem Buch *Donde el mundo todavía sorprende*, in dem ich einige Erfahrungen und Gedanken teile, die mir mein Weg geschenkt hat.""")
blk("about.s4_title", "Sobre mí", "Sección 4 · Título",
    "¿Qué puedes esperar de mí?", "Was können Sie von mir erwarten?")
blk("about.s4_text", "Sobre mí", "Sección 4 · Texto",
    """Puedes esperar profesionalismo, responsabilidad, entusiasmo y atención personal. Me gusta que cada viajero se sienta acompañado y tenga la confianza de preguntar, compartir sus intereses y disfrutar el recorrido a su propio ritmo.

En algunos programas te acompañaré directamente; en otros, podrás viajar con un guía experimentado de mi entera confianza, que comparte mi compromiso con la calidad y la atención a cada viajero.""",
    """Sie können Professionalität, Verantwortungsbewusstsein, Begeisterung und persönliche Betreuung erwarten. Mir ist wichtig, dass Sie sich gut begleitet fühlen, Ihre Fragen stellen können, Ihre Interessen einbringen und die Reise in Ihrem eigenen Tempo genießen.

Bei einigen Reiseprogrammen begleite ich Sie persönlich. Bei anderen werden Sie von einem erfahrenen Reiseleiter meines vollsten Vertrauens betreut, der mein Engagement für Qualität und persönliche Aufmerksamkeit teilt.""")
blk("about.s5_title", "Sobre mí", "Sección 5 · Título",
    "Una invitación personal", "Eine persönliche Einladung")
blk("about.s5_text", "Sobre mí", "Sección 5 · Texto",
    """Soy Walter Espinoza. Nicaragua es mi país y será un placer compartirlo contigo.

Quiero que regreses a casa no solamente con fotografías, sino con recuerdos, encuentros y experiencias que permanezcan contigo mucho tiempo.""",
    """Ich bin Walter Espinoza. Nicaragua ist mein Heimatland, und es wird mir eine Freude sein, es mit Ihnen zu teilen.

Ich möchte, dass Sie nicht nur mit Fotos nach Hause zurückkehren, sondern mit Erinnerungen, Begegnungen und Erlebnissen, die Ihnen noch lange in Erinnerung bleiben.""")

# ---- Ven a Nicaragua (Documento maestro §3/§5; texto de Inicio bloque 4) ----
# [PROPUESTA TWS] El documento indica que la traducción alemana del nombre de la
# sección "se definirá". Propuesta: "Nicaragua erleben" (eco del eslogan).
blk("ven.title", "Ven a Nicaragua", "Nombre de la sección (DE pendiente de aprobación)",
    "Ven a Nicaragua", "Nicaragua erleben")
blk("ven.intro", "Ven a Nicaragua", "Introducción",
    "Cada viajero tiene una manera diferente de descubrir el mundo. Por eso, quiero ofrecerte experiencias que te permitan conocer Nicaragua desde distintas perspectivas: aventura, naturaleza, cultura, historia y descanso.",
    "Jeder Mensch hat seine eigene Art, die Welt zu entdecken. Deshalb möchte ich Ihnen verschiedene Möglichkeiten bieten, Nicaragua kennenzulernen: Abenteuer, Natur, Kultur, Geschichte und Erholung.")

# ---- Contacto (05_Contacto_WE_Tours_ES_DE.docx) ----
blk("contact.title", "Contacto", "Título",
    "Hablemos de su próximo viaje a Nicaragua",
    "Sprechen wir über Ihre nächste Reise nach Nicaragua")
blk("contact.text", "Contacto", "Texto",
    """¿Está pensando en descubrir Nicaragua? ¿Tiene preguntas sobre nuestros circuitos o desea recibir más información?

Será un placer atenderle personalmente y ayudarle a conocer las posibilidades de viajar por este maravilloso país.

Estoy a su disposición para atender sus consultas.""",
    """Möchten Sie Nicaragua entdecken? Haben Sie Fragen zu unseren Rundreisen oder wünschen Sie weitere Informationen?

Ich freue mich darauf, Sie persönlich zu beraten und Ihnen die vielfältigen Möglichkeiten einer Reise durch dieses faszinierende Land näherzubringen.

Ich stehe Ihnen gerne für Ihre Fragen zur Verfügung.""")
blk("contact.signature_name", "Contacto", "Firma · Nombre", "Walter José Espinoza", "Walter José Espinoza")
blk("contact.signature_role", "Contacto", "Firma · Cargo",
    "Guía turístico profesional", "Professioneller Reiseleiter")
blk("contact.channels_title", "Contacto", "Título de canales",
    "Póngase en contacto", "Kontaktieren Sie mich")
blk("contact.question_title", "Contacto", "Pregunta",
    "¿Tiene alguna consulta?", "Haben Sie Fragen?")
blk("contact.question_text", "Contacto", "Texto de la pregunta",
    "Escríbanos y estaremos encantados de responderle.",
    "Schreiben Sie mir. Ich freue mich darauf, Ihnen weiterzuhelfen.")
blk("contact.closing", "Contacto", "Cierre",
    "Nicaragua le espera. ¡Descúbrala a su ritmo!",
    "Nicaragua erwartet Sie. Entdecken Sie das Land in Ihrem eigenen Tempo!")

# ---- Preguntas frecuentes (FAQ_..._ACTUALIZADA_DIC_2026.docx) ----
blk("faq.title", "Preguntas frecuentes", "Título",
    "Preguntas frecuentes", "Häufig gestellte Fragen")
blk("faq.subtitle", "Preguntas frecuentes", "Subtítulo",
    "Guía práctica para viajar a Nicaragua", "Praktischer Reiseführer für Nicaragua")
blk("faq.disclaimer", "Preguntas frecuentes", "Nota importante",
    "Esta guía ofrece orientación general y no sustituye las instrucciones de las autoridades nicaragüenses, la aerolínea ni las autoridades del país de origen. Los requisitos de visa, formularios, salud, aduana y equipaje pueden cambiar. Confirma siempre tu caso antes de viajar. La admisión al país corresponde exclusivamente a las autoridades competentes.",
    "Dieser Leitfaden bietet allgemeine Orientierung und ersetzt nicht die Auskünfte der nicaraguanischen Behörden, der Fluggesellschaft oder der Behörden des Herkunftslandes. Visa-, Formular-, Gesundheits-, Zoll- und Gepäckbestimmungen können sich ändern. Prüfen Sie Ihren Einzelfall stets vor der Reise. Über die Einreise entscheiden ausschließlich die zuständigen Behörden.")
blk("faq.updated", "Preguntas frecuentes", "Actualización normativa",
    "Esta edición revisa los requisitos migratorios, el formulario previo, las categorías de visa, las condiciones sanitarias, las restricciones de equipos, el equipaje personal y la declaración de valores. Las normas pueden cambiar después de esta fecha; antes de cada temporada y antes de publicar cambios, WE Tours & Travels debe volver a comprobar las fuentes oficiales.",
    "Diese Ausgabe überprüft Einreisebestimmungen, Vorabformular, Visakategorien, Gesundheitsvorschriften, Gerätebeschränkungen, persönliches Reisegepäck und die Anmeldung von Wertgegenständen. Die Regeln können sich nach diesem Datum ändern. WE Tours & Travels sollte die offiziellen Quellen vor jeder Saison und vor der Veröffentlichung von Änderungen erneut prüfen.")
blk("faq.updated_label", "Preguntas frecuentes", "Fecha de la versión",
    "Actualización normativa – diciembre de 2026", "Rechtsstand – Dezember 2026")
blk("faq.sources", "Preguntas frecuentes", "Fuentes oficiales (una por línea: Nombre:: URL)",
    """Visit Nicaragua – Immigration Requirements (consultado el 17.12.2026):: https://www.visitanicaragua.com/en/about-Nicaragua/immigration-requirements/
Ministerio del Interior / Dirección General de Migración y Extranjería – Disposición 002-2026, cambios de categorías migratorias de visa (2026):: https://canal6.com.ni/wp-content/uploads/MINT-DISPOSICION-MIGRATORIA-002-2026-CAMBIOS-CATEGORIAS-DE-VISAS-1_compressed-1.pdf
Ministerio de Asuntos Exteriores de España – Recomendaciones de viaje para Nicaragua (consultado el 17.12.2026):: https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Detalle-recomendaciones-de-viaje.aspx?trc=Nicaragua
Empresa Administradora de Aeropuertos Nacionales e Internacionales – Aduana y efectos personales:: https://www.eaai.com.ni/en/customs/
MINSA – Declaración aduanera e instrucciones para viajeros, documento oficial:: https://www.minsa.gob.ni/sites/default/files/2022-10/N-162.12173.pdf
U.S. Department of State – Nicaragua Travel Advisory (consultado el 17.12.2026):: https://travel.state.gov/en/international-travel/travel-advisories/nicaragua.html
Dirección General de Servicios Aduaneros – Circular CT/004/2023, binoculares y cámaras:: https://bahianica.com/wp-content/uploads/2023/02/CT-4-2023-Ingreso-de-Binoculares-y-camaras.pdf
Gobierno de Canadá – Nicaragua travel advice:: https://travel.gc.ca/destinations/nicaragua
Artículo original de Walter Espinoza, «Häufig gestellte Fragen (FAQ)», 27.04.2020:: https://nicaraguaerlebnisreisen.blogspot.com/2020/04/haufig-gestellte-fragen-faq.html?m=1""",
    "")

# ---------------------------------------------------------------------------
# GIRAS  (carpeta 03. Catálogo de giras)
# Cada día: (label_es, label_de, title_es, title_de, body_es, body_de, [lugares])
# ---------------------------------------------------------------------------
TOURS = []

TOURS.append(dict(
    code="A", slug="nicaragua-el-secreto", sort=1, days_count=17,
    title_es="Nicaragua, el secreto mejor guardado de Centroamérica",
    title_de="Nicaragua – Mittelamerikas bestgehütetes Geheimnis",
    duration_es="17 días / 16 noches", duration_de="17 Tage / 16 Nächte",
    tagline_es="Un viaje extraordinario para descubrir la naturaleza, la historia y la cultura de Nicaragua.",
    tagline_de="Eine außergewöhnliche Reise, auf der Sie Nicaraguas Natur, Geschichte und Kultur entdecken.",
    intro_es="Te invito a recorrer un país lleno de contrastes: ríos tropicales, reservas naturales, islas, volcanes, ciudades coloniales y playas del Pacífico. Una experiencia para conocer Nicaragua más allá de los destinos turísticos habituales.",
    intro_de="Ich lade Sie ein, ein Land voller Kontraste kennenzulernen: tropische Flüsse, Naturschutzgebiete, Inseln, Vulkane, Kolonialstädte und die Strände des Pazifiks. Eine Reise, die Ihnen Nicaragua jenseits der üblichen touristischen Routen näherbringt.",
    itinerary_title_es="Nuestro recorrido", itinerary_title_de="Unsere Reiseroute",
    closing_title_es="Una Nicaragua que permanece en tu memoria",
    closing_title_de="Nicaragua – eine Reise, die in Erinnerung bleibt",
    closing_es="Diecisiete días para descubrir paisajes sorprendentes, conocer la historia y las tradiciones de su gente y disfrutar de experiencias que van mucho más allá de un viaje convencional.",
    closing_de="17 Tage voller eindrucksvoller Landschaften, faszinierender Geschichte und lebendiger Traditionen. Eine Reise mit Erlebnissen, die weit über eine gewöhnliche Rundreise hinausgehen.",
    motto_es="Nicaragua te espera. Descúbrela conmigo.",
    motto_de="Nicaragua erwartet Sie. Entdecken Sie das Land mit mir.",
    cta_es="¿Te gustaría conocer este recorrido con más detalle? Solicita el programa detallado de la gira y estaré encantado de brindarte toda la información.",
    cta_de="Möchten Sie mehr über diese Reise erfahren? Fordern Sie das ausführliche Reiseprogramm an. Ich informiere Sie gerne über alle Einzelheiten.",
    cover_image="el-castillo", card_image="el-castillo",
    days=[
        ("Día 1", "Tag 1", "Bienvenidos a Managua", "Willkommen in Managua",
         "Llegada a Nicaragua, traslado al hotel y primer encuentro con la capital.",
         "Ankunft in Nicaragua, Transfer zum Hotel und erste Eindrücke von der Hauptstadt.", ["managua"]),
        ("Días 2 y 3", "Tage 2 und 3", "Río San Juan y El Castillo", "Río San Juan und El Castillo",
         "Navegaremos por el histórico río San Juan hasta llegar al pueblo de El Castillo. Exploraremos sus paisajes tropicales, observaremos la fauna de la región y conoceremos su antigua fortaleza colonial.",
         "Wir fahren auf dem geschichtsträchtigen Río San Juan bis zum Dorf El Castillo. Dort entdecken wir tropische Landschaften und die Tierwelt der Region und besuchen die historische Festung aus der Kolonialzeit.", ["san-carlos", "el-castillo"]),
        ("Días 4 y 5", "Tage 4 und 5", "Solentiname y Los Guatuzos", "Solentiname und Los Guatuzos",
         "Descubriremos el archipiélago de Solentiname, sus comunidades artesanales y su legado cultural. Continuaremos hacia la Reserva Natural Los Guatuzos, un extraordinario refugio de biodiversidad.",
         "Wir erkunden den Archipel Solentiname, seine Kunsthandwerkstraditionen und sein kulturelles Erbe. Anschließend besuchen wir das Naturschutzgebiet Los Guatuzos, einen außergewöhnlichen Rückzugsort für zahlreiche Tier- und Pflanzenarten.", ["solentiname", "los-guatuzos"]),
        ("Día 6", "Tag 6", "San Carlos – Managua", "San Carlos – Managua",
         "Regresaremos a Managua y nos acercaremos a la vida cotidiana nicaragüense con una visita al mercado Roberto Huembes.",
         "Rückfahrt nach Managua. Ein Besuch des Roberto-Huembes-Marktes gibt uns Einblicke in den Alltag Nicaraguas.", ["san-carlos", "managua"]),
        ("Día 7", "Tag 7", "León y León Viejo", "León und León Viejo",
         "Conoceremos las ruinas de León Viejo, Patrimonio Mundial de la UNESCO, y exploraremos el centro histórico de León, con su arquitectura colonial, museos y tradiciones.",
         "Wir besuchen die Ruinen von León Viejo, UNESCO-Welterbestätte, und entdecken die historische Altstadt von León mit ihrer kolonialen Architektur, ihren Museen und Traditionen.", ["leon-viejo", "leon"]),
        ("Día 8", "Tag 8", "Chichigalpa y la tradición del ron", "Chichigalpa und die Rumtradition",
         "Visitaremos Chichigalpa para conocer la historia y elaboración de uno de los productos más representativos de Nicaragua.",
         "In Chichigalpa lernen wir die Geschichte und Herstellung eines der bekanntesten Produkte Nicaraguas kennen.", ["chichigalpa"]),
        ("Día 9", "Tag 9", "Las Peñitas, Juan Venado y volcán Masaya", "Las Peñitas, Juan Venado und Vulkan Masaya",
         "Descubriremos el paisaje costero de Las Peñitas y los manglares de la Reserva Natural Juan Venado. Continuaremos hacia el impresionante entorno volcánico de Masaya y llegaremos a Granada.",
         "Wir entdecken die Küstenlandschaft von Las Peñitas und die Mangroven des Naturschutzgebiets Juan Venado. Anschließend führt uns die Reise in die beeindruckende Vulkanlandschaft von Masaya und weiter nach Granada.", ["las-penitas", "juan-venado", "masaya", "granada"]),
        ("Día 10", "Tag 10", "Granada y las isletas", "Granada und die Isletas",
         "Recorreremos Granada, una de las ciudades coloniales más bellas de Centroamérica. Por la tarde navegaremos por las isletas del lago Cocibolca, rodeadas de naturaleza.",
         "Wir erkunden Granada, eine der schönsten Kolonialstädte Mittelamerikas. Am Nachmittag unternehmen wir eine Bootsfahrt zu den Isletas im Cocibolca-See, einer Inselwelt inmitten üppiger Natur.", ["granada", "isletas"]),
        ("Día 11", "Tag 11", "Catarina y San Juan de Oriente", "Catarina und San Juan de Oriente",
         "Disfrutaremos de las vistas de la Laguna de Apoyo desde Catarina y conoceremos la tradición artesanal de San Juan de Oriente y sus talleres de cerámica.",
         "Vom Aussichtspunkt Catarina genießen wir den Blick auf die Laguna de Apoyo. Anschließend lernen wir in San Juan de Oriente die traditionelle Töpferkunst und die Werkstätten der Kunsthandwerker kennen.", ["catarina", "laguna-apoyo", "san-juan-oriente"]),
        ("Días 12 y 13", "Tage 12 und 13", "Isla de Ometepe", "Insel Ometepe",
         "Viajaremos hasta Ometepe, la fascinante isla de los dos volcanes. Descubriremos su patrimonio arqueológico, paisajes naturales, comunidades rurales y lugares emblemáticos como Ojo de Agua, Finca Magdalena y Punta Jesús María.",
         "Wir reisen nach Ometepe, der faszinierenden Insel der zwei Vulkane. Dort entdecken wir archäologische Zeugnisse, Naturlandschaften, ländliche Gemeinden und besondere Orte wie Ojo de Agua, Finca Magdalena und Punta Jesús María.", ["san-jorge", "moyogalpa", "punta-jesus-maria", "ojo-de-agua", "finca-magdalena"]),
        ("Día 14", "Tag 14", "Ometepe – San Juan del Sur", "Ometepe – San Juan del Sur",
         "Regresaremos al continente para continuar hacia San Juan del Sur, donde nos esperan el ambiente marinero y las playas del Pacífico.",
         "Mit der Fähre kehren wir auf das Festland zurück und fahren weiter nach San Juan del Sur. Dort erwarten uns das maritime Flair des Ortes und die Strände des Pazifiks.", ["san-jorge", "san-juan-del-sur"]),
        ("Días 15 y 16", "Tage 15 und 16", "San Juan del Sur y sus playas", "San Juan del Sur und seine Strände",
         "Disfrutaremos de dos jornadas para descubrir las playas de los alrededores, relajarnos junto al océano y disfrutar del ambiente de la costa nicaragüense.",
         "Zwei Tage stehen zur Verfügung, um die umliegenden Strände zu entdecken, am Meer zu entspannen und die besondere Atmosphäre der nicaraguanischen Pazifikküste zu genießen.", ["san-juan-del-sur"]),
        ("Día 17", "Tag 17", "Regreso a Managua", "Rückfahrt nach Managua",
         "Traslado al aeropuerto internacional para tomar el vuelo de regreso.",
         "Transfer zum internationalen Flughafen und Rückflug.", ["managua"]),
    ],
))

TOURS.append(dict(
    code="B", slug="vulkantrekkingtour", sort=2, days_count=14,
    title_es="Nicaragua Vulkantrekkingtour", title_de="Nicaragua Vulkantrekkingtour",
    duration_es="14 días / 13 noches", duration_de="14 Tage / 13 Nächte",
    tagline_es="Nicaragua: tierra de volcanes, naturaleza y aventura.",
    tagline_de="Nicaragua: das Land der Vulkane, der Natur und des Abenteuers.",
    intro_es="""¿Te imaginas caminar sobre las laderas de volcanes, contemplar cráteres impresionantes y descubrir paisajes que parecen de otro mundo?

Te invito a vivir una aventura extraordinaria por Nicaragua, un país donde la fuerza de los volcanes se mezcla con la belleza de sus lagos, bosques tropicales, ciudades coloniales y playas del Pacífico.""",
    intro_de="""Können Sie sich vorstellen, an den Hängen mächtiger Vulkane entlangzuwandern, beeindruckende Krater zu bestaunen und Landschaften zu entdecken, die wie aus einer anderen Welt wirken?

Ich lade Sie zu einem außergewöhnlichen Abenteuer durch Nicaragua ein. In diesem faszinierenden Land verbindet sich die Kraft der Vulkane mit der Schönheit seiner Seen, tropischen Wälder, Kolonialstädte und Pazifikstrände.""",
    itinerary_title_es="Una aventura entre volcanes y paisajes inolvidables",
    itinerary_title_de="Ein Abenteuer zwischen Vulkanen und unvergesslichen Landschaften",
    closing_title_es="Más que un viaje, un desafío personal",
    closing_title_de="Mehr als eine Reise – eine persönliche Herausforderung",
    closing_es="Esta gira está pensada para quienes sienten pasión por la naturaleza, el senderismo y la aventura. Cada ascensión es una oportunidad para descubrir nuevos paisajes, superar desafíos y vivir Nicaragua de una manera diferente.",
    closing_de="Diese Rundreise richtet sich an Menschen, die Natur, Wandern und Abenteuer lieben. Jede Besteigung bietet die Gelegenheit, neue Landschaften zu entdecken, Herausforderungen anzunehmen und Nicaragua auf eine ganz besondere Weise zu erleben.",
    motto_es="Atrévete a llegar más alto. Nicaragua te espera con sus volcanes.",
    motto_de="Wagen Sie den nächsten Schritt nach oben. Nicaragua erwartet Sie mit seinen Vulkanen.",
    cta_es="¿Te gustaría conocer este recorrido con más detalle? Solicita el programa detallado de la gira y estaré encantado de brindarte toda la información.",
    cta_de="Möchten Sie mehr über diese Reise erfahren? Fordern Sie das ausführliche Reiseprogramm an. Ich informiere Sie gerne über alle Einzelheiten.",
    cover_image="cerro-negro-trekking", card_image="cerro-negro-boarding",
    days=[
        ("", "", "Managua y volcán Masaya", "Managua und Vulkan Masaya",
         "Comenzaremos descubriendo Nicaragua y uno de sus grandes protagonistas: el volcán Masaya, donde podremos contemplar de cerca la impresionante fuerza de la naturaleza.",
         "Wir beginnen unsere Entdeckungsreise in Nicaragua mit einem seiner eindrucksvollsten Naturwunder: dem Vulkan Masaya. Hier erleben wir die gewaltige Kraft der Natur aus nächster Nähe.", ["managua", "masaya"]),
        ("", "", "Granada y volcán Mombacho", "Granada und Vulkan Mombacho",
         "Conoceremos la encantadora ciudad colonial de Granada y exploraremos el bosque nuboso del volcán Mombacho, entre vegetación exuberante y vistas espectaculares. También disfrutaremos de la belleza natural de la Laguna de Apoyo.",
         "Wir lernen die bezaubernde Kolonialstadt Granada kennen und erkunden den Nebelwald des Vulkans Mombacho – mit üppiger Vegetation und spektakulären Ausblicken. Außerdem genießen wir die natürliche Schönheit der Laguna de Apoyo.", ["granada", "mombacho", "laguna-apoyo"]),
        ("", "", "Isla de Ometepe: naturaleza en estado puro", "Insel Ometepe: Natur pur",
         "Viajaremos hasta Ometepe, la fascinante isla de los dos volcanes. Descubriremos sus paisajes, caminaremos hasta la cascada de San Ramón y disfrutaremos de las aguas naturales de Ojo de Agua. Aquí nos espera uno de los grandes desafíos del viaje: la ascensión al majestuoso volcán Concepción. Una experiencia para quienes disfrutan superar sus propios límites.",
         "Wir reisen nach Ometepe, der faszinierenden Insel der zwei Vulkane. Wir entdecken ihre abwechslungsreichen Landschaften, wandern zum Wasserfall San Ramón und genießen das natürliche Quellwasser von Ojo de Agua. Eine der großen Herausforderungen dieser Reise erwartet uns hier: die Besteigung des majestätischen Vulkans Concepción. Ein Erlebnis für alle, die gerne über sich hinauswachsen.", ["san-jorge", "san-ramon", "ojo-de-agua", "concepcion"]),
        ("", "", "León y la ruta de los volcanes", "León und die Vulkanroute",
         "La aventura continúa en León, ciudad colonial llena de historia y tradición. Desde aquí exploraremos algunos de los paisajes volcánicos más impresionantes del país. Caminaremos por el Cerro Negro, el volcán Rota, el Telica y el Cosigüina. Cada uno ofrece una experiencia diferente: terrenos volcánicos, naturaleza, panorámicas extraordinarias y atardeceres que difícilmente olvidarás. En el Cerro Negro también tendremos la posibilidad de vivir la emocionante experiencia del descenso sobre sus laderas de arena volcánica.",
         "Das Abenteuer führt uns weiter nach León, einer geschichtsträchtigen Kolonialstadt mit lebendigen Traditionen. Von hier aus erkunden wir einige der beeindruckendsten Vulkanlandschaften des Landes. Unsere Wanderungen führen uns zum Cerro Negro, Vulkan Rota, Telica und Cosigüina. Jeder dieser Vulkane bietet ein eigenes Erlebnis: vulkanische Landschaften, Natur, grandiose Panoramen und Sonnenuntergänge, die lange in Erinnerung bleiben. Am Cerro Negro haben wir außerdem die Möglichkeit, einen besonders aufregenden Hangabstieg über die schwarze Vulkanasche zu erleben.", ["leon", "cerro-negro", "rota", "telica", "cosiguina"]),
        ("", "", "Las Peñitas: el descanso junto al Pacífico", "Las Peñitas: Erholung am Pazifik",
         "Después de la aventura, nos espera la costa del Pacífico. Disfrutaremos de la tranquilidad de Las Peñitas, sus playas y el ambiente relajado de este pequeño pueblo costero. Será el momento de descansar, contemplar el océano y guardar en la memoria todo lo vivido antes de regresar a Managua.",
         "Nach den Abenteuern erwartet uns die Pazifikküste. Wir genießen die entspannte Atmosphäre des kleinen Küstenortes Las Peñitas und seiner Strände. Hier bleibt Zeit, um zur Ruhe zu kommen, auf das Meer zu blicken und die Erlebnisse der Reise Revue passieren zu lassen, bevor wir nach Managua zurückkehren.", ["las-penitas", "managua"]),
    ],
))

TOURS.append(dict(
    code="C", slug="circuitos-culturales-y-coloniales", sort=3, days_count=11,
    title_es="Circuitos culturales y coloniales", title_de="Kultur- und Kolonialrouten",
    duration_es="11 días / 10 noches", duration_de="11 Tage / 10 Nächte",
    tagline_es="Nicaragua: historia, cultura y naturaleza en un solo viaje.",
    tagline_de="Nicaragua: Geschichte, Kultur und Natur auf einer Reise.",
    intro_es="Descubra la riqueza cultural de Nicaragua a través de sus ciudades coloniales, paisajes volcánicos, pueblos tradicionales y extraordinarios escenarios naturales. Un recorrido que combina historia, aventura y momentos de tranquilidad para conocer la esencia del país.",
    intro_de="Entdecken Sie den kulturellen Reichtum Nicaraguas: koloniale Städte, Vulkanlandschaften, traditionelle Ortschaften und beeindruckende Naturräume. Diese Rundreise verbindet Geschichte, Abenteuer und erholsame Momente und vermittelt Ihnen einen authentischen Eindruck vom Wesen des Landes.",
    itinerary_title_es="", itinerary_title_de="",
    closing_title_es="", closing_title_de="", closing_es="", closing_de="",
    motto_es="Una experiencia para descubrir Nicaragua más allá de lo conocido.",
    motto_de="Eine Reise, auf der Sie Nicaragua jenseits des Gewöhnlichen entdecken.",
    cta_es="Solicite el programa detallado de la gira y estaré encantado de brindarle toda la información.",
    cta_de="Fordern Sie das ausführliche Reiseprogramm an. Ich stelle Ihnen gerne alle weiteren Informationen zur Verfügung.",
    cover_image="granada-atardecer", card_image="granada-atardecer",
    days=[
        ("", "", "Managua y León – Historia y patrimonio", "Managua und León – Geschichte und Kulturerbe",
         "Conozca la capital nicaragüense y descubra León, una de las ciudades coloniales más importantes del país. Sus iglesias, museos, murales y calles históricas permiten acercarse a la memoria y la identidad cultural de Nicaragua.",
         "Lernen Sie die nicaraguanische Hauptstadt kennen und entdecken Sie León, eine der bedeutendsten Kolonialstädte des Landes. Kirchen, Museen, Wandmalereien und historische Straßen geben Einblicke in die Geschichte und kulturelle Identität Nicaraguas.", ["managua", "leon"]),
        ("", "", "Las Peñitas y la Reserva Natural Juan Venado – Naturaleza del Pacífico", "Las Peñitas und das Naturschutzgebiet Juan Venado – Natur an der Pazifikküste",
         "Explore los manglares de Juan Venado en una excursión en lancha, descubriendo un entorno natural donde habitan numerosas especies de aves y otros animales.",
         "Erkunden Sie die Mangrovenwälder von Juan Venado bei einer Bootsfahrt und entdecken Sie einen faszinierenden Naturraum, in dem zahlreiche Vogelarten und andere Tiere leben.", ["las-penitas", "juan-venado"]),
        ("", "", "Cerro Negro y Masaya – La fuerza de los volcanes", "Cerro Negro und Masaya – Die Kraft der Vulkane",
         "Viva la experiencia de caminar sobre un paisaje volcánico en Cerro Negro y contemple la impresionante actividad del volcán Masaya.",
         "Erleben Sie eine Wanderung durch die eindrucksvolle Vulkanlandschaft des Cerro Negro und bestaunen Sie die beeindruckende Aktivität des Vulkans Masaya.", ["cerro-negro", "masaya"]),
        ("", "", "Granada y Mombacho – Tradición y naturaleza", "Granada und Mombacho – Tradition und Natur",
         "Recorra las calles de Granada, sus iglesias, museos y mercados tradicionales. Navegue entre las pequeñas isletas del lago Cocibolca y descubra el bosque tropical del volcán Mombacho. La experiencia se complementa con una visita a una producción artesanal de chocolate.",
         "Spazieren Sie durch die Straßen Granadas und entdecken Sie Kirchen, Museen und traditionelle Märkte. Unternehmen Sie eine Bootsfahrt zwischen den kleinen Inseln des Nicaraguasees und erkunden Sie den tropischen Bergwald des Vulkans Mombacho. Abgerundet wird das Erlebnis durch den Besuch einer handwerklichen Schokoladenmanufaktur.", ["granada", "isletas", "mombacho"]),
        ("", "", "Ometepe – Una isla entre dos volcanes", "Ometepe – Eine Insel zwischen zwei Vulkanen",
         "Descubra uno de los paisajes más emblemáticos de Nicaragua. Visite sus espacios naturales, conozca su herencia precolombina y disfrute de una caminata hacia la cascada San Ramón, rodeada de exuberante vegetación.",
         "Entdecken Sie eine der bekanntesten Landschaften Nicaraguas. Lernen Sie die Naturschätze und das präkolumbische Erbe der Insel kennen und unternehmen Sie eine Wanderung zum Wasserfall San Ramón, eingebettet in üppige Vegetation.", ["san-jorge", "moyogalpa", "san-ramon"]),
        ("", "", "San Juan del Sur – Descanso junto al Pacífico", "San Juan del Sur – Erholung am Pazifik",
         "Finalice el recorrido en esta agradable localidad costera, disfrutando de su ambiente, sus restaurantes y la tranquilidad del océano Pacífico.",
         "Lassen Sie die Reise in dem angenehmen Küstenort San Juan del Sur ausklingen. Genießen Sie die entspannte Atmosphäre, die Restaurants und die Ruhe des Pazifischen Ozeans.", ["san-juan-del-sur"]),
    ],
))

TOURS.append(dict(
    code="D", slug="grupo-guardabarranco", sort=4, days_count=7,
    title_es="Vivencias inolvidables – Grupo Guardabarranco",
    title_de="Unvergessliche Erlebnisse – Gruppe Guardabarranco",
    duration_es="7 días / 6 noches", duration_de="7 Tage / 6 Nächte",
    tagline_es="", tagline_de="",
    intro_es="Un recorrido de una semana para descubrir la isla de Ometepe, ciudades coloniales, volcanes, tradiciones artesanales y paisajes del Pacífico. Una combinación de naturaleza, historia y cultura nicaragüense.",
    intro_de="Diese einwöchige Rundreise verbindet die Vulkaninsel Ometepe mit kolonialen Städten, Vulkanlandschaften, traditionellem Kunsthandwerk und der Pazifikküste. Natur, Geschichte und Kultur Nicaraguas stehen im Mittelpunkt.",
    itinerary_title_es="Nuestro recorrido", itinerary_title_de="Unsere Reiseroute",
    closing_title_es="", closing_title_de="", closing_es="", closing_de="",
    motto_es="", motto_de="", cta_es="", cta_de="",
    cover_image="ometepe-concepcion", card_image="ometepe-concepcion",
    included_es="El programa original señala desayuno incluido en los días 2 al 6. Las visitas y actividades descritas forman parte del recorrido propuesto. Los alojamientos previstos son Hotel Charco Verde o Xali, Hotel El Almirante o Patio del Malinche, Hotel Austria y Best Western o Hotel Los Robles, según disponibilidad y confirmación.",
    included_de="Das Originalprogramm nennt Frühstück an den Tagen 2 bis 6. Die beschriebenen Besichtigungen und Aktivitäten gehören zur vorgesehenen Route. Als Unterkünfte sind Hotel Charco Verde oder Xali, Hotel El Almirante oder Patio del Malinche, Hotel Austria sowie Best Western oder Hotel Los Robles vorgesehen, vorbehaltlich Verfügbarkeit und Bestätigung.",
    excluded_es="El programa fuente no presenta una relación completa de servicios excluidos. El desayuno del primer y último día no aparece como incluido. Las demás comidas, bebidas, entradas y servicios no mencionados expresamente deberán confirmarse en la oferta individual.",
    excluded_de="Die Quelldatei enthält keine vollständige Liste der nicht eingeschlossenen Leistungen. Für den ersten und letzten Tag ist kein Frühstück als inklusive angegeben. Weitere Mahlzeiten, Getränke, Eintrittsgelder und nicht ausdrücklich genannte Leistungen müssen im individuellen Angebot bestätigt werden.",
    recommendations_es="Se recomienda llevar calzado cómodo para caminatas, ropa ligera, protección solar, repelente de insectos, traje de baño y una mochila pequeña. La caminata en el volcán Mombacho y las excursiones en entornos naturales requieren movilidad y disposición para caminar.",
    recommendations_de="Wir empfehlen bequemes Schuhwerk für Wanderungen, leichte Kleidung, Sonnenschutz, Insektenschutzmittel, Badebekleidung und einen kleinen Tagesrucksack. Die Wanderung am Vulkan Mombacho und Ausflüge in der Natur erfordern Beweglichkeit und Freude am Gehen.",
    days=[
        ("Día 1", "Tag 1", "Managua – Isla de Ometepe", "Managua – Insel Ometepe",
         "Salida hacia San Jorge, Rivas, y cruce en ferry a Ometepe. En el camino visitaremos el Museo El Ceibo y la Reserva Natural Charco Verde, conocida por su laguna, vegetación y avifauna. Alojamiento en Hotel Charco Verde o Xali.",
         "Fahrt nach San Jorge in Rivas und Fährüberfahrt nach Ometepe. Unterwegs besuchen wir das Museum El Ceibo und das Naturreservat Charco Verde, bekannt für seine Lagune, üppige Vegetation und Vogelwelt. Übernachtung im Hotel Charco Verde oder Xali.", ["managua", "san-jorge", "el-ceibo", "charco-verde"]),
        ("Día 2", "Tag 2", "Isla de Ometepe", "Insel Ometepe",
         "Visitaremos Finca El Porvenir para conocer sus petroglifos y su actividad agroturística. Después disfrutaremos de un baño en el manantial natural Ojo de Agua. Regreso al hotel.",
         "Wir besuchen die Finca El Porvenir mit ihren Petroglyphen und ihrem agrartouristischen Angebot. Anschließend können wir im natürlichen Quellbecken Ojo de Agua baden. Rückkehr zum Hotel.", ["el-porvenir", "ojo-de-agua"]),
        ("Día 3", "Tag 3", "Ometepe – Granada", "Ometepe – Granada",
         "Regreso en ferry a San Jorge y continuación hacia Granada. En el camino conoceremos Rivas, Catarina y San Juan de Oriente, sus tradiciones y la vista hacia la Laguna de Apoyo. Alojamiento en Hotel El Almirante o Patio del Malinche.",
         "Rückfahrt mit der Fähre nach San Jorge und Weiterfahrt nach Granada. Unterwegs besuchen wir Rivas, Catarina und San Juan de Oriente, lernen lokale Traditionen kennen und genießen den Blick auf die Laguna de Apoyo. Übernachtung im Hotel El Almirante oder Patio del Malinche.", ["san-jorge", "rivas", "san-juan-oriente", "catarina", "granada"]),
        ("Día 4", "Tag 4", "Granada y volcán Mombacho", "Granada und Vulkan Mombacho",
         "Por la mañana exploraremos el bosque nuboso del volcán Mombacho mediante una caminata desde la estación de montaña. Por la tarde recorreremos a pie el centro histórico de Granada, sus plazas, catedral y edificios emblemáticos. Al final del día disfrutaremos de un paseo en coche de caballos y una excursión en lancha por las Isletas.",
         "Am Vormittag erkunden wir den Nebelwald des Vulkans Mombacho bei einer Wanderung ab der Bergstation. Am Nachmittag entdecken wir zu Fuß die historische Altstadt von Granada mit ihren Plätzen, der Kathedrale und bedeutenden Gebäuden. Zum Tagesausklang unternehmen wir eine Kutschfahrt und eine Bootstour zu den Isletas.", ["mombacho", "granada", "isletas"]),
        ("Día 5", "Tag 5", "Granada – León", "Granada – León",
         "Visitaremos el Parque Nacional Volcán Masaya y el cráter activo Santiago. En el museo conoceremos más sobre la actividad volcánica de Centroamérica. Después continuaremos hacia León, visitando las ruinas de León Viejo antes de realizar un recorrido por la ciudad. Alojamiento en Hotel Austria.",
         "Wir besuchen den Nationalpark Vulkan Masaya und den aktiven Krater Santiago. Im Museum erfahren wir mehr über die vulkanische Aktivität Mittelamerikas. Anschließend fahren wir nach León und besichtigen unterwegs die Ruinen von León Viejo. Danach lernen wir die Stadt kennen. Übernachtung im Hotel Austria.", ["masaya", "leon-viejo", "leon"]),
        ("Día 6", "Tag 6", "León, Chichigalpa y Las Peñitas", "León, Chichigalpa und Las Peñitas",
         "Atravesaremos campos de caña de azúcar hasta Chichigalpa, donde visitaremos la destilería Flor de Caña y conoceremos su proceso de producción. Por la tarde realizaremos una excursión en lancha por la Reserva Natural Juan Venado, hábitat de manglares y diversas especies de fauna. Si las condiciones del tiempo lo permiten, disfrutaremos del atardecer en la playa de Las Peñitas. Alojamiento en Hotel Austria.",
         "Wir fahren durch Zuckerrohrfelder nach Chichigalpa und besuchen die Destillerie Flor de Caña, wo wir mehr über den Herstellungsprozess erfahren. Am Nachmittag unternehmen wir eine Bootstour durch das Naturreservat Juan Venado mit seinen Mangroven und seiner vielfältigen Tierwelt. Wenn das Wetter es zulässt, genießen wir den Sonnenuntergang am Strand von Las Peñitas. Übernachtung im Hotel Austria.", ["chichigalpa", "juan-venado", "las-penitas"]),
        ("Día 7", "Tag 7", "León – Managua", "León – Managua",
         "Regreso hacia Managua y recorrido por la capital, incluyendo el antiguo centro y la ciudad moderna. En el camino visitaremos Nagarote, conocido por el tradicional quesillo nicaragüense. Alojamiento previsto en Best Western o Hotel Los Robles.",
         "Rückfahrt nach Managua und Stadtrundfahrt durch die Hauptstadt mit dem ehemaligen Zentrum und dem modernen Stadtgebiet. Unterwegs besuchen wir Nagarote, bekannt für den traditionellen nicaraguanischen Quesillo. Vorgesehene Übernachtung im Best Western oder Hotel Los Robles.", ["nagarote", "managua"]),
    ],
))

TOURS.append(dict(
    code="E", slug="grupo-jaguar", sort=5, days_count=12,
    title_es="Vivencias inolvidables – Grupo Jaguar",
    title_de="Unvergessliche Erlebnisse – Gruppe Jaguar",
    duration_es="12 días", duration_de="12 Tage",
    # El documento solo da el subtítulo en alemán ("Nicaragua: Natur und Kultur").
    tagline_es="", tagline_de="Nicaragua: Natur und Kultur",
    intro_es="Una travesía por el Río San Juan, comunidades e islas, volcanes, ciudades coloniales y paisajes de montaña. Este recorrido permite descubrir la diversidad natural y cultural de Nicaragua, desde el Caribe hasta el norte del país.",
    intro_de="Diese Reise führt entlang des Río San Juan, zu Inselgemeinden, Vulkanen, Kolonialstädten und in die Berglandschaften Nicaraguas. Sie verbindet Naturerlebnisse mit Begegnungen und kulturellen Eindrücken – vom karibischen Tiefland bis in den Norden des Landes.",
    itinerary_title_es="Nuestro recorrido", itinerary_title_de="Unsere Reiseroute",
    closing_title_es="", closing_title_de="", closing_es="", closing_de="",
    motto_es="", motto_de="", cta_es="", cta_de="",
    cover_image="solentiname-islas", card_image="solentiname-muelle",
    included_es="El programa fuente señala vuelos Managua–Greytown y San Carlos–Ometepe, trayectos en bote y ferry, visitas y actividades descritas, así como alojamientos en Río Indio Lodge, Hotel Victoria, Hotel Cabañas Paraíso, Finca El Porvenir, Hotel Patio del Malinche, Hotel Austria y Hotel Selva Negra. También indica desayunos y otras comidas en determinados días; la distribución exacta debe confirmarse antes de publicar.",
    included_de="Das Quellprogramm nennt die Flüge Managua–Greytown und San Carlos–Ometepe, Boots- und Fährfahrten, die beschriebenen Besichtigungen und Aktivitäten sowie Übernachtungen in der Río Indio Lodge, im Hotel Victoria, Hotel Cabañas Paraíso, auf der Finca El Porvenir, im Hotel Patio del Malinche, Hotel Austria und Hotel Selva Negra. Für bestimmte Tage sind Frühstück und weitere Mahlzeiten angegeben; die genaue Zuordnung muss vor Veröffentlichung bestätigt werden.",
    excluded_es="El documento fuente no contiene una lista completa de servicios excluidos. Las comidas, bebidas, entradas, gastos personales y servicios que no estén expresamente identificados como incluidos deberán confirmarse en la oferta individual. No se han incorporado precios ni cálculos.",
    excluded_de="Die Quelldatei enthält keine vollständige Liste der nicht eingeschlossenen Leistungen. Mahlzeiten, Getränke, Eintrittsgelder, persönliche Ausgaben und Leistungen, die nicht ausdrücklich als inklusive gekennzeichnet sind, müssen im individuellen Angebot bestätigt werden. Preise und Kalkulationen wurden nicht übernommen.",
    recommendations_es="Por la combinación de vuelos, navegación, caminatas y visitas en entornos naturales, recomendamos llevar equipaje práctico, calzado cómodo, ropa ligera, protección solar, repelente de insectos y una mochila pequeña. Para el ascenso al volcán Maderas conviene valorar la condición física personal y confirmar previamente las características de la caminata.",
    recommendations_de="Aufgrund der Kombination aus Flügen, Bootsfahrten, Wanderungen und Naturbesichtigungen empfehlen wir praktisches Gepäck, bequemes Schuhwerk, leichte Kleidung, Sonnenschutz, Insektenschutzmittel und einen kleinen Tagesrucksack. Für den Aufstieg am Vulkan Maderas sollten Sie Ihre persönliche Kondition berücksichtigen und die Anforderungen der Wanderung vorab bestätigen.",
    days=[
        ("Día 1", "Tag 1", "Managua – Greytown", "Managua – Greytown",
         "Encuentro en el hotel y traslado al aeropuerto para tomar el vuelo hacia San Juan de Nicaragua, también conocido como Greytown. A la llegada realizaremos un paseo en bote por los canales del Río San Juan. Alojamiento en Río Indio Lodge.",
         "Treffen im Hotel und Transfer zum Flughafen für den Flug nach San Juan de Nicaragua, auch Greytown genannt. Nach der Ankunft unternehmen wir eine Bootsfahrt durch die Kanäle des Río San Juan. Übernachtung in der Río Indio Lodge.", ["managua", "greytown"]),
        ("Día 2", "Tag 2", "Greytown", "Greytown",
         "Conoceremos los alrededores de Greytown, incluyendo el cementerio americano y la localidad de San Juan de Nicaragua. Por la noche realizaremos un recorrido en busca de caimanes. Alojamiento en Río Indio Lodge.",
         "Wir erkunden die Umgebung von Greytown und besuchen den amerikanischen Friedhof sowie den Ort San Juan de Nicaragua. Am Abend unternehmen wir eine Tour zur Beobachtung von Kaimanen. Übernachtung in der Río Indio Lodge.", ["greytown"]),
        ("Día 3", "Tag 3", "Greytown – El Castillo", "Greytown – El Castillo",
         "Salida temprano en lancha pública por el Río San Juan rumbo a El Castillo. Al llegar, nos instalaremos en el Hotel Victoria y caminaremos por las calles del pueblo. Visitaremos la histórica fortaleza de El Castillo.",
         "Frühe Abfahrt mit dem öffentlichen Boot auf dem Río San Juan nach El Castillo. Nach der Ankunft beziehen wir das Hotel Victoria, spazieren durch den Ort und besuchen die historische Festung El Castillo.", ["greytown", "el-castillo"]),
        ("Día 4", "Tag 4", "El Castillo – San Carlos – Solentiname", "El Castillo – San Carlos – Solentiname",
         "Viajaremos en lancha hacia San Carlos y continuaremos en bote hasta el archipiélago de Solentiname. Allí conoceremos a una familia vinculada al arte primitivista local. Alojamiento en Hotel Cabañas Paraíso.",
         "Mit dem Boot fahren wir nach San Carlos und anschließend weiter zum Archipel Solentiname. Dort lernen wir eine Familie kennen, die mit der lokalen naiven Kunst verbunden ist. Übernachtung im Hotel Cabañas Paraíso.", ["el-castillo", "san-carlos", "solentiname"]),
        ("Día 5", "Tag 5", "Solentiname – San Carlos – Ometepe", "Solentiname – San Carlos – Ometepe",
         "Realizaremos un paseo en bote por el Río Papaturro y regresaremos a San Carlos. Desde allí volaremos hacia Ometepe. Visitaremos la Reserva Charco Verde y el Museo El Ceibo. Alojamiento en Finca El Porvenir.",
         "Wir unternehmen eine Bootsfahrt auf dem Río Papaturro und kehren nach San Carlos zurück. Von dort fliegen wir nach Ometepe. Wir besuchen das Naturreservat Charco Verde und das Museum El Ceibo. Übernachtung auf der Finca El Porvenir.", ["papaturro", "san-carlos", "charco-verde", "el-ceibo", "el-porvenir"]),
        ("Día 6", "Tag 6", "Volcán Maderas – Ojo de Agua", "Vulkan Maderas – Ojo de Agua",
         "La jornada contempla el ascenso al volcán Maderas. Por la tarde visitaremos Ojo de Agua. Alojamiento en Finca El Porvenir.",
         "Auf dem Programm steht der Aufstieg am Vulkan Maderas. Am Nachmittag besuchen wir Ojo de Agua. Übernachtung auf der Finca El Porvenir.", ["maderas", "ojo-de-agua"]),
        ("Día 7", "Tag 7", "Ometepe – San Jorge – Granada", "Ometepe – San Jorge – Granada",
         "Tomaremos el ferry desde Moyogalpa hacia San Jorge y continuaremos por carretera hasta Granada. Por la noche está previsto un recorrido al volcán Masaya. Alojamiento en Hotel Patio del Malinche.",
         "Mit der Fähre fahren wir von Moyogalpa nach San Jorge und anschließend auf dem Landweg weiter nach Granada. Für den Abend ist ein Ausflug zum Vulkan Masaya vorgesehen. Übernachtung im Hotel Patio del Malinche.", ["moyogalpa", "san-jorge", "granada", "masaya"]),
        ("Día 8", "Tag 8", "Granada e Isletas", "Granada und Isletas",
         "Realizaremos un recorrido por la ciudad de Granada en coche de caballos y disfrutaremos de una tarde en Cifar Island. Alojamiento en Hotel Patio del Malinche.",
         "Wir unternehmen eine Stadtrundfahrt durch Granada mit der Kutsche und verbringen den Nachmittag auf Cifar Island. Übernachtung im Hotel Patio del Malinche.", ["granada", "isletas"]),
        ("Día 9", "Tag 9", "Managua – León", "Managua – León",
         "Durante el traslado hacia León realizaremos un recorrido panorámico por Managua desde el autobús. Al llegar a León visitaremos el Museo de Tradiciones y Leyendas. Alojamiento en Hotel Austria.",
         "Während der Fahrt nach León sehen wir Managua bei einer Orientierungsfahrt vom Bus aus. In León besuchen wir das Museum für Traditionen und Legenden. Übernachtung im Hotel Austria.", ["managua", "leon"]),
        ("Día 10", "Tag 10", "León – Las Peñitas", "León – Las Peñitas",
         "Conoceremos el centro de León y dispondremos de tiempo libre por la tarde en la playa de Las Peñitas. Alojamiento en Hotel Austria.",
         "Wir lernen die Altstadt von León kennen und haben am Nachmittag Freizeit am Strand von Las Peñitas. Übernachtung im Hotel Austria.", ["leon", "las-penitas"]),
        ("Día 11", "Tag 11", "Hervideros de San Jacinto – Matagalpa – Selva Negra", "Hervideros de San Jacinto – Matagalpa – Selva Negra",
         "Visitaremos los Hervideros de San Jacinto y continuaremos hacia Matagalpa para conocer el centro de la ciudad. Por la noche está previsto un recorrido en Selva Negra. Alojamiento en Hotel Selva Negra.",
         "Wir besuchen die heißen Schlammquellen von San Jacinto und fahren weiter nach Matagalpa, wo wir das Stadtzentrum kennenlernen. Für den Abend ist eine Tour in Selva Negra vorgesehen. Übernachtung im Hotel Selva Negra.", ["san-jacinto", "matagalpa", "selva-negra"]),
        ("Día 12", "Tag 12", "Selva Negra – Managua", "Selva Negra – Managua",
         "Por la mañana realizaremos una visita relacionada con el café y posteriormente regresaremos a Managua. Fin del recorrido.",
         "Am Vormittag unternehmen wir eine Kaffeetour. Anschließend fahren wir zurück nach Managua. Ende der Rundreise.", ["selva-negra", "managua"]),
    ],
))

# ---------------------------------------------------------------------------
# TESTIMONIOS  (Testimonios_WE_Tours_Travels_ES_DE-1.docx)
# (autor, fecha, estrellas|None, tema_es, tema_de, original_de, traduccion_es, extracto, destacado)
# ---------------------------------------------------------------------------
TESTIMONIALS = [
    ("Peter Thurner", "26.08.2023", 5,
     "Organización, conocimiento y trato personal", "Organisation, Fachwissen und persönliche Betreuung",
     "Eine großartige Rundreise! Die Reiseleitung durch Walter Espinoza war sensationell: perfekte Organisation, tolle Abstimmung der Aktivitäten, umfangreiches Fachwissen und zusätzlich sehr freundlich und sympathisch!",
     "¡Un viaje maravilloso! La dirección del viaje por parte de Walter Espinoza fue sensacional: organización perfecta, excelente coordinación de las actividades, amplios conocimientos y, además, un trato muy amable y simpático.",
     False, True),
    ("Christoph M.", "03.09.2023", 5,
     "Atención individual y conocimiento del destino", "Persönliche Betreuung und umfassendes Wissen",
     "Unsere vierköpfige Familie war im August 2023 mit Puraventura in Panama und Costa Rica. Die Gruppe mit 11 Teilnehmern wurde von unserem Reiseleiter Walter und unserem Busfahrer Carlos unglaublich gut betreut! [...] Walter stand jedem individuell, aber auch der Gruppe insgesamt immer mit Rat und Tat zur Seite, so dass sich immer alle wohlfühlten. Gleichzeitig war er unser wandelndes Lexikon: Er hat uns über Land, Leute, Flora, Fauna, Politik und Wirtschaft jede Menge Informationen geliefert.",
     "En agosto de 2023, nuestra familia de cuatro personas viajó con Puraventura por Panamá y Costa Rica. Nuestro guía Walter y nuestro conductor Carlos atendieron extraordinariamente bien al grupo de 11 participantes. [...] Walter estuvo siempre disponible para cada persona y para el grupo en general, ofreciendo ayuda y consejos, de modo que todos nos sentimos cómodos. Además, fue una auténtica enciclopedia ambulante: nos brindó muchísima información sobre el país, su gente, flora, fauna, política y economía.",
     True, True),
    ("Marlies B.", "22.11.2023", 5,
     "Calidez, disponibilidad y capacidad de adaptación", "Herzlichkeit, Hilfsbereitschaft und Flexibilität",
     "Insgesamt war es für uns eine großartige Erfahrung. Walter, unser Reiseleiter, ist nicht einfach jemand, der seinen Job macht, sondern ein Geschenk für jede Reisegruppe. Er ist immer freundlich ansprechbar und kann genauso gut auf außergewöhnliche Situationen reagieren.",
     "En conjunto, fue una experiencia magnífica. Walter, nuestro guía, no es simplemente alguien que hace su trabajo, sino un regalo para cualquier grupo de viajeros. Siempre está disponible y es amable, y sabe reaccionar muy bien ante situaciones extraordinarias.",
     False, True),
    ("Johannes M.", "05.03.2024", 5,
     "Calidad del equipo y experiencia del viaje", "Teamarbeit und Reiseerlebnis",
     "Besonderes Highlight war der Besuch der Indigenen, die Ananasplantage – eigentlich war jeder Tag ein Highlight. Die Reiseroute war gut gewählt. Unsere beiden Guides Walter und Vinicio haben mit ihrem Wissen und ihrem einzigartigen Schmäh sehr zum Gelingen dieser Reise beigetragen.",
     "Una experiencia especialmente destacada fue la visita a una comunidad indígena y a una plantación de piña; en realidad, cada día tuvo algo especial. La ruta estuvo muy bien elegida. Nuestros dos guías, Walter y Vinicio, contribuyeron enormemente al éxito del viaje gracias a sus conocimientos y a su sentido del humor tan particular.",
     False, False),
    ("Malgorzata Beata K. von Mannheim", "08.05.2024", 5,
     "Dedicación y compromiso con el grupo", "Engagement und persönliche Hingabe",
     "Fantastische Reise mit ganz tollem Reiseleiter Walter. Er hat uns sehr interessante Sachen über Costa Rica erzählt und sehr viel gezeigt. Mit Herz und Seele war Walter die ganze Zeit für unsere Reisegruppe da. Ich werde Euch weiterempfehlen. Dankeschön.",
     "Un viaje fantástico con un excelente guía, Walter. Nos contó cosas muy interesantes sobre Costa Rica y nos mostró muchísimo. Walter estuvo en todo momento al lado de nuestro grupo, con todo el corazón y toda su dedicación. Los recomendaré. ¡Muchas gracias!",
     False, False),
    ("Birgit von Nordheim", "28.11.2023", 5,
     "Variedad de actividades y buena organización", "Abwechslungsreiche Erlebnisse und gute Organisation",
     "Es war eine sehr gut organisierte, abwechslungsreiche und interessante Reise. Besonders gut gefallen haben uns die Tour auf der Kakaoplantage, die Finca von Don Rodolfo und Tortuguero. [...] Walter als Reiseleiter und Edgar als Fahrer waren einfach nur super – vielen Dank.",
     "Fue un viaje muy bien organizado, variado e interesante. Nos gustaron especialmente la visita a la plantación de cacao, la finca de Don Rodolfo y Tortuguero. [...] Walter como guía y Edgar como conductor estuvieron sencillamente estupendos. ¡Muchísimas gracias!",
     True, False),
    ("Roy Lothar Bressau", "13.12.2024", 5,
     "Satisfacción y recomendación", "Zufriedenheit und Weiterempfehlung",
     "Ich kann die Reise nur empfehlen. Puraventura hat uns sehr gut beraten und betreut. Unser Guide, Walter Espinosa, war ein super Typ. Es hat uns allen wirklich sehr gut gefallen!!! Wir hatten viele Abenteuer und tolle Erlebnisse.",
     "No puedo más que recomendar este viaje. Puraventura nos asesoró y atendió muy bien. Nuestro guía, Walter Espinosa, es una persona extraordinaria. ¡A todos nos gustó muchísimo! Vivimos muchas aventuras y experiencias maravillosas.",
     False, False),
    ("Haike Merten", "07.04.2025", 5,
     "Organización, diversidad y trabajo en equipo", "Organisation, Vielfalt und Teamarbeit",
     "Die gesamte Reise war ganz besonders eingerahmt mit einer tollen umsichtigen Gruppe. Besonders herausheben möchte ich die Vielfalt der Tagesziele sowie Organisation sowie Umsetzung. Abschließend ein riesen Lob an den Reiseleiter Walter und dem Fahrer Jaime. Sie waren in jeder Situation ein gutes Team.",
     "Todo el viaje estuvo acompañado por un grupo estupendo y considerado. Quiero destacar especialmente la variedad de los destinos diarios, así como la organización y la ejecución del programa. Finalmente, una enorme felicitación para el guía Walter y el conductor Jaime. Formaron un gran equipo en cada situación.",
     False, False),
    # Sin estrellas: la fuente indica que la captura no muestra puntuación.
    ("Ramona L.", "28.03.2023", None,
     "Cercanía humana y recuerdos compartidos", "Menschliche Nähe und gemeinsame Erinnerungen",
     "Es war eine super erlebnisreiche tolle Rundreise! ... Ein großes Dankeschön an Walter ... sowie unserer Reisegruppe, die es ermöglicht haben, dass wir den 60. Geburtstag in einem kleinen Restaurant bei den Ara’s feiern konnten. Es war eine tolle Überraschung und wir haben viel gelacht.",
     "¡Fue un circuito maravilloso, lleno de experiencias! Muchas gracias a Walter y a nuestro grupo de viaje, que hicieron posible que celebráramos el cumpleaños número 60 en un pequeño restaurante junto a los guacamayos. Fue una sorpresa preciosa y nos reímos muchísimo.",
     True, False),
]

# ---------------------------------------------------------------------------
# PREGUNTAS FRECUENTES  (FAQ_..._ACTUALIZADA_DIC_2026.docx)
# (categoria_es, categoria_de, pregunta_es, pregunta_de, respuesta_es, respuesta_de)
# ---------------------------------------------------------------------------
CA = ("Documentación y entrada", "Dokumente und Einreise")
CB = ("Aduana, equipaje y equipos", "Zoll, Gepäck und Ausrüstung")
CC = ("Actividades y situación migratoria", "Tätigkeiten und Aufenthaltsstatus")
CD = ("Salud, dinero y viaje", "Gesundheit, Geld und Reise")
CE = ("Naturaleza y actividades", "Natur und Aktivitäten")
FAQ = [
 (CA, "¿Necesito pasaporte para entrar en Nicaragua?", "Benötige ich für die Einreise nach Nicaragua einen Reisepass?",
  "Sí. Como regla general, los visitantes extranjeros deben presentar un pasaporte con una vigencia mínima de seis meses. Comprueba también que tengas páginas disponibles y que tus datos coincidan con los documentos de viaje.",
  "Ja. Ausländische Besucher müssen grundsätzlich einen Reisepass vorlegen, der noch mindestens sechs Monate gültig ist. Prüfen Sie außerdem, ob ausreichend freie Seiten vorhanden sind und Ihre Angaben mit den Reisedokumenten übereinstimmen."),
 (CA, "¿Necesito visa para viajar a Nicaragua?", "Benötige ich für die Reise nach Nicaragua ein Visum?",
  "Depende de tu nacionalidad, tipo de pasaporte y categoría migratoria vigente. La Disposición Migratoria 002-2026 incluye a Alemania, Austria y Suiza entre los países con libre visado para pasaportes ordinarios. La lista puede cambiar y pueden existir condiciones especiales para otros tipos de pasaporte. Comprueba siempre la disposición vigente antes de comprar el viaje.",
  "Das hängt von Ihrer Staatsangehörigkeit, der Art des Reisepasses und der geltenden Visakategorie ab. Die Migrationsverfügung 002-2026 führt Deutschland, Österreich und die Schweiz für gewöhnliche Reisepässe unter den visumfreien Ländern auf. Die Liste kann sich ändern; für andere Passarten können besondere Bedingungen gelten. Prüfen Sie vor der Reise stets die aktuelle Verfügung."),
 (CA, "¿Debo completar un formulario migratorio antes de viajar?", "Muss ich vor der Reise ein Einreiseformular ausfüllen?",
  "Sí. Se exige la gestión previa del formulario migratorio electrónico. Si ingresas por vía terrestre o marítima, las recomendaciones oficiales indican enviarlo con al menos siete días de antelación. Si llegas por vía aérea, la aerolínea debe facilitar el enlace y el plazo aplicable; algunas compañías transmiten directamente los datos a Migración. Confirma el procedimiento con tu aerolínea y conserva la confirmación.",
  "Ja. Das elektronische Einreiseformular muss vor der Ankunft bearbeitet werden. Bei Einreise auf dem Land- oder Seeweg empfehlen die offiziellen Reisehinweise, es mindestens sieben Tage im Voraus einzureichen. Bei Flugreisen stellt die Fluggesellschaft den entsprechenden Link und die Frist bereit; manche Fluggesellschaften übermitteln die Passagierdaten direkt an die Migrationsbehörde. Bestätigen Sie das Verfahren mit Ihrer Fluggesellschaft und bewahren Sie die Bestätigung auf."),
 (CA, "¿Necesito boleto de regreso o de continuación del viaje?", "Benötige ich ein Rück- oder Weiterreiseticket?",
  "Las autoridades o la aerolínea pueden solicitar un boleto de regreso o de continuación del viaje y pruebas de que dispones de recursos suficientes para tu estancia. No viajes suponiendo que un boleto de ida será suficiente; confirma las condiciones con tu aerolínea y con las autoridades migratorias.",
  "Die Behörden oder die Fluggesellschaft können ein Rück- oder Weiterreiseticket sowie einen Nachweis ausreichender finanzieller Mittel für den Aufenthalt verlangen. Gehen Sie nicht davon aus, dass ein einfaches Hinflugticket genügt. Klären Sie die Bedingungen vorab mit Ihrer Fluggesellschaft und den Migrationsbehörden."),
 (CA, "¿Qué debo tener en cuenta si viajo con menores de edad?", "Was muss ich beachten, wenn ich mit Minderjährigen reise?",
  "Cada menor debe contar con su propio documento de viaje válido. Cuando un menor viaja solo, con uno de sus progenitores o con un tercero, pueden exigirse autorizaciones y documentos adicionales, según el caso y las normas de salida del país de origen y de Nicaragua. Consulta con anticipación a las autoridades competentes y a la aerolínea.",
  "Jedes Kind benötigt ein eigenes gültiges Reisedokument. Reist ein Minderjähriger allein, nur mit einem Elternteil oder mit einer dritten Person, können je nach Fall zusätzliche Einverständniserklärungen und Unterlagen verlangt werden. Dies richtet sich nach den Ausreisebestimmungen des Herkunftslandes und den nicaraguanischen Vorschriften. Erkundigen Sie sich rechtzeitig bei den zuständigen Behörden und der Fluggesellschaft."),
 (CA, "¿Puedo entrar a Nicaragua por tierra desde Costa Rica?", "Kann ich auf dem Landweg aus Costa Rica nach Nicaragua einreisen?",
  "Sí, utilizando un puesto fronterizo oficial y habilitado. Antes de salir, verifica horarios, tasas, requisitos de salida de Costa Rica y requisitos de entrada a Nicaragua. Los procedimientos y cobros pueden cambiar; lleva pasaporte, copias de respaldo y los comprobantes que correspondan.",
  "Ja, über einen offiziellen und geöffneten Grenzübergang. Informieren Sie sich vor der Abreise über Öffnungszeiten, Gebühren, Ausreisebestimmungen Costa Ricas und Einreisebestimmungen Nicaraguas. Verfahren und Gebühren können sich ändern. Führen Sie Ihren Reisepass, Sicherungskopien und gegebenenfalls erforderliche Belege mit."),
 (CB, "¿Puedo ingresar con un dron?", "Darf ich eine Drohne nach Nicaragua mitbringen?",
  "No lo incluyas en tu equipaje sin una autorización oficial previa. Las recomendaciones de viaje consultadas señalan la prohibición de ingresar con medios no tripulados, incluidos drones aéreos, navales o terrestres. La retención del equipo puede ocasionar inconvenientes y demoras. Confirma cualquier excepción directamente con las autoridades antes de viajar.",
  "Packen Sie keine Drohne ohne vorherige behördliche Genehmigung ein. Die geprüften Reisehinweise nennen ein Einreiseverbot für unbemannte Geräte, einschließlich Luft-, Wasser- und Landdrohnen. Eine Beschlagnahme oder Zurückhaltung des Geräts kann zu Schwierigkeiten und Verzögerungen führen. Klären Sie mögliche Ausnahmen vor der Reise direkt mit den Behörden."),
 (CB, "¿Puedo llevar cámaras fotográficas o de video profesionales?", "Darf ich professionelle Foto- oder Videokameras mitbringen?",
  "Una cámara personal de uso común figura entre los efectos personales que pueden acompañar al viajero. En cambio, cámaras de alta gama, equipos fotográficos o cinematográficos profesionales, televisión y videocámaras están sujetos a restricciones. La circular aduanera CT/004/2023 contempla autorización previa de la Cinemateca Nacional para determinados equipos profesionales. No viajes con equipo profesional o de producción audiovisual sin confirmar por escrito la autorización y el procedimiento aplicables.",
  "Eine gewöhnliche persönliche Kamera zählt zu den persönlichen Reisegegenständen. Hochwertige Kameras sowie professionelle Foto- und Filmtechnik, Fernseh- und Videogeräte unterliegen dagegen Beschränkungen. Die Zollanweisung CT/004/2023 sieht für bestimmte professionelle Geräte eine vorherige Genehmigung der Cinemateca Nacional vor. Reisen Sie nicht mit professioneller Produktionsausrüstung, ohne die erforderliche Genehmigung und das Verfahren schriftlich zu klären."),
 (CB, "¿Puedo llevar binoculares?", "Darf ich ein Fernglas mitbringen?",
  "La circular aduanera CT/004/2023 indica que los binoculares de cualquier tipo deben ser revisados por Aduana en coordinación con la Policía Nacional para emitir, cuando corresponda, una constancia de no regulación. Los binoculares de visión nocturna tienen prohibido el ingreso y pueden ser retenidos. Para evitar problemas, no viajes con binoculares sin consultar previamente a la autoridad aduanera.",
  "Laut Zollanweisung CT/004/2023 müssen Ferngläser jeder Art vom Zoll in Abstimmung mit der Nationalpolizei geprüft werden; gegebenenfalls wird eine Bescheinigung über die Nicht-Regulierung ausgestellt. Nachtsichtferngläser dürfen nicht eingeführt werden und können zurückgehalten werden. Um Probleme zu vermeiden, reisen Sie nicht mit einem Fernglas, ohne dies vorher mit der Zollbehörde geklärt zu haben."),
 (CB, "¿Qué ocurre con otros equipos que puedan considerarse de uso militar o especializado?", "Was gilt für andere Geräte, die als militärisch oder spezialisiert eingestuft werden könnten?",
  "Equipos ópticos, de observación, comunicación, filmación o accesorios especializados pueden estar sujetos a revisión o autorización. No existe en las fuentes consultadas una lista pública completa que permita clasificar todos los artículos. Si llevas equipos poco habituales, consulta por escrito a Aduana antes del viaje y describe marca, modelo y uso previsto.",
  "Optische Geräte, Beobachtungs-, Kommunikations- und Filmtechnik sowie spezialisiertes Zubehör können einer Prüfung oder Genehmigung unterliegen. In den geprüften Quellen gibt es keine vollständige öffentliche Liste, anhand derer sich alle Artikel eindeutig einordnen lassen. Wenn Sie ungewöhnliche Geräte mitführen möchten, fragen Sie vor der Reise schriftlich beim Zoll nach und nennen Sie Marke, Modell und Verwendungszweck."),
 (CB, "¿Puedo traer libros y revistas?", "Darf ich Bücher und Zeitschriften mitbringen?",
  "La normativa aduanera contempla libros manuscritos y otros efectos personales dentro del equipaje, en cantidades razonables para uso personal. No hemos encontrado una prohibición general de libros o revistas para turistas. Las publicaciones en cantidades comerciales, destinadas a distribución o vinculadas a una actividad profesional pueden estar sujetas a controles o requisitos adicionales. Declara los artículos cuando corresponda y consulta a Aduana si llevas cantidades importantes o material especializado.",
  "Die Zollbestimmungen sehen handschriftliche Bücher und andere persönliche Gegenstände in angemessenen Mengen für den persönlichen Gebrauch vor. Ein allgemeines Verbot für Bücher oder Zeitschriften von Touristen konnten wir nicht feststellen. Größere Mengen, Veröffentlichungen zur Verteilung oder beruflich genutztes Material können zusätzlichen Kontrollen oder Anforderungen unterliegen. Melden Sie Artikel gegebenenfalls an und fragen Sie den Zoll, wenn Sie größere Mengen oder Fachmaterial mitführen."),
 (CB, "¿Cuánto dinero en efectivo puedo ingresar?", "Wie viel Bargeld darf ich einführen?",
  "Si llevas USD 10.000 o más, o su equivalente en efectivo, títulos valores o metales preciosos, debes declararlo conforme a las normas aplicables. La normativa también contempla movimientos acumulados dentro de un período de 30 días. Llevar dinero no es ilegal; lo obligatorio es declararlo cuando corresponda. Consulta a Aduana si tienes dudas.",
  "Wenn Sie 10.000 US-Dollar oder mehr beziehungsweise den Gegenwert in Bargeld, Wertpapieren oder Edelmetallen mitführen, müssen Sie dies nach den geltenden Vorschriften anmelden. Die Bestimmungen berücksichtigen auch kumulierte Bewegungen innerhalb eines Zeitraums von 30 Tagen. Geld mitzuführen ist nicht illegal; eine Anmeldung ist jedoch erforderlich, wenn die gesetzlichen Voraussetzungen erfüllt sind. Fragen Sie im Zweifel beim Zoll nach."),
 (CC, "¿Mi profesión o actividad laboral puede influir en mi ingreso?", "Kann mein Beruf oder meine berufliche Tätigkeit die Einreise beeinflussen?",
  "Puede ser relevante. Las autoridades pueden examinar el propósito del viaje y las actividades previstas. Las recomendaciones oficiales advierten que los extranjeros no pueden participar en actividades políticas y que las actividades audiovisuales o cinematográficas requieren autorización previa de la Cinemateca Nacional. Quienes trabajen en ámbitos religiosos, ONG, voluntariado, medios, investigación, política, fuerzas armadas o policía deben consultar su caso antes de viajar si su actividad profesional o prevista guarda relación con Nicaragua. No afirmamos que la profesión por sí sola produzca una prohibición automática; la decisión corresponde a las autoridades migratorias.",
  "Das kann relevant sein. Die Behörden können den Reisezweck und die geplanten Tätigkeiten prüfen. Offizielle Reisehinweise warnen davor, dass Ausländer keine politischen Aktivitäten ausüben dürfen und audiovisuelle oder filmische Tätigkeiten eine vorherige Genehmigung der Cinemateca Nacional erfordern. Personen, die in religiösen Bereichen, bei NGOs, in der Freiwilligenarbeit, in Medien, Forschung, Politik, Streitkräften oder Polizei tätig sind, sollten ihren Fall vor der Reise klären, wenn ihre berufliche Tätigkeit oder ihr geplanter Aufenthalt einen Bezug zu Nicaragua hat. Der Beruf allein wird hier nicht als automatisches Einreiseverbot dargestellt; die Entscheidung liegt bei den Migrationsbehörden."),
 (CC, "¿Puedo realizar voluntariado, actividades religiosas, periodísticas o de investigación como turista?", "Darf ich als Tourist Freiwilligenarbeit, religiöse, journalistische oder Forschungstätigkeiten ausüben?",
  "No debes asumir que la condición de turista autoriza esas actividades. Antes de viajar, consulta qué categoría migratoria, registro o permiso corresponde y si se requiere una autorización específica. Obtén orientación directamente de Migración y de la institución competente.",
  "Gehen Sie nicht davon aus, dass der Touristenstatus solche Tätigkeiten erlaubt. Klären Sie vor der Reise, welche Aufenthaltskategorie, Registrierung oder Genehmigung erforderlich ist und ob eine besondere Erlaubnis benötigt wird. Holen Sie direkt bei der Migrationsbehörde und der zuständigen Institution Auskunft ein."),
 (CD, "¿Necesito alguna vacuna para entrar a Nicaragua?", "Benötige ich Impfungen für die Einreise nach Nicaragua?",
  "El requisito depende de los países de procedencia o tránsito y de las condiciones establecidas por el MINSA. La información oficial basada en la Resolución Ministerial 341-2025 exige el Certificado Internacional de Vacunación contra la fiebre amarilla a viajeros que procedan de países identificados con riesgo de transmisión, con excepciones y condiciones médicas específicas. La lista de países y las excepciones deben comprobarse antes de cada viaje. Verifica también con la aerolínea y consulta a un profesional de salud sobre las vacunas recomendadas para tu itinerario.",
  "Die gesundheitlichen Einreisebestimmungen hängen von den Herkunfts- und Transitländern sowie den Vorgaben des Gesundheitsministeriums ab. Nach den offiziellen Informationen zur Ministerialresolution 341-2025 müssen Reisende aus Ländern mit Gelbfieber-Übertragungsrisiko grundsätzlich einen internationalen Gelbfieberimpfnachweis vorlegen; es gelten besondere Ausnahmen und medizinische Bedingungen. Prüfen Sie vor jeder Reise die aktuelle Länderliste und die Ausnahmen beim Gesundheitsministerium und bei der Fluggesellschaft."),
 (CD, "¿Es seguro beber agua del grifo?", "Kann man Leitungswasser trinken?",
  "Como precaución durante el viaje, recomendamos beber agua embotellada o debidamente filtrada, especialmente fuera de establecimientos que puedan confirmar la potabilidad. Lleva una botella reutilizable y rellénala con agua segura. En las excursiones organizadas por WE Tours & Travels se indicará cómo disponer de agua para el recorrido.",
  "Als Vorsichtsmaßnahme empfehlen wir, während der Reise abgefülltes oder ordnungsgemäß gefiltertes Wasser zu trinken, insbesondere außerhalb von Einrichtungen, die die Trinkwasserqualität bestätigen können. Nehmen Sie eine wiederverwendbare Trinkflasche mit und füllen Sie sie mit sicherem Trinkwasser. Bei Ausflügen von WE Tours & Travels informieren wir Sie über die Wasserversorgung unterwegs."),
 (CD, "¿Cuál es la moneda de Nicaragua?", "Welche Währung gilt in Nicaragua?",
  "La moneda oficial es el córdoba nicaragüense (NIO o C$). En muchos establecimientos turísticos también se aceptan dólares estadounidenses, pero conviene llevar billetes pequeños y revisar el tipo de cambio aplicado.",
  "Die offizielle Währung ist der nicaraguanische Córdoba (NIO oder C$). In vielen touristischen Einrichtungen werden auch US-Dollar akzeptiert. Es ist jedoch sinnvoll, kleine Geldscheine mitzuführen und den angewandten Wechselkurs zu prüfen."),
 (CD, "¿Puedo pagar con tarjeta de crédito?", "Kann ich mit Kreditkarte bezahlen?",
  "En hoteles, restaurantes y comercios establecidos de las principales ciudades y destinos turísticos suelen aceptarse tarjetas Visa y Mastercard. En pequeños comercios, mercados y zonas rurales puede ser necesario efectivo. No dependas exclusivamente de la tarjeta.",
  "In Hotels, Restaurants und größeren Geschäften der wichtigsten Städte und Reiseziele werden häufig Visa und Mastercard akzeptiert. In kleinen Geschäften, auf Märkten und in ländlichen Gebieten benötigen Sie möglicherweise Bargeld. Verlassen Sie sich nicht ausschließlich auf Kartenzahlung."),
 (CD, "¿Necesito un seguro de viaje?", "Benötige ich eine Reiseversicherung?",
  "Es muy recomendable contratar un seguro que cubra asistencia médica, hospitalización, accidentes, evacuación y cancelaciones, según tus necesidades. Revisa las exclusiones y confirma que cubra las actividades previstas, especialmente senderismo, volcanes y deportes de aventura.",
  "Der Abschluss einer Reiseversicherung ist sehr empfehlenswert. Sie sollte je nach Bedarf medizinische Versorgung, Krankenhausaufenthalte, Unfälle, Evakuierung und Reiseabbruch abdecken. Prüfen Sie die Ausschlüsse und stellen Sie sicher, dass geplante Aktivitäten – insbesondere Wanderungen, Vulkanbesuche und Abenteuersport – eingeschlossen sind."),
 (CD, "¿Se puede conducir en Nicaragua con mi licencia extranjera?", "Darf ich in Nicaragua mit meinem ausländischen Führerschein fahren?",
  "La información turística oficial consultada indica que los visitantes pueden utilizar la licencia vigente de su país durante los primeros 30 días después de entrar. Verifica las condiciones aplicables a tu nacionalidad, tipo de licencia y vehículo, y lleva siempre el documento original.",
  "Nach den geprüften offiziellen Tourismusinformationen dürfen Besucher in den ersten 30 Tagen nach der Einreise ihren gültigen Führerschein aus dem Heimatland verwenden. Prüfen Sie die Bedingungen für Ihre Staatsangehörigkeit, Führerscheinklasse und Fahrzeugart und führen Sie stets das Originaldokument mit."),
 (CE, "¿Los parques nacionales y atractivos turísticos son accesibles para personas con movilidad reducida?", "Sind Nationalparks und Sehenswürdigkeiten für Menschen mit eingeschränkter Mobilität zugänglich?",
  "La accesibilidad varía mucho según el parque, sendero, embarcadero o atractivo. Algunos espacios urbanos y áreas de visita pueden tener accesos más sencillos, mientras que volcanes, reservas naturales e islas suelen presentar caminos irregulares, escaleras o pendientes. Cuéntanos tus necesidades antes de reservar para revisar cada actividad y sus limitaciones concretas.",
  "Die Barrierefreiheit unterscheidet sich stark je nach Park, Wanderweg, Anleger oder Sehenswürdigkeit. Einige städtische Bereiche und Besucherzonen sind leichter zugänglich, während Vulkane, Naturschutzgebiete und Inseln oft unebene Wege, Treppen oder Steigungen aufweisen. Teilen Sie uns Ihre Bedürfnisse vor der Buchung mit, damit wir jede Aktivität und ihre konkreten Einschränkungen prüfen können."),
 (CE, "¿Qué debo llevar para caminar por bosques tropicales o senderos?", "Was sollte ich für Wanderungen im tropischen Wald oder auf Wanderwegen mitbringen?",
  "Recomendamos calzado cómodo con buen agarre, ropa ligera de secado rápido, impermeable o poncho, gorra o sombrero, protector solar, repelente de insectos, agua y una mochila pequeña. Para rutas exigentes, sigue las indicaciones específicas del guía y lleva únicamente el equipo recomendado para ese recorrido.",
  "Wir empfehlen bequeme Schuhe mit gutem Profil, leichte und schnell trocknende Kleidung, Regenjacke oder Poncho, Kappe oder Hut, Sonnenschutz, Insektenschutzmittel, Wasser und einen kleinen Rucksack. Bei anspruchsvollen Touren beachten Sie bitte die besonderen Hinweise des Reiseleiters und nehmen Sie nur die für die jeweilige Strecke empfohlene Ausrüstung mit."),
 # [CORRECCIÓN TWS] En el documento la pregunta española aparece en alemán
 # ("Wann kann man in Nicaragua Meeresschildkröten beobachten?"). Se propone
 # esta versión española; confirmar con WE Tours & Travels.
 (CE, "¿Cuándo se pueden observar tortugas marinas en Nicaragua?", "Wann kann man in Nicaragua Meeresschildkröten beobachten?",
  "La temporada depende de la especie, la playa y las condiciones de cada año. En algunas playas del Pacífico existen arribadas y temporadas de anidación, pero no se puede garantizar un avistamiento. Consulta las fechas y normas vigentes de cada refugio, respeta las indicaciones de los guardaparques y evita luces, ruidos o manipulación de tortugas y nidos.",
  "Die Saison hängt von der Art, dem Strand und den Bedingungen des jeweiligen Jahres ab. An einigen Stränden der Pazifikküste gibt es Ankünfte und Nistzeiten; eine Sichtung kann jedoch nicht garantiert werden. Informieren Sie sich über die aktuellen Termine und Regeln des jeweiligen Schutzgebiets, befolgen Sie die Anweisungen der Ranger und vermeiden Sie Licht, Lärm oder jede Berührung von Schildkröten und Nestern."),
]
