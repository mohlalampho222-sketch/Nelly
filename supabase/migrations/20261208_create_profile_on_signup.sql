-- Nelly V2: create a profile for every new Supabase Auth user.
-- REVIEW AND APPLY ONLY AFTER BACKUP / EXPLICIT APPROVAL.

create or replace function public.handle_new_nelly_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    coalesce(
      nullif(new.raw_user_meta_data ->> 'full_name', ''),
      nullif(new.raw_user_meta_data ->> 'name', ''),
      split_part(coalesce(new.email, ''), '@', 1)
    )
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

insert into public.profiles (id, display_name)
select u.id, coalesce(nullif(u.raw_user_meta_data ->> 'full_name', ''), nullif(u.raw_user_meta_data ->> 'name', ''), split_part(coalesce(u.email, ''), '@', 1))
from auth.users as u left join public.profiles as p on p.id = u.id
where p.id is null on conflict (id) do nothing;

drop trigger if exists on_auth_user_created_nelly_profile on auth.users;
create trigger on_auth_user_created_nelly_profile after insert on auth.users
for each row execute function public.handle_new_nelly_user();

revoke all on function public.handle_new_nelly_user() from public;
