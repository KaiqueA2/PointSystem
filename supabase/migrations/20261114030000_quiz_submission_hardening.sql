alter table public.quiz_attempts add column if not exists submission_key text;
create unique index if not exists quiz_attempts_submission_key_uidx on public.quiz_attempts(student_id, quiz_id, submission_key);

create or replace view public.quiz_questions_public as
select id, quiz_id, prompt, technical_theme, position, options
from public.quiz_questions;

grant select on public.quiz_questions_public to authenticated;
revoke select on public.quiz_questions from authenticated;
revoke insert on public.quiz_attempts from authenticated;
revoke insert on public.quiz_answers from authenticated;
