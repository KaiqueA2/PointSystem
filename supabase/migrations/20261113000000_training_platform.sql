create extension if not exists pgcrypto;

create type public.app_role as enum ('professor', 'aluno');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role public.app_role not null default 'aluno',
  display_name text,
  email text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  description text,
  slide_count integer not null default 0 check (slide_count >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.classes (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  professor_id uuid not null references public.profiles(id) on delete restrict,
  name text not null,
  starts_at timestamptz,
  ends_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.class_members (
  class_id uuid not null references public.classes(id) on delete cascade,
  student_id uuid not null references public.profiles(id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (class_id, student_id)
);

create table public.slides (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  slide_number integer not null check (slide_number > 0),
  title text not null,
  technical_theme text,
  unique (course_id, slide_number)
);

create table public.student_progress (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  slide_id uuid not null references public.slides(id) on delete cascade,
  study_gate_completed boolean not null default false,
  completed_at timestamptz,
  last_activity_at timestamptz not null default now(),
  unique (student_id, slide_id)
);

create table public.quizzes (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  slide_id uuid references public.slides(id) on delete set null,
  title text not null,
  final_quiz boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.quiz_questions (
  id uuid primary key default gen_random_uuid(),
  quiz_id uuid not null references public.quizzes(id) on delete cascade,
  prompt text not null,
  technical_theme text,
  position integer not null check (position > 0),
  options jsonb not null default '[]'::jsonb,
  correct_option integer not null check (correct_option >= 0),
  unique (quiz_id, position)
);

create table public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  quiz_id uuid not null references public.quizzes(id) on delete cascade,
  student_id uuid not null references public.profiles(id) on delete cascade,
  score numeric(5,2) not null check (score >= 0 and score <= 100),
  passed boolean generated always as (score >= 70) stored,
  completed_at timestamptz not null default now()
);

create table public.quiz_answers (
  id uuid primary key default gen_random_uuid(),
  attempt_id uuid not null references public.quiz_attempts(id) on delete cascade,
  question_id uuid not null references public.quiz_questions(id) on delete restrict,
  selected_option integer not null check (selected_option >= 0),
  is_correct boolean not null,
  answered_at timestamptz not null default now(),
  unique (attempt_id, question_id)
);

create table public.certificates (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  student_id uuid not null references public.profiles(id) on delete cascade,
  issued_at timestamptz,
  certificate_url text,
  revoked_at timestamptz,
  unique (course_id, student_id)
);

create index classes_professor_idx on public.classes(professor_id);
create index class_members_student_idx on public.class_members(student_id);
create index slides_course_idx on public.slides(course_id);
create index progress_student_idx on public.student_progress(student_id);
create index attempts_student_quiz_idx on public.quiz_attempts(student_id, quiz_id, completed_at desc);
create index answers_attempt_idx on public.quiz_answers(attempt_id);
create index certificates_student_idx on public.certificates(student_id);

create or replace function public.is_professor()
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.profiles where id = auth.uid() and role = 'professor') $$;

create or replace function public.is_class_professor(target_class uuid)
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.classes where id = target_class and professor_id = auth.uid()) $$;

create or replace function public.is_student_of_professor(target_student uuid)
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.class_members m join public.classes c on c.id = m.class_id where m.student_id = target_student and c.professor_id = auth.uid()) $$;

alter table public.profiles enable row level security;
alter table public.courses enable row level security;
alter table public.classes enable row level security;
alter table public.class_members enable row level security;
alter table public.slides enable row level security;
alter table public.student_progress enable row level security;
alter table public.quizzes enable row level security;
alter table public.quiz_questions enable row level security;
alter table public.quiz_attempts enable row level security;
alter table public.quiz_answers enable row level security;
alter table public.certificates enable row level security;

create policy profiles_select_self_or_professor on public.profiles for select using (id = auth.uid() or public.is_student_of_professor(id));
create policy profiles_update_self_name_only on public.profiles for update using (id = auth.uid()) with check (id = auth.uid());

create policy courses_select_authenticated on public.courses for select to authenticated using (true);
create policy courses_manage_professor on public.courses for all to authenticated using (public.is_professor()) with check (public.is_professor());

create policy classes_select_member_or_owner on public.classes for select using (professor_id = auth.uid() or exists (select 1 from public.class_members where class_id = id and student_id = auth.uid()));
create policy classes_manage_owner on public.classes for all using (professor_id = auth.uid()) with check (professor_id = auth.uid());

create policy members_select_self_or_class_professor on public.class_members for select using (student_id = auth.uid() or public.is_class_professor(class_id));
create policy members_manage_class_professor on public.class_members for all using (public.is_class_professor(class_id)) with check (public.is_class_professor(class_id));

create policy slides_select_authenticated on public.slides for select to authenticated using (true);
create policy slides_manage_professor on public.slides for all using (public.is_professor()) with check (public.is_professor());

create policy progress_select_self_or_professor on public.student_progress for select using (student_id = auth.uid() or exists (select 1 from public.class_members m join public.classes c on c.id = m.class_id where m.student_id = student_progress.student_id and c.professor_id = auth.uid()));
create policy progress_insert_self on public.student_progress for insert with check (student_id = auth.uid());
create policy progress_update_self on public.student_progress for update using (student_id = auth.uid()) with check (student_id = auth.uid());

create policy quizzes_select_authenticated on public.quizzes for select to authenticated using (true);
create policy quizzes_manage_professor on public.quizzes for all using (public.is_professor()) with check (public.is_professor());
create policy questions_select_authenticated on public.quiz_questions for select to authenticated using (true);
create policy questions_manage_professor on public.quiz_questions for all using (public.is_professor()) with check (public.is_professor());

create policy attempts_select_self_or_professor on public.quiz_attempts for select using (student_id = auth.uid() or public.is_professor());
create policy attempts_insert_self on public.quiz_attempts for insert with check (student_id = auth.uid());
create policy answers_select_self_or_professor on public.quiz_answers for select using (exists (select 1 from public.quiz_attempts a where a.id = attempt_id and (a.student_id = auth.uid() or public.is_professor())));
create policy answers_insert_self on public.quiz_answers for insert with check (exists (select 1 from public.quiz_attempts a where a.id = attempt_id and a.student_id = auth.uid()));

create policy certificates_select_self_or_professor on public.certificates for select using (student_id = auth.uid() or public.is_professor());

revoke update (role) on public.profiles from authenticated;
revoke update (score, passed) on public.quiz_attempts from authenticated;
revoke update (is_correct) on public.quiz_answers from authenticated;
revoke insert, update, delete on public.certificates from authenticated;
