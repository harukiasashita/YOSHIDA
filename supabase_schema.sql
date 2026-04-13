-- 予約テーブル
create table if not exists bookings (
  id text primary key,
  service text not null,
  service_name text not null,
  service_price text not null,
  stylist text not null,
  stylist_name text not null,
  date date not null,
  time text not null,
  customer_name text not null,
  customer_phone text not null,
  customer_email text not null,
  note text default '',
  status text default 'confirmed',
  created_at timestamptz default now()
);

-- メニューテーブル
create table if not exists services (
  id text primary key,
  name text not null,
  price text not null,
  duration text not null,
  description text default '',
  img text default '',
  alt text default '',
  sort_order integer default 0
);

-- Row Level Security（公開読み取り・認証なしで書き込み可）
alter table bookings enable row level security;
alter table services enable row level security;

create policy "anyone can read bookings" on bookings for select using (true);
create policy "anyone can insert bookings" on bookings for insert with check (true);
create policy "anyone can update bookings" on bookings for update using (true);

create policy "anyone can read services" on services for select using (true);
create policy "anyone can insert services" on services for insert with check (true);
create policy "anyone can update services" on services for update using (true);
create policy "anyone can delete services" on services for delete using (true);
