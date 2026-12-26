-- Formulario de contacto: copia de respaldo de cada mensaje.
-- Solo la función «contacto» (clave de servicio) escribe; los administradores pueden leer.
create table if not exists public.contact_messages (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  phone text not null default '',
  country text not null default '',
  tour text not null default '',
  message text not null,
  lang text not null default 'es',
  page text not null default '',
  ip_hash text,
  emailed boolean not null default false,
  email_error text
);
create index if not exists contact_messages_ip_idx on public.contact_messages (ip_hash, created_at);

alter table public.contact_messages enable row level security;
revoke all on public.contact_messages from anon, authenticated;
grant select on public.contact_messages to authenticated;
drop policy if exists contact_admin_read on public.contact_messages;
create policy contact_admin_read on public.contact_messages for select to authenticated using ((select public.is_admin()));

-- Correo que recibe los avisos (editable en el panel, «Contacto y ajustes»).
-- Vacío = se usa el correo de contacto general (ajuste «email»).
insert into public.settings (key, value, label)
values ('contact_notify_email', '', 'Correo que recibe los avisos del formulario (vacío = el correo de contacto)')
on conflict (key) do nothing;
