-- blanservicesllc.com: anonymous page counting.
-- Runs in the existing CratePit Supabase project (free plan, no new project).
-- Paste this whole file into Supabase > SQL Editor > Run. Safe to run again.
-- It stores no names, device ids, IP addresses, exact times or anything typed
-- on a page: only "page X was opened on day Y" (each browser once a day per page)
-- and how many quotes were started in the free web version of QuoteLedger.

create schema if not exists site;              -- not reachable from the website or the web
revoke all on schema site from public;

create table if not exists site.counts (
  day date not null, what text not null, n integer not null default 0,
  primary key (day, what));
alter table site.counts enable row level security;

-- The only thing the website can do. Days are counted from 1970-01-01.
create or replace function public.site_count(p_day integer, p_what text)
returns void language plpgsql security definer set search_path = '' as $$
declare d date := date '1970-01-01' + p_day; today date := (now() at time zone 'utc')::date;
begin
  if d is null or d < today - 1 or d > today + 1 or p_what is null
     or not (p_what ~ '^/[a-z0-9/._-]{0,100}$' or p_what in ('quoteledger-try:quote-started')) then
    raise exception 'bad count';
  end if;
  -- flood guard: at most 500 different pages a day
  if not exists (select 1 from site.counts where day = d and what = p_what)
     and (select count(*) from site.counts where day = d) >= 500 then return; end if;
  insert into site.counts as c (day, what, n) values (d, p_what, 1)
  on conflict (day, what) do update set n = c.n + 1;
end $$;

revoke all on function public.site_count(integer, text) from public;
grant execute on function public.site_count(integer, text) to anon;

-- Reports for you (Table Editor > schema "site"). Days are the visitor's own day.
create or replace view site.report_days as
select day,
  coalesce(sum(n) filter (where what like '/%'), 0) as page_visits,
  coalesce(sum(n) filter (where what = '/'), 0) as home_page,
  coalesce(sum(n) filter (where what = '/quoteledger/try/'), 0) as quoteledger_try_opened,
  coalesce(sum(n) filter (where what = 'quoteledger-try:quote-started'), 0) as quoteledger_quotes_started
from site.counts group by day order by day desc;

create or replace view site.report_pages as
select day, what as page, n as visits from site.counts
where what like '/%' order by day desc, n desc, what;
