drop policy if exists attempts_select_self_or_professor on public.quiz_attempts;
create policy attempts_select_self_or_class_professor on public.quiz_attempts
for select using (student_id = auth.uid() or public.is_student_of_professor(student_id));

drop policy if exists answers_select_self_or_professor on public.quiz_answers;
create policy answers_select_self_or_class_professor on public.quiz_answers
for select using (exists (
  select 1 from public.quiz_attempts a
  where a.id = attempt_id
    and (a.student_id = auth.uid() or public.is_student_of_professor(a.student_id))
));

drop policy if exists certificates_select_self_or_professor on public.certificates;
create policy certificates_select_self_or_class_professor on public.certificates
for select using (student_id = auth.uid() or public.is_student_of_professor(student_id));

create unique index if not exists quiz_attempts_attempt_number_uidx
on public.quiz_attempts(student_id, quiz_id, attempt_number);

alter table public.quiz_questions_public enable row level security;
