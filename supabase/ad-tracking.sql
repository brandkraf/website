-- BrandKraf — ad enquiry log for the ads landing page (lead-to-sales tracking)
-- Run once in Supabase: SQL Editor → New query → paste → Run. Safe to re-run.
--
-- Every WhatsApp tap on www.brandkraf.com/ugc-landing-page is logged here by the bk-signal
-- Edge Function (supabase/functions/bk-signal), under the short reference the WhatsApp
-- message carries ("Ref: 7KQ2XM"), with the ad it came from (utm_* parameters). On the
-- admin's Ad enquiries page (/admin/ad-enquiries), staff mark a reference as a verified
-- lead once the message has really arrived, and as a customer once they have paid; that
-- sends Meta (and GA4) a Lead / Purchase. One row per visitor (browser): a second tap by
-- the same visitor adds to `clicks`.
--
-- Website visitors cannot read or write this table: only the bk-signal function (service
-- role) writes it, and only signed-in admins can read it or delete rows.
-- Visitor IP address and browser details are kept only to match the later Lead and
-- Purchase to the ad click (Meta's Conversions API), and are dropped 180 days after the
-- visitor's last tap; phone numbers are stored only as a SHA-256 hash.

create table if not exists public.ad_enquiries (
  id              uuid primary key default gen_random_uuid(),
  ref             text not null unique,            -- the "Ref:" in the WhatsApp message
  status          text not null default 'clicked'
                  check (status in ('clicked', 'lead', 'customer', 'not_lead')),
  clicks          integer not null default 1,
  first_click_at  timestamptz not null default now(),
  last_click_at   timestamptz not null default now(),
  page_url        text,                            -- the page (and its ad parameters) at the tap
  language        text,
  placement       text,                            -- which button: hero, packages, final, footer...
  package         text,                            -- lite, growth, scale, custom, general
  video_category  text,
  -- The latest ad visit before the tap (what the reports group by)...
  utm_source      text,
  utm_medium      text,
  utm_campaign    text,
  utm_content     text,                            -- the ad (creative)
  utm_term        text,                            -- the ad set
  utm_id          text,
  ad_id           text,
  -- ...and both visits in full, with the ad click IDs (fbclid, gclid, ttclid...).
  first_touch     jsonb,
  last_touch      jsonb,
  -- For matching the later Lead / Purchase to the ad click (Meta Conversions API, GA4).
  fbp             text,
  fbc             text,
  external_id     text,
  client_ip       text,
  user_agent      text,
  ga_client_id    text,
  ga_session_id   text,
  -- Verified lead and sale (set from the admin through bk-signal).
  lead_at         timestamptz,
  lead_by         text,
  phone_hash      text,
  purchased_at    timestamptz,
  purchase_value  numeric(12, 2),
  currency        text not null default 'MYR',
  purchase_by     text,
  note            text,
  send_log        jsonb not null default '{}'::jsonb, -- what Meta / GA4 answered
  updated_at      timestamptz not null default now()
);

create index if not exists ad_enquiries_first_click_idx on public.ad_enquiries (first_click_at desc);
create index if not exists ad_enquiries_status_idx on public.ad_enquiries (status);
create index if not exists ad_enquiries_campaign_idx on public.ad_enquiries (utm_campaign, utm_content);
create index if not exists ad_enquiries_ip_idx on public.ad_enquiries (client_ip, first_click_at desc);

-- Row Level Security: no access for website visitors (anon); admins read and delete.
alter table public.ad_enquiries enable row level security;

drop policy if exists "ad enquiries admin read" on public.ad_enquiries;
create policy "ad enquiries admin read" on public.ad_enquiries
  for select to authenticated using (true);

drop policy if exists "ad enquiries admin delete" on public.ad_enquiries;
create policy "ad enquiries admin delete" on public.ad_enquiries
  for delete to authenticated using (true);

revoke all on public.ad_enquiries from anon, authenticated;
grant select, delete on public.ad_enquiries to authenticated;
grant all on public.ad_enquiries to service_role;

-- updated_at auto-touch (same helper as schema.sql)
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end; $$;

drop trigger if exists ad_enquiries_touch on public.ad_enquiries;
create trigger ad_enquiries_touch before update on public.ad_enquiries
  for each row execute function public.touch_updated_at();

-- Log a WhatsApp tap (called by bk-signal with the service role only).
create or replace function public.record_ad_click(p jsonb)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_ref  text := p->>'ref';
  v_ip   text := left(p->>'client_ip', 64);
  v_last jsonb := p->'last_touch';
begin
  if v_ref is null or v_ref !~ '^[23456789ABCDEFGHJKMNPQRSTUVWXYZ]{6}$' then
    return;
  end if;
  if jsonb_typeof(v_last) is distinct from 'object' then
    v_last := null;
  end if;

  -- New references: at most 20 an hour from one IP address, so a script can't flood it.
  if v_ip is not null
     and not exists (select 1 from ad_enquiries where ref = v_ref)
     and (select count(*) from ad_enquiries
          where client_ip = v_ip and first_click_at > now() - interval '1 hour') >= 20 then
    return;
  end if;

  insert into ad_enquiries as e (
    ref, page_url, language, placement, package, video_category,
    utm_source, utm_medium, utm_campaign, utm_content, utm_term, utm_id, ad_id,
    first_touch, last_touch,
    fbp, fbc, external_id, client_ip, user_agent, ga_client_id, ga_session_id
  ) values (
    v_ref,
    left(p->>'page_url', 1000), left(p->>'language', 10), left(p->>'placement', 60),
    left(p->>'package', 60), left(p->>'video_category', 60),
    left(v_last->>'utm_source', 200), left(v_last->>'utm_medium', 200), left(v_last->>'utm_campaign', 200),
    left(v_last->>'utm_content', 200), left(v_last->>'utm_term', 200), left(v_last->>'utm_id', 200),
    left(v_last->>'ad_id', 200),
    case when jsonb_typeof(p->'first_touch') = 'object' then p->'first_touch' end,
    v_last,
    left(p->>'fbp', 120), left(p->>'fbc', 600), left(p->>'external_id', 64), v_ip,
    left(p->>'user_agent', 500), left(p->>'ga_client_id', 60), left(p->>'ga_session_id', 30)
  )
  on conflict (ref) do update set
    clicks         = e.clicks + 1,
    last_click_at  = now(),
    page_url       = coalesce(excluded.page_url, e.page_url),
    language       = coalesce(excluded.language, e.language),
    placement      = coalesce(excluded.placement, e.placement),
    package        = coalesce(excluded.package, e.package),
    video_category = coalesce(excluded.video_category, e.video_category),
    -- the ad source moves to the latest ad visit, as a whole
    utm_source     = case when excluded.last_touch is null then e.utm_source   else excluded.utm_source end,
    utm_medium     = case when excluded.last_touch is null then e.utm_medium   else excluded.utm_medium end,
    utm_campaign   = case when excluded.last_touch is null then e.utm_campaign else excluded.utm_campaign end,
    utm_content    = case when excluded.last_touch is null then e.utm_content  else excluded.utm_content end,
    utm_term       = case when excluded.last_touch is null then e.utm_term     else excluded.utm_term end,
    utm_id         = case when excluded.last_touch is null then e.utm_id       else excluded.utm_id end,
    ad_id          = case when excluded.last_touch is null then e.ad_id        else excluded.ad_id end,
    last_touch     = coalesce(excluded.last_touch, e.last_touch),
    first_touch    = coalesce(e.first_touch, excluded.first_touch),
    fbp            = coalesce(excluded.fbp, e.fbp),
    fbc            = coalesce(excluded.fbc, e.fbc),
    external_id    = coalesce(excluded.external_id, e.external_id),
    client_ip      = coalesce(excluded.client_ip, e.client_ip),
    user_agent     = coalesce(excluded.user_agent, e.user_agent),
    ga_client_id   = coalesce(excluded.ga_client_id, e.ga_client_id),
    ga_session_id  = coalesce(excluded.ga_session_id, e.ga_session_id);

  -- Housekeeping: a visitor's IP address and browser details are dropped 180 days after
  -- their last tap (by then Meta no longer needs them to match a lead or sale).
  update ad_enquiries set client_ip = null, user_agent = null
  where last_click_at < now() - interval '180 days'
    and (client_ip is not null or user_agent is not null);
end;
$$;

revoke all on function public.record_ad_click(jsonb) from public, anon, authenticated;
grant execute on function public.record_ad_click(jsonb) to service_role;
