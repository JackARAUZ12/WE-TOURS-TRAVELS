-- Plantillas de temporada (festividades alemanas y nicaragüenses).
-- theme: '' = diseño normal · 'auto' = según la fecha · '<id>' = plantilla fija (ver assets/js/themes.js)
-- theme_texts: JSON con saludos personalizados {"navidad": {"es": "...", "de": "..."}}
-- El panel también crea estas filas al activar una plantilla (upsert permitido a administradores por RLS).
insert into public.settings(key, value, label) values
  ('theme', '', 'Plantilla de temporada'),
  ('theme_texts', '{}', 'Saludos de las plantillas (JSON)')
on conflict (key) do nothing;
