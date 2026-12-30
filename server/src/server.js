import express from 'express';
import cookieParser from 'cookie-parser';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import pg from 'pg';
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {
  generateInitialPassword,
  normalizeOptionalEmail,
  normalizeUsername,
  validNewPassword,
  validateNewUsername,
} from './accountUtils.js';

const { Pool } = pg;
const app = express();
const port = Number(process.env.PORT || 3001);
const jwtSecret = process.env.JWT_SECRET;
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const certificateDir = process.env.CERTIFICATE_DIR || '/var/lib/hikrobot/certificates';
const bootstrapSecret = process.env.BOOTSTRAP_SECRET;
const cookieSecure = process.env.COOKIE_SECURE === 'true';
const appOrigin = process.env.APP_ORIGIN || '';
if (process.env.NODE_ENV === 'production') {
  if (!cookieSecure) throw new Error('COOKIE_SECURE=true é obrigatório em produção.');
  let parsedOrigin;
  try { parsedOrigin = new URL(appOrigin); } catch { throw new Error('APP_ORIGIN HTTPS válido é obrigatório em produção.'); }
  if (parsedOrigin.protocol !== 'https:' || parsedOrigin.origin !== appOrigin) throw new Error('APP_ORIGIN deve ser uma origem HTTPS sem caminho em produção.');
}
const loginFailures = new Map();
const loginLimit = 5;
const loginWindowMs = 15 * 60 * 1000;
const usernameLoginMaxLength = 320;

app.use(express.json({ limit: '100kb' }));
app.use(cookieParser());
app.use((request, response, next) => {
  const origin = appOrigin;
  if (origin && request.headers.origin === origin) {
    response.setHeader('Access-Control-Allow-Origin', origin);
    response.setHeader('Access-Control-Allow-Credentials', 'true');
  }
  if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(request.method) && origin && request.headers.origin && request.headers.origin !== origin) return sendError(response, 403, 'Origem não autorizada.');
  if (request.method === 'OPTIONS') {
    response.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    response.setHeader('Access-Control-Allow-Methods', 'GET,POST,PATCH,OPTIONS');
    return response.sendStatus(204);
  }
  next();
});

const sendError = (response, status, message) => response.status(status).json({ error: message });
const certificateFileExists = async (filePath) => {
  if (!filePath) return false;
  try { await fs.stat(filePath); return true; } catch { return false; }
};
const safeCertificate = async (row) => ({
  id: row.id,
  course_id: row.course_id,
  student_id: row.student_id,
  certificate_code: row.certificate_code,
  status: row.status,
  issued_at: row.issued_at,
  completed_at: row.completed_at,
  download_available: await certificateFileExists(row.certificate_path),
});
const requireBody = (body, fields) => fields.every((field) => typeof body?.[field] === 'string' && body[field].trim().length > 0);
const publicUser = (user) => ({
  id: user.id,
  username: user.username,
  email: user.email || null,
  role: user.role,
  display_name: user.display_name,
  active: user.active,
  must_change_password: Boolean(
    user.force_password_change ?? user.must_change_password,
  ),
});
const setSessionCookie = (response, user) => {
  const token = jwt.sign(
    { sub: user.id, sessionVersion: user.session_version },
    jwtSecret,
    { expiresIn: '8h' },
  );
  response.cookie('session', token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: cookieSecure,
    maxAge: 8 * 60 * 60 * 1000,
  });
};
const clearSessionCookie = (response) => response.clearCookie('session', {
  httpOnly: true,
  sameSite: 'lax',
  secure: cookieSecure,
});
const auth = async (request, response, next) => {
  if (!jwtSecret) return sendError(response, 500, 'JWT_SECRET não configurado.');
  try {
    const claims = jwt.verify(request.cookies.session, jwtSecret);
    const { rows } = await pool.query(
      'select id, username, email, role, display_name, active, force_password_change, session_version from users where id = $1',
      [claims.sub],
    );
    const user = rows[0];
    if (
      !user?.active ||
      (claims.sessionVersion ?? 0) !== user.session_version
    ) {
      return sendError(response, 401, 'Sessão inválida.');
    }
    request.user = {
      ...publicUser(user),
      sub: user.id,
      session_version: user.session_version,
    };
    const canChangePassword =
      request.path === '/api/auth/password' && request.method === 'POST';
    const canReadSession = request.path === '/api/auth/session';
    if (user.force_password_change && !canChangePassword && !canReadSession) {
      return sendError(
        response,
        428,
        'Altere sua senha inicial para continuar.',
      );
    }
    next();
  } catch { sendError(response, 401, 'Sessão inválida.'); }
};
const role = (...roles) => (request, response, next) => roles.includes(request.user.role) ? next() : sendError(response, 403, 'Acesso negado.');

app.get('/api/health', async (_request, response) => {
  try { await pool.query('select 1'); response.json({ ok: true }); } catch { sendError(response, 503, 'Banco indisponível.'); }
});

app.post('/api/auth/login', async (request, response) => {
  const { username: suppliedUsername, password } = request.body || {};
  const username = normalizeUsername(suppliedUsername);
  if (
    !username ||
    username.length > usernameLoginMaxLength ||
    typeof password !== 'string' ||
    !password ||
    password.length > 200
  ) {
    return sendError(response, 400, 'Usuário e senha obrigatórios.');
  }
  for (const [failureKey, failureValue] of loginFailures) if (failureValue.until <= Date.now()) loginFailures.delete(failureKey);
  const key = username;
  const failure = loginFailures.get(key);
  if (failure && failure.until > Date.now() && failure.count >= loginLimit) return sendError(response, 429, 'Muitas tentativas. Tente novamente mais tarde.');
  const { rows } = await pool.query('select id, username, email, password_hash, role, display_name, active, force_password_change, session_version from users where lower(btrim(username)) = $1', [username]);
  const user = rows[0];
  if (!user || !user.active || !(await bcrypt.compare(password, user.password_hash))) {
    const current = failure?.until > Date.now() ? failure : { count: 0, until: Date.now() + loginWindowMs };
    loginFailures.set(key, { count: current.count + 1, until: current.until });
    return sendError(response, 401, 'Credenciais inválidas.');
  }
  loginFailures.delete(key);
  if (!jwtSecret) return sendError(response, 500, 'JWT_SECRET não configurado.');
  setSessionCookie(response, user);
  response.json({ user: publicUser(user) });
});

app.post('/api/auth/logout', async (request, response, next) => {
  const token = request.cookies.session;
  if (!token) {
    clearSessionCookie(response);
    return response.status(204).end();
  }
  if (!jwtSecret) {
    clearSessionCookie(response);
    return sendError(response, 503, 'Não foi possível validar a sessão no servidor.');
  }

  let claims;
  try {
    claims = jwt.verify(token, jwtSecret);
  } catch (error) {
    clearSessionCookie(response);
    if (
      ['TokenExpiredError', 'JsonWebTokenError', 'NotBeforeError'].includes(
        error.name,
      )
    ) {
      return response.status(204).end();
    }
    return next(error);
  }

  if (!claims || typeof claims !== 'object' || typeof claims.sub !== 'string') {
    clearSessionCookie(response);
    return response.status(204).end();
  }

  try {
    await pool.query(
      `update users
       set session_version = session_version + 1
       where id = $1 and session_version = $2`,
      [claims.sub, claims.sessionVersion ?? 0],
    );
    clearSessionCookie(response);
    return response.status(204).end();
  } catch (error) {
    clearSessionCookie(response);
    return next(error);
  }
});
app.get('/api/auth/session', auth, (request, response) => response.json({ user: publicUser(request.user) }));
app.post('/api/auth/password', auth, async (request, response, next) => {
  const { currentPassword, newPassword } = request.body || {};
  if (
    typeof currentPassword !== 'string' ||
    !currentPassword ||
    !validNewPassword(newPassword)
  ) {
    return sendError(
      response,
      400,
      'A nova senha deve ter ao menos 12 caracteres e até 72 bytes.',
    );
  }
  try {
    const current = (
      await pool.query('select password_hash from users where id = $1', [
        request.user.sub,
      ])
    ).rows[0];
    if (!current || !(await bcrypt.compare(currentPassword, current.password_hash))) {
      return sendError(response, 401, 'Senha atual incorreta.');
    }
    const passwordHash = await bcrypt.hash(newPassword, 12);
    const updated = (
      await pool.query(
        `update users
         set password_hash = $2, force_password_change = false,
             session_version = session_version + 1
         where id = $1 and session_version = $3
         returning id, username, email, role, display_name, active,
                   force_password_change, session_version`,
        [request.user.sub, passwordHash, request.user.session_version],
      )
    ).rows[0];
    if (!updated) return sendError(response, 409, 'A conta foi atualizada. Entre novamente.');
    setSessionCookie(response, updated);
    response.setHeader('Cache-Control', 'no-store');
    response.json({ user: publicUser(updated) });
  } catch (error) {
    next(error);
  }
});

app.post('/api/bootstrap/professor', async (request, response, next) => {
  const { username: suppliedUsername, email: suppliedEmail, password, displayName, secret } = request.body || {};
  const username = validateNewUsername(suppliedUsername);
  const email = normalizeOptionalEmail(suppliedEmail);
  if (!bootstrapSecret || secret !== bootstrapSecret) return sendError(response, 403, 'Bootstrap não autorizado.');
  if (!username || email === undefined || !validNewPassword(password)) return sendError(response, 400, 'Usuário ou senha inválidos.');
  const client = await pool.connect();
  try {
    await client.query('begin');
    await client.query('select pg_advisory_xact_lock(hashtext($1))', ['hikrobot-first-professor']);
    if ((await client.query("select 1 from users where role = 'professor' limit 1")).rowCount) { await client.query('rollback'); return sendError(response, 409, 'Bootstrap já encerrado.'); }
    const hash = await bcrypt.hash(password, 12);
    const user = (await client.query("insert into users (username, email, password_hash, role, display_name, force_password_change) values ($1, $2, $3, 'professor', $4, true) returning id, username, email, role, display_name, active, force_password_change", [username, email, hash, displayName?.trim() || null])).rows[0];
    await client.query('commit');
    response.status(201).json({ user: publicUser(user) });
  } catch (error) { await client.query('rollback'); if (error.code === '23505') return sendError(response, 409, 'Usuário ou e-mail já cadastrado.'); next(error); } finally { client.release(); }
});

const submitQuiz = async (request, response, quizSelector) => {
  const { answers, submissionKey } = request.body || {};
  if (!Array.isArray(answers) || !answers.length || typeof submissionKey !== 'string' || !/^[\w-]{16,128}$/.test(submissionKey)) return sendError(response, 400, 'Respostas e chave de submissão obrigatórias.');
  const client = await pool.connect();
  try {
    await client.query('begin');
    const quiz = (await client.query(`select id, slide_id from quizzes where ${quizSelector.column} = $1`, [request.params[quizSelector.param]])).rows[0];
    if (!quiz) { await client.query('rollback'); return sendError(response, 404, 'Quiz não encontrado.'); }
    if (quiz.slide_id) {
      const gate = await client.query(
        'select 1 from student_progress where student_id = $1 and slide_id = $2 and study_gate_completed = true',
        [request.user.sub, quiz.slide_id],
      );
      if (!gate.rowCount) {
        await client.query('rollback');
        return sendError(response, 403, 'Conclua o Study Gate antes de enviar o quiz.');
      }
    }
    await client.query('select pg_advisory_xact_lock(hashtext($1))', [`quiz-attempt:${request.user.sub}:${quiz.id}`]);
    const questions = (await client.query('select id, position, options, correct_option, technical_theme from quiz_questions where quiz_id = $1 order by position', [quiz.id])).rows;
    const byId = new Map(questions.map((question) => [question.id, question]));
    const normalized = answers.map((answer) => ({ question: answer.questionId ? byId.get(answer.questionId) : questions.find((question) => question.position === answer.position), selectedOption: answer.selectedOption }));
    if (normalized.length !== questions.length || normalized.some((answer) => !answer.question || !Number.isInteger(answer.selectedOption) || answer.selectedOption < 0 || answer.selectedOption >= answer.question.options.length) || new Set(normalized.map((answer) => answer.question.id)).size !== questions.length) { await client.query('rollback'); return sendError(response, 400, 'Respostas inválidas ou incompletas.'); }
    const existing = (await client.query('select id, score, passed, completed_at, attempt_number from quiz_attempts where student_id = $1 and quiz_id = $2 and submission_key = $3', [request.user.sub, quiz.id, submissionKey])).rows[0];
    if (existing) { await client.query('rollback'); return response.json({ result: existing, duplicate: true }); }
    const score = Math.round(normalized.filter((answer) => answer.selectedOption === answer.question.correct_option).length / questions.length * 10000) / 100;
    const attempt = (await client.query('insert into quiz_attempts (quiz_id, student_id, submission_key, score, question_count, attempt_number) values ($1, $2, $3, $4, $5, (select count(*) + 1 from quiz_attempts where student_id = $2 and quiz_id = $1)) returning id, score, passed, completed_at, attempt_number', [quiz.id, request.user.sub, submissionKey, score, questions.length])).rows[0];
    await client.query('insert into quiz_answers (attempt_id, question_id, selected_option, is_correct) select $1, x.question_id, x.selected_option, x.is_correct from jsonb_to_recordset($2::jsonb) as x(question_id uuid, selected_option integer, is_correct boolean)', [attempt.id, JSON.stringify(normalized.map((answer) => ({ question_id: answer.question.id, selected_option: answer.selectedOption, is_correct: answer.selectedOption === answer.question.correct_option })))]);
    await client.query('commit');
    response.status(201).json({ result: attempt });
  } catch (error) { await client.query('rollback'); if (error.code === '23505') return sendError(response, 409, 'Submissão concorrente detectada.'); response.status(500).json({ error: 'Falha ao registrar tentativa.' }); } finally { client.release(); }
};

app.post('/api/quizzes/:quizId/attempts', auth, role('aluno'), (request, response) => submitQuiz(request, response, { column: 'id', param: 'quizId' }));
app.post('/api/quizzes/by-key/:quizKey/attempts', auth, role('aluno'), (request, response) => submitQuiz(request, response, { column: 'stable_key', param: 'quizKey' }));

app.post('/api/admin/users', auth, role('professor'), async (request, response, next) => {
  const { username: suppliedUsername, displayName, classId } = request.body || {};
  const username = validateNewUsername(suppliedUsername);
  const email = normalizeOptionalEmail(request.body?.email);
  if (
    !username ||
    typeof displayName !== 'string' ||
    !displayName.trim() ||
    displayName.trim().length > 200 ||
    !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(classId || '') ||
    email === undefined
  ) {
    return sendError(response, 400, 'Nome, usuário, turma ou e-mail inválidos.');
  }

  const initialPassword = generateInitialPassword();
  const passwordHash = await bcrypt.hash(initialPassword, 12);
  const client = await pool.connect();
  let inTransaction = false;
  try {
    await client.query('begin');
    inTransaction = true;
    const ownedClass = await client.query(
      'select id from classes where id = $1 and professor_id = $2 for share',
      [classId, request.user.sub],
    );
    if (!ownedClass.rowCount) {
      await client.query('rollback');
      inTransaction = false;
      return sendError(response, 404, 'Turma não encontrada.');
    }

    const user = (
      await client.query(
        `insert into users
          (username, email, password_hash, role, display_name, force_password_change)
         values ($1, $2, $3, 'aluno', $4, true)
         returning id, username, email, role, display_name, active,
                   force_password_change`,
        [username, email, passwordHash, displayName.trim()],
      )
    ).rows[0];
    await client.query(
      'insert into class_members (class_id, student_id) values ($1, $2)',
      [classId, user.id],
    );
    await client.query('commit');
    inTransaction = false;
    response.setHeader('Cache-Control', 'no-store');
    response.status(201).json({
      user: publicUser(user),
      initialPassword,
    });
  } catch (error) {
    if (inTransaction) await client.query('rollback');
    if (error.code === '23505') {
      return sendError(response, 409, 'Nome de usuário ou e-mail já cadastrado.');
    }
    next(error);
  } finally {
    client.release();
  }
});

app.patch('/api/admin/users/:userId', auth, role('professor'), async (request, response, next) => {
  const body = request.body || {};
  const sets = [];
  const values = [request.params.userId, request.user.sub];

  if (Object.prototype.hasOwnProperty.call(body, 'displayName')) {
    if (
      typeof body.displayName !== 'string' ||
      !body.displayName.trim() ||
      body.displayName.trim().length > 200
    ) {
      return sendError(response, 400, 'Nome completo inválido.');
    }
    values.push(body.displayName.trim());
    sets.push(`display_name = $${values.length}`);
  }
  if (Object.prototype.hasOwnProperty.call(body, 'username')) {
    const username = validateNewUsername(body.username);
    if (!username) return sendError(response, 400, 'Nome de usuário inválido.');
    values.push(username);
    sets.push(`username = $${values.length}`);
  }
  if (Object.prototype.hasOwnProperty.call(body, 'email')) {
    const email = normalizeOptionalEmail(body.email);
    if (email === undefined) return sendError(response, 400, 'E-mail inválido.');
    values.push(email);
    sets.push(`email = $${values.length}`);
  }
  if (Object.prototype.hasOwnProperty.call(body, 'active')) {
    if (typeof body.active !== 'boolean') return sendError(response, 400, 'Estado da conta inválido.');
    values.push(body.active);
    sets.push(`active = $${values.length}`);
    sets.push('session_version = session_version + 1');
  }
  if (!sets.length) return sendError(response, 400, 'Nenhuma alteração informada.');
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(request.params.userId)) {
    return sendError(response, 404, 'Aluno não encontrado.');
  }

  try {
    const { rows } = await pool.query(
      `update users
       set ${sets.join(', ')}
       where id = $1 and role = 'aluno'
         and exists (
           select 1
           from class_members cm
           join classes c on c.id = cm.class_id
           where cm.student_id = users.id and c.professor_id = $2
         )
       returning id, username, email, role, display_name, active,
                 force_password_change`,
      values,
    );
    if (!rows[0]) return sendError(response, 404, 'Aluno não encontrado.');
    response.json({ user: publicUser(rows[0]) });
  } catch (error) {
    if (error.code === '23505') return sendError(response, 409, 'Nome de usuário ou e-mail já cadastrado.');
    next(error);
  }
});

app.post('/api/admin/users/:userId/reset-password', auth, role('professor'), async (request, response, next) => {
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(request.params.userId)) {
    return sendError(response, 404, 'Aluno não encontrado.');
  }
  try {
    const initialPassword = generateInitialPassword();
    const passwordHash = await bcrypt.hash(initialPassword, 12);
    const { rows } = await pool.query(
      `update users
       set password_hash = $3, force_password_change = true,
           session_version = session_version + 1
       where id = $1 and role = 'aluno'
         and exists (
           select 1
           from class_members cm
           join classes c on c.id = cm.class_id
           where cm.student_id = users.id and c.professor_id = $2
         )
       returning id, username, email, role, display_name, active,
                 force_password_change`,
      [request.params.userId, request.user.sub, passwordHash],
    );
    if (!rows[0]) return sendError(response, 404, 'Aluno não encontrado.');
    response.setHeader('Cache-Control', 'no-store');
    response.json({ user: publicUser(rows[0]), initialPassword });
  } catch (error) {
    next(error);
  }
});
app.post('/api/admin/classes', auth, role('professor'), async (request, response, next) => {
  const { courseId, name } = request.body || {};
  if (
    !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(courseId || '') ||
    typeof name !== 'string' ||
    !name.trim() ||
    name.trim().length > 120
  ) return sendError(response, 400, 'Turma inválida.');
  try { const { rows } = await pool.query('insert into classes (course_id, professor_id, name) values ($1, $2, $3) returning *', [courseId, request.user.sub, name.trim()]); response.status(201).json({ class: rows[0] }); } catch (error) { next(error); }
});
app.post('/api/admin/classes/:classId/members', auth, role('professor'), async (request, response, next) => {
  const { studentId } = request.body || {};
  if (typeof studentId !== 'string') return sendError(response, 400, 'Aluno inválido.');
  try {
    const owned = await pool.query('select 1 from classes where id = $1 and professor_id = $2', [request.params.classId, request.user.sub]);
    if (!owned.rowCount) return sendError(response, 404, 'Turma não encontrada.');
    const student = await pool.query("select 1 from users where id = $1 and role = 'aluno' and active", [studentId]);
    if (!student.rowCount) return sendError(response, 404, 'Aluno não encontrado.');
    const { rows } = await pool.query('insert into class_members (class_id, student_id) values ($1, $2) on conflict do nothing returning *', [request.params.classId, studentId]);
    response.status(201).json({ membership: rows[0] || null });
  } catch (error) { next(error); }
});

app.get('/api/courses/:slug', auth, async (request, response, next) => {
  try { const { rows } = await pool.query('select id, title, slug, description, slide_count from courses where slug = $1', [request.params.slug]); if (!rows[0]) return sendError(response, 404, 'Curso não encontrado.'); response.json(rows[0]); } catch (error) { next(error); }
});
app.get('/api/courses/:courseId/slides/:slideNumber', auth, async (request, response, next) => {
  try { const { rows } = await pool.query('select id, course_id, slide_number, title, technical_theme from slides where course_id = $1 and slide_number = $2', [request.params.courseId, request.params.slideNumber]); if (!rows[0]) return sendError(response, 404, 'Slide não encontrado.'); response.json(rows[0]); } catch (error) { next(error); }
});
app.get('/api/students/:studentId/progress', auth, role('aluno'), async (request, response, next) => {
  if (request.params.studentId !== request.user.sub) return sendError(response, 403, 'Acesso negado.');
  try { const { rows } = await pool.query('select p.*, row_to_json(s) as slides from student_progress p join slides s on s.id = p.slide_id where p.student_id = $1 and ($2::uuid is null or s.course_id = $2) order by s.slide_number', [request.user.sub, request.query.courseId || null]); response.json(rows); } catch (error) { next(error); }
});
app.post('/api/progress', auth, role('aluno'), async (request, response, next) => {
  const { studentId, slideId, studyGateCompleted } = request.body || {};
  if (studentId !== request.user.sub || typeof slideId !== 'string' || typeof studyGateCompleted !== 'boolean') return sendError(response, 400, 'Progresso inválido.');
  try { const { rows } = await pool.query('insert into student_progress (student_id, slide_id, study_gate_completed, completed_at, last_activity_at) values ($1, $2, $3, case when $3 then now() else null end, now()) on conflict (student_id, slide_id) do update set study_gate_completed = excluded.study_gate_completed, completed_at = case when excluded.study_gate_completed then coalesce(student_progress.completed_at, now()) else student_progress.completed_at end, last_activity_at = now() returning *', [studentId, slideId, studyGateCompleted]); response.json(rows[0]); } catch (error) { next(error); }
});
app.get('/api/students/:studentId/attempts', auth, role('aluno'), async (request, response, next) => {
  if (request.params.studentId !== request.user.sub) return sendError(response, 403, 'Acesso negado.');
  try { const { rows } = await pool.query('select a.*, row_to_json(q) as quizzes from quiz_attempts a join quizzes q on q.id = a.quiz_id where a.student_id = $1 and ($2::uuid is null or a.quiz_id = $2) order by a.completed_at desc', [request.user.sub, request.query.quizId || null]); response.json(rows); } catch (error) { next(error); }
});

app.post('/api/courses/:courseId/certificate', auth, role('aluno'), async (request, response, next) => {
  try {
    const courseId = request.params.courseId;
    const studentId = request.user.sub;
    const progress = (await pool.query('select count(*) filter (where p.study_gate_completed)::int as completed, c.slide_count from student_progress p join slides s on s.id = p.slide_id join courses c on c.id = s.course_id where p.student_id = $1 and c.id = $2 group by c.slide_count', [studentId, courseId])).rows[0];
    const scores = (await pool.query('select a.score from quiz_attempts a join quizzes q on q.id = a.quiz_id where a.student_id = $1 and q.course_id = $2', [studentId, courseId])).rows;
    const final = (await pool.query('select a.passed from quiz_attempts a join quizzes q on q.id = a.quiz_id where a.student_id = $1 and q.course_id = $2 and q.final_quiz order by a.completed_at desc, a.id desc limit 1', [studentId, courseId])).rows[0];
    const average = scores.length ? scores.reduce((sum, item) => sum + Number(item.score), 0) / scores.length : 0;
    if (!progress || progress.completed < progress.slide_count || !scores.length || average < 70 || !final?.passed) return sendError(response, 422, 'Requisitos do certificado não atendidos.');
    const client = await pool.connect();
    try {
      await client.query('begin');
      await client.query('select pg_advisory_xact_lock(hashtext($1))', [`certificate:${courseId}:${studentId}`]);
      const existing = (await client.query('select * from certificates where course_id = $1 and student_id = $2', [courseId, studentId])).rows[0];
      if (existing) {
        await client.query('commit');
        return response.json({ certificate: await safeCertificate(existing), duplicate: true });
      }
      await fs.mkdir(certificateDir, { recursive: true });
      const code = `HIK-${crypto.randomBytes(6).toString('hex').toUpperCase()}`;
      const filePath = path.join(certificateDir, `${code}.pdf`);
      const student = (await client.query('select display_name, username from users where id = $1', [studentId])).rows[0];
      const course = (await client.query('select title from courses where id = $1', [courseId])).rows[0];
      const escapePdf = (value) => String(value || '').replaceAll('\\', '\\\\').replaceAll('(', '\\(').replaceAll(')', '\\)');
      const content = `BT /F1 22 Tf 100 700 Td (CERTIFICADO DE CONCLUSAO) Tj /F1 14 Tf 0 -60 Td (Aluno: ${escapePdf(student.display_name || student.email)}) Tj 0 -30 Td (Curso: ${escapePdf(course.title)}) Tj 0 -30 Td (Codigo: ${code}) Tj 0 -30 Td (Data: ${new Date().toLocaleDateString('pt-BR')}) Tj ET`;
      const objects = [
        '<< /Type /Catalog /Pages 2 0 R >>',
        '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
        '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
        '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
        `<< /Length ${Buffer.byteLength(content, 'ascii')} >>\nstream\n${content}\nendstream`
      ];
      let pdf = '%PDF-1.4\n';
      const offsets = [0];
      for (let index = 0; index < objects.length; index += 1) {
        offsets.push(Buffer.byteLength(pdf, 'ascii'));
        pdf += `${index + 1} 0 obj\n${objects[index]}\nendobj\n`;
      }
      const xrefOffset = Buffer.byteLength(pdf, 'ascii');
      pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
      pdf += offsets.slice(1).map((offset) => `${String(offset).padStart(10, '0')} 00000 n \n`).join('');
      pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;
      await fs.writeFile(filePath, pdf, 'ascii');
      let certificate;
      try {
        certificate = {
          ...(await client.query('insert into certificates (course_id, student_id, certificate_code, status, issued_at, completed_at, certificate_path) values ($1, $2, $3, \'issued\', now(), now(), $4) returning id, course_id, student_id, certificate_code, status, issued_at, completed_at', [courseId, studentId, code, filePath])).rows[0],
          download_available: true,
        };
      } catch (error) {
        await fs.unlink(filePath).catch(() => { });
        throw error;
      }
      await client.query('commit');
      response.status(201).json({ certificate });
    } catch (error) { await client.query('rollback'); throw error; } finally { client.release(); }
  } catch (error) { next(error); }
});
app.get('/api/certificates/:certificateId/download', auth, async (request, response, next) => {
  try {
    const certificate = (await pool.query('select * from certificates where id = $1 and status = \'issued\'', [request.params.certificateId])).rows[0];
    if (!certificate) return sendError(response, 403, 'Acesso negado.');
    if (request.user.role === 'aluno' && certificate.student_id !== request.user.sub) return sendError(response, 403, 'Acesso negado.');
    if (request.user.role === 'professor') {
      const authorized = await pool.query(
        'select 1 from class_members cm join classes c on c.id = cm.class_id where cm.student_id = $1 and c.professor_id = $2 and c.course_id = $3 limit 1',
        [certificate.student_id, request.user.sub, certificate.course_id],
      );
      if (!authorized.rowCount) return sendError(response, 403, 'Acesso negado.');
    } else if (request.user.role !== 'aluno') {
      return sendError(response, 403, 'Acesso negado.');
    }
    if (!(await fs.stat(certificate.certificate_path).catch(() => null))) return sendError(response, 404, 'Arquivo não encontrado.');
    response.download(certificate.certificate_path, `${certificate.certificate_code}.pdf`);
  } catch (error) { next(error); }
});

app.get('/api/professors/:professorId/dashboard', auth, role('professor'), async (request, response, next) => {
  if (request.params.professorId !== request.user.sub) return sendError(response, 403, 'Acesso negado.');
  try {
    const courseId = request.query.courseId;
    const classes = (await pool.query('select id, name, course_id from classes where professor_id = $1 and ($2::uuid is null or course_id = $2)', [request.user.sub, courseId || null])).rows;
    const members = (await pool.query(
      `select cm.class_id, cm.student_id,
              json_build_object(
                'username', u.username,
                'email', u.email,
                'role', u.role,
                'display_name', u.display_name,
                'active', u.active,
                'force_password_change', u.force_password_change
              ) as profiles
       from class_members cm
       join classes c on c.id = cm.class_id
       join users u on u.id = cm.student_id
       where c.professor_id = $1
         and ($2::uuid is null or c.course_id = $2)`,
      [request.user.sub, courseId || null],
    )).rows;
    const studentIds = members.map((item) => item.student_id);
    const progress = studentIds.length ? (await pool.query('select p.*, row_to_json(s) as slides from student_progress p join slides s on s.id = p.slide_id where p.student_id = any($1::uuid[]) and ($2::uuid is null or s.course_id = $2)', [studentIds, courseId || null])).rows : [];
    const attempts = studentIds.length ? (await pool.query('select a.*, row_to_json(q) as quizzes from quiz_attempts a join quizzes q on q.id = a.quiz_id where a.student_id = any($1::uuid[]) and ($2::uuid is null or q.course_id = $2)', [studentIds, courseId || null])).rows : [];
    const answers = studentIds.length ? (await pool.query('select qa.* from quiz_answers qa join quiz_attempts a on a.id = qa.attempt_id where a.student_id = any($1::uuid[])', [studentIds])).rows : [];
    const questions = (await pool.query('select qq.id, qq.prompt, qq.technical_theme from quiz_questions qq join quizzes q on q.id = qq.quiz_id where ($1::uuid is null or q.course_id = $1)', [courseId || null])).rows;
    const certificatesRaw = studentIds.length ? (await pool.query('select id, course_id, student_id, certificate_code, status, issued_at, completed_at, certificate_path from certificates where student_id = any($1::uuid[]) and ($2::uuid is null or course_id = $2)', [studentIds, courseId || null])).rows : [];
    const certificates = await Promise.all(certificatesRaw.map(safeCertificate));
    response.json({ classes, members, progress, attempts, answers, questions, certificates });
  } catch (error) { next(error); }
});

app.get('/api/students/:studentId/dashboard', auth, role('aluno'), async (request, response, next) => {
  if (request.params.studentId !== request.user.sub) return sendError(response, 403, 'Acesso negado.');
  try {
    const course = (await pool.query('select * from courses where id = $1', [request.query.courseId])).rows[0];
    const slides = (await pool.query('select id, course_id, slide_number, title from slides where course_id = $1 order by slide_number', [request.query.courseId])).rows;
    const progress = (await pool.query('select p.*, row_to_json(s) as slides from student_progress p join slides s on s.id = p.slide_id where p.student_id = $1 and s.course_id = $2 order by p.last_activity_at desc', [request.user.sub, request.query.courseId])).rows;
    const attempts = (await pool.query('select a.*, row_to_json(q) as quizzes from quiz_attempts a join quizzes q on q.id = a.quiz_id where a.student_id = $1 and q.course_id = $2 order by a.completed_at desc, a.id desc', [request.user.sub, request.query.courseId])).rows;
    const answers = (await pool.query('select qa.* from quiz_answers qa join quiz_attempts a on a.id = qa.attempt_id where a.student_id = $1', [request.user.sub])).rows;
    const questions = (await pool.query('select qq.id, qq.prompt, qq.technical_theme from quiz_questions qq join quizzes q on q.id = qq.quiz_id where q.course_id = $1', [request.query.courseId])).rows;
    const certificatesRaw = (await pool.query('select id, course_id, student_id, certificate_code, status, issued_at, completed_at, certificate_path from certificates where student_id = $1 and course_id = $2', [request.user.sub, request.query.courseId])).rows;
    const certificates = await Promise.all(certificatesRaw.map(safeCertificate));
    response.json({ course, slides, progress, attempts, answers, questions, certificates });
  } catch (error) { next(error); }
});

app.use((error, _request, response, _next) => { console.error('API error:', error.message); response.status(500).json({ error: 'Erro interno.' }); });

const start = async () => {
  const waitForDatabase = async (attempt = 1) => {
    try {
      await pool.query('select 1');
    } catch (error) {
      if (attempt >= 30) throw error;
      console.warn(`Banco indisponível. Nova tentativa ${attempt}/30.`);
      await new Promise((resolve) => setTimeout(resolve, 1000));
      return waitForDatabase(attempt + 1);
    }
  };
  await waitForDatabase();
  const server = app.listen(port, '0.0.0.0', () => console.log(`API ouvindo em 0.0.0.0:${port}`));
  const shutdown = (signal) => {
    console.log(`Sinal ${signal} recebido; encerrando a API.`);
    server.close(async (serverError) => {
      if (serverError) {
        console.error('Falha ao encerrar o servidor HTTP:', serverError.message);
        process.exitCode = 1;
      }
      try {
        await pool.end();
      } catch (poolError) {
        console.error('Falha ao encerrar o pool do PostgreSQL:', poolError.message);
        process.exitCode = 1;
      }
    });
  };
  process.once('SIGTERM', () => shutdown('SIGTERM'));
  process.once('SIGINT', () => shutdown('SIGINT'));
};
start().catch((error) => { console.error('API startup failed:', error.message); process.exitCode = 1; });
