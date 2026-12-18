drop table if exists "sessions";
--> statement-breakpoint
drop table if exists "auth_tokens";
--> statement-breakpoint
alter table "users" drop column if exists "password_hash";
--> statement-breakpoint
create unique index if not exists "applications_one_active_user_programme_uq"
  on "applications" ("user_id", "programme_slug")
  where "status" in ('submitted','in_review','info_requested','approved');
