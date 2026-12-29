import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type' };
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

Deno.serve(async (request) => {
  if (request.method === 'OPTIONS') return new Response('ok', { headers: cors });
  try {
    const url = Deno.env.get('SUPABASE_URL');
    const anonKey = Deno.env.get('SUPABASE_ANON_KEY');
    const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    const authorization = request.headers.get('Authorization');
    if (!url || !anonKey || !serviceKey || !authorization) return json({ error: 'Configuração ou autenticação ausente.' }, 401);
    const userClient = createClient(url, anonKey, { global: { headers: { Authorization: authorization } } });
    const { data: { user }, error: userError } = await userClient.auth.getUser();
    if (userError || !user) return json({ error: 'Sessão inválida.' }, 401);
    const admin = createClient(url, serviceKey);
    const { quizId, quizKey, answers, submissionKey } = await request.json();
    if ((!quizId && !quizKey) || !Array.isArray(answers) || !answers.length || typeof submissionKey !== 'string' || !/^[\w-]{16,128}$/.test(submissionKey)) return json({ error: 'Quiz, respostas e chave de submissão são obrigatórios.' }, 400);
    const quizQuery = quizId ? admin.from('quizzes').select('id').eq('id', quizId).single() : admin.from('quizzes').select('id').eq('stable_key', quizKey).single();
    const { data: quiz, error: quizError } = await quizQuery;
    if (quizError || !quiz) return json({ error: 'Quiz não encontrado.' }, 404);
    const resolvedQuizId = quiz.id;
    const { data: questions, error: questionError } = await admin.from('quiz_questions').select('id, correct_option, technical_theme, explanation, position').eq('quiz_id', resolvedQuizId).order('position');
    if (questionError || !questions?.length) return json({ error: 'Quiz não encontrado.' }, 404);
    const submitted = new Map(answers.map((answer: { questionId?: string; position?: number; selectedOption: number }) => [answer.questionId || questions.find((question) => question.position === answer.position)?.id, answer.selectedOption] as const).filter(([id]) => id));
    if (submitted.size !== answers.length || submitted.size !== questions.length || questions.some((question) => !submitted.has(question.id))) return json({ error: 'Respostas incompletas ou duplicadas.' }, 400);
    if (questions.some((question) => !Number.isInteger(submitted.get(question.id)) || submitted.get(question.id) < 0 || submitted.get(question.id) >= (Array.isArray(question.options) ? question.options.length : 0))) return json({ error: 'Alternativa inválida.' }, 400);
    const { data: previous } = await admin.from('quiz_attempts').select('id, score, passed, completed_at, question_count, attempt_number').eq('student_id', user.id).eq('quiz_id', resolvedQuizId).eq('submission_key', submissionKey).maybeSingle();
    if (previous) return json({ result: previous, duplicate: true });
    const { count } = await admin.from('quiz_attempts').select('id', { count: 'exact', head: true }).eq('student_id', user.id).eq('quiz_id', resolvedQuizId);
    const attemptNumber = (count || 0) + 1;
    const score = Math.round((questions.filter((question) => submitted.get(question.id) === question.correct_option).length / questions.length) * 10000) / 100;
    const { data: attempt, error: attemptError } = await admin.from('quiz_attempts').insert({ quiz_id: resolvedQuizId, student_id: user.id, submission_key: submissionKey, score, question_count: questions.length, attempt_number: attemptNumber }).select('id, score, passed, completed_at, question_count, attempt_number').single();
    if (attemptError) {
      if (attemptError.code === '23505') {
        const { data: concurrent } = await admin.from('quiz_attempts').select('id, score, passed, completed_at, question_count, attempt_number').eq('student_id', user.id).eq('quiz_id', resolvedQuizId).eq('submission_key', submissionKey).single();
        if (concurrent) return json({ result: concurrent, duplicate: true });
      }
      return json({ error: attemptError.message }, 500);
    }
    const answerRows = questions.map((question) => ({ attempt_id: attempt.id, question_id: question.id, selected_option: submitted.get(question.id), is_correct: submitted.get(question.id) === question.correct_option }));
    const { error: answerError } = await admin.from('quiz_answers').insert(answerRows);
    if (answerError) { await admin.from('quiz_attempts').delete().eq('id', attempt.id); return json({ error: 'Falha ao registrar respostas.' }, 500); }
    return json({ result: { ...attempt, wrongQuestionIds: answerRows.filter((answer) => !answer.is_correct).map((answer) => answer.question_id), themes: questions.filter((question) => submitted.get(question.id) !== question.correct_option).map((question) => question.technical_theme).filter(Boolean) } });
  } catch (error) { return json({ error: error instanceof Error ? error.message : 'Erro interno.' }, 500); }
});
