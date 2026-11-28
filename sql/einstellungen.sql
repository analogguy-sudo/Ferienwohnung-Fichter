-- Ferienwohnung Fichter: kleine Einstellungen für die ganze Seite (z. B. Ausschnitt des Titelbilds).
-- Der Foto-Ordner „fewo“ nimmt nur Bilder an, deshalb liegen solche Werte hier in der Datenbank.

create table public.fewo_einstellungen (
  schluessel text primary key,
  wert jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.fewo_einstellungen enable row level security;
create policy "FeWo: Einstellungen lesen" on public.fewo_einstellungen for select using (true);
create policy "FeWo: Einstellungen pflegen" on public.fewo_einstellungen for all to authenticated using (public.is_fewo_admin()) with check (public.is_fewo_admin());
grant select on public.fewo_einstellungen to anon, authenticated;
grant insert, update, delete on public.fewo_einstellungen to authenticated;

NOTIFY pgrst, 'reload schema';
