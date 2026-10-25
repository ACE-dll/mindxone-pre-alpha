create table if not exists saves (
  user_id text not null,
  slot integer not null,
  label text not null default '',
  payload text not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, slot)
);
