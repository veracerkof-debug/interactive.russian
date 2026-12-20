-- Кабинет учителя: согласие родителя на обработку данных ученика (в приложении, без бумаги).
-- Учитель получает для каждого ученика свою ссылку …/kabinet/soglasie/#ТОКЕН и отправляет родителю.
-- Родитель без входа читает положение, пишет своё имя, отмечает «Ознакомлен(а) и согласен(на)». Согласие можно отозвать по той же ссылке.
-- По ссылке видно только имя этого ученика, его группу и имя учителя; больше ничего.

create table public.consents (
  id          uuid primary key default gen_random_uuid(),
  student_id  uuid not null unique references public.students(id) on delete cascade,
  token       text not null unique check (token ~ '^[A-Za-z0-9]{24}$'),
  parent_name text check (length(parent_name) between 2 and 120),
  version     text,                          -- версия текста положения, с которой согласились
  agreed_at   timestamptz,
  revoked_at  timestamptz,
  created_at  timestamptz not null default now()
);

alter table public.consents enable row level security;
create policy consents_read on public.consents for select to authenticated
  using (public.owns_group((select s.group_id from public.students s where s.id = student_id)));

create trigger audit_ins_del after insert or delete on public.consents for each row execute function public.audit_trg();
create trigger audit_upd after update on public.consents for each row when (old.* is distinct from new.*) execute function public.audit_trg();

-- учитель: ссылка для родителя (создаётся один раз)
create or replace function public.kab_consent_token(gkey text, skey text) returns text
language plpgsql security definer set search_path = public as $$
declare sid uuid; t text; alpha text := 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789'; i int;
begin
  select s.id into sid from public.students s join public.groups g on g.id = s.group_id
  where g.teacher_id = public.me() and g.key = gkey and s.key = skey;
  if sid is null then raise exception 'no student'; end if;
  select token into t from public.consents where student_id = sid;
  if t is not null then return t; end if;
  t := ''; for i in 1..24 loop t := t || substr(alpha, 1 + (get_byte(extensions.gen_random_bytes(1), 0) % 56), 1); end loop;
  insert into public.consents (student_id, token) values (sid, t);
  return t;
end $$;

-- учитель: состояние согласий группы { ключ ученика: {status, parent, at} }
create or replace function public.kab_consents(gkey text) returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if public.me() is null then raise exception 'not teacher'; end if;
  return coalesce((select jsonb_object_agg(s.key, jsonb_build_object(
      'status', case when c.agreed_at is not null and c.revoked_at is null then 'yes' when c.revoked_at is not null then 'revoked' when c.id is not null then 'sent' else 'none' end,
      'parent', c.parent_name, 'at', coalesce(c.revoked_at, c.agreed_at), 'token', c.token))
    from public.students s join public.groups g on g.id = s.group_id left join public.consents c on c.student_id = s.id
    where g.teacher_id = public.me() and g.key = gkey), '{}'::jsonb);
end $$;

-- родитель (без входа): что показать по ссылке
create or replace function public.consent_get(tok text) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('student', s.name, 'group', g.name, 'teacher', t.name,
           'status', case when c.agreed_at is not null and c.revoked_at is null then 'yes' when c.revoked_at is not null then 'revoked' else 'none' end,
           'parent', case when c.revoked_at is null then c.parent_name end, 'at', coalesce(c.revoked_at, c.agreed_at), 'version', c.version)
  from public.consents c join public.students s on s.id = c.student_id join public.groups g on g.id = s.group_id join public.teachers t on t.id = g.teacher_id
  where c.token = tok and tok ~ '^[A-Za-z0-9]{24}$';
$$;

create or replace function public.consent_submit(tok text, pname text, ver text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if coalesce(length(trim(pname)), 0) < 2 or length(pname) > 120 then raise exception 'bad name'; end if;
  update public.consents set parent_name = trim(pname), version = left(ver, 40), agreed_at = now(), revoked_at = null
  where token = tok and tok ~ '^[A-Za-z0-9]{24}$';
  if not found then raise exception 'no consent'; end if;
end $$;

create or replace function public.consent_revoke(tok text) returns void
language plpgsql security definer set search_path = public as $$
begin
  update public.consents set revoked_at = now() where token = tok and tok ~ '^[A-Za-z0-9]{24}$' and agreed_at is not null and revoked_at is null;
end $$;

revoke all on function public.kab_consent_token(text, text), public.kab_consents(text), public.consent_get(text),
  public.consent_submit(text, text, text), public.consent_revoke(text) from public, anon;
grant execute on function public.consent_get(text), public.consent_submit(text, text, text), public.consent_revoke(text) to anon, authenticated;
grant execute on function public.kab_consent_token(text, text), public.kab_consents(text) to authenticated;
