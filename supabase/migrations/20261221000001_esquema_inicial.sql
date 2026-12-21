-- WE Tours & Travels · esquema inicial
-- Lectura pública solo de contenido publicado; escritura solo para administradores.

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------- admins
create table public.admins (
  email text primary key check (email = lower(email)),
  created_at timestamptz not null default now()
);
comment on table public.admins is 'Correos autorizados para entrar al panel administrativo.';

create or replace function public.is_admin()
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.admins a
    where a.email = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

-- Solo correos autorizados pueden crear cuenta (bloquea registros ajenos).
create or replace function public.solo_admins_pueden_registrarse()
returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  if not exists (select 1 from public.admins a where a.email = lower(new.email)) then
    raise exception 'Registro no permitido para este correo';
  end if;
  return new;
end;
$$;
create trigger solo_admins_pueden_registrarse
  before insert on auth.users
  for each row execute function public.solo_admins_pueden_registrarse();

create or replace function public.touch_updated_at()
returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at = now(); return new; end; $$;

-- ---------------------------------------------------------------- ajustes
create table public.settings (
  key text primary key,
  value text not null default '',
  label text not null default '',
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------- textos
create table public.content_blocks (
  key text primary key,
  grp text not null,
  label text not null default '',
  sort int not null default 0,
  es text not null default '',
  de text not null default '',
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------- giras
create table public.tours (
  id uuid primary key default gen_random_uuid(),
  code text not null default '',
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  sort int not null default 0,
  status text not null default 'published' check (status in ('published','hidden')),
  days_count int,
  title_es text not null default '', title_de text not null default '',
  duration_es text not null default '', duration_de text not null default '',
  tagline_es text not null default '', tagline_de text not null default '',
  intro_es text not null default '', intro_de text not null default '',
  itinerary_title_es text not null default '', itinerary_title_de text not null default '',
  closing_title_es text not null default '', closing_title_de text not null default '',
  closing_es text not null default '', closing_de text not null default '',
  motto_es text not null default '', motto_de text not null default '',
  cta_es text not null default '', cta_de text not null default '',
  included_es text not null default '', included_de text not null default '',
  excluded_es text not null default '', excluded_de text not null default '',
  show_services boolean not null default false,
  recommendations_es text not null default '', recommendations_de text not null default '',
  conditions_es text not null default '', conditions_de text not null default '',
  price_es text not null default '', price_de text not null default '',
  price_visible boolean not null default false,
  cover_image text not null default '',
  card_image text not null default '',
  pdf_url text not null default '',
  updated_at timestamptz not null default now()
);
comment on column public.tours.show_services is 'Mostrar Qué incluye / Qué no incluye. Desactivado hasta que WE confirme el texto.';
comment on column public.tours.price_visible is 'El precio solo se publica si está aprobado.';

create table public.tour_days (
  id uuid primary key default gen_random_uuid(),
  tour_id uuid not null references public.tours(id) on delete cascade,
  sort int not null default 0,
  label_es text not null default '', label_de text not null default '',
  title_es text not null default '', title_de text not null default '',
  body_es text not null default '', body_de text not null default '',
  places text[] not null default '{}',
  updated_at timestamptz not null default now()
);
create index tour_days_tour_idx on public.tour_days(tour_id, sort);

-- ---------------------------------------------------------------- testimonios
create table public.testimonials (
  id uuid primary key default gen_random_uuid(),
  sort int not null default 0,
  author text not null,
  travel_date text not null default '',
  rating int check (rating between 1 and 5),
  theme_es text not null default '', theme_de text not null default '',
  original_text text not null default '',
  translation_es text not null default '',
  is_excerpt boolean not null default false,
  featured boolean not null default false,
  published boolean not null default true,
  updated_at timestamptz not null default now()
);
comment on column public.testimonials.rating is 'Solo si la valoración está confirmada en la fuente; vacío = sin estrellas.';

-- ---------------------------------------------------------------- FAQ
create table public.faqs (
  id uuid primary key default gen_random_uuid(),
  sort int not null default 0,
  category_es text not null default '', category_de text not null default '',
  question_es text not null default '', question_de text not null default '',
  answer_es text not null default '', answer_de text not null default '',
  published boolean not null default true,
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------- updated_at
create trigger t_settings before update on public.settings for each row execute function public.touch_updated_at();
create trigger t_blocks before update on public.content_blocks for each row execute function public.touch_updated_at();
create trigger t_tours before update on public.tours for each row execute function public.touch_updated_at();
create trigger t_days before update on public.tour_days for each row execute function public.touch_updated_at();
create trigger t_testi before update on public.testimonials for each row execute function public.touch_updated_at();
create trigger t_faqs before update on public.faqs for each row execute function public.touch_updated_at();

-- ---------------------------------------------------------------- RLS
alter table public.admins enable row level security;
alter table public.settings enable row level security;
alter table public.content_blocks enable row level security;
alter table public.tours enable row level security;
alter table public.tour_days enable row level security;
alter table public.testimonials enable row level security;
alter table public.faqs enable row level security;

create policy admins_self_read on public.admins for select to authenticated using ((select public.is_admin()));

create policy settings_read on public.settings for select to anon, authenticated using (true);
create policy settings_admin on public.settings for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

create policy blocks_read on public.content_blocks for select to anon, authenticated using (true);
create policy blocks_admin on public.content_blocks for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

create policy tours_read on public.tours for select to anon, authenticated using (status = 'published' or (select public.is_admin()));
create policy tours_admin on public.tours for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

create policy days_read on public.tour_days for select to anon, authenticated using (
  exists (select 1 from public.tours t where t.id = tour_id and (t.status = 'published' or (select public.is_admin())))
);
create policy days_admin on public.tour_days for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

create policy testi_read on public.testimonials for select to anon, authenticated using (published or (select public.is_admin()));
create policy testi_admin on public.testimonials for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

create policy faqs_read on public.faqs for select to anon, authenticated using (published or (select public.is_admin()));
create policy faqs_admin on public.faqs for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

grant select on public.settings, public.content_blocks, public.tours, public.tour_days, public.testimonials, public.faqs to anon, authenticated;
grant insert, update, delete on public.settings, public.content_blocks, public.tours, public.tour_days, public.testimonials, public.faqs to authenticated;
grant select on public.admins to authenticated;
revoke execute on function public.solo_admins_pueden_registrarse() from public, anon, authenticated;

-- ---------------------------------------------------------------- Storage (fotos y PDF)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 15728640,
        array['image/jpeg','image/png','image/webp','image/avif','application/pdf'])
on conflict (id) do nothing;

create policy media_admin_insert on storage.objects for insert to authenticated
  with check (bucket_id = 'media' and (select public.is_admin()));
create policy media_admin_update on storage.objects for update to authenticated
  using (bucket_id = 'media' and (select public.is_admin()));
create policy media_admin_delete on storage.objects for delete to authenticated
  using (bucket_id = 'media' and (select public.is_admin()));
create policy media_admin_select on storage.objects for select to authenticated
  using (bucket_id = 'media' and (select public.is_admin()));
