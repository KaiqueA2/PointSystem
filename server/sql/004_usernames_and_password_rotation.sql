begin;

alter table users add column if not exists username text;
alter table users add column if not exists force_password_change boolean not null default false;
alter table users add column if not exists session_version integer not null default 0;

do $$
declare
  collisions text;
begin
  if exists (
    select 1
    from users
    where (username is null or btrim(username) = '')
      and (email is null or btrim(email) = '')
  ) then
    raise exception 'Username migration aborted: existing accounts without an email or username need manual username assignment.';
  end if;

  select string_agg(candidate, ', ' order by candidate)
  into collisions
  from (
    select lower(btrim(coalesce(nullif(btrim(username), ''), email))) as candidate
    from users
    group by lower(btrim(coalesce(nullif(btrim(username), ''), email)))
    having count(*) > 1
  ) duplicates;

  if collisions is not null then
    raise exception 'Username migration aborted: case-insensitive collisions require manual resolution: %', collisions;
  end if;
end
$$;

update users
set username = lower(btrim(coalesce(nullif(btrim(username), ''), email)));

alter table users alter column username set not null;
alter table users alter column email drop not null;

do $$
declare
  existing_index oid;
  index_matches boolean;
begin
  existing_index := to_regclass('users_username_lower_unique_idx');
  if existing_index is null then
    execute 'create unique index users_username_lower_unique_idx on users (lower(btrim(username)))';
  else
    select
      i.indrelid = 'users'::regclass
      and i.indisunique
      and i.indisvalid
      and i.indisready
      and i.indpred is null
      and i.indnatts = 1
      and i.indnkeyatts = 1
      and am.amname = 'btree'
      and opc.opcdefault
      and opc.opcname = 'text_ops'
      and i.indcollation[0] = user_attribute.attcollation
      and regexp_replace(
        replace(pg_get_expr(i.indexprs, i.indrelid), '"', ''),
        '[[:space:]]+',
        '',
        'g'
      ) = 'lower(btrim(username))'
    into index_matches
    from pg_index i
    join pg_class index_relation on index_relation.oid = i.indexrelid
    join pg_am am on am.oid = index_relation.relam
    join pg_opclass opc on opc.oid = i.indclass[0]
    join pg_attribute user_attribute
      on user_attribute.attrelid = 'users'::regclass
     and user_attribute.attname = 'username'
     and not user_attribute.attisdropped
    where i.indexrelid = existing_index;

    if index_matches is distinct from true then
      raise exception 'Username migration aborted: existing users_username_lower_unique_idx has an incompatible definition.';
    end if;
  end if;
end
$$;

commit;
