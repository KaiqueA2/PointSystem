import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type' };
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

const allowedOrigin = Deno.env.get('APP_ORIGIN');
if (allowedOrigin) cors['Access-Control-Allow-Origin'] = allowedOrigin;
const escapePdf = (value: string) => value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^\x20-\x7E]/g, '?').replace(/[()\\]/g, '\\$&');
const createPdf = (lines: string[]) => {
    const content = lines.map((line, index) => `BT /F1 ${index === 0 ? 24 : 13} Tf 72 ${680 - index * 42} Td (${escapePdf(line)}) Tj ET`).join('\\n');
    const objects = ['<< /Type /Catalog /Pages 2 0 R >>', '<< /Type /Pages /Kids [3 0 R] /Count 1 >>', '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 5 0 R >> >> /Contents 4 0 R >>', `<< /Length ${content.length} >>\\nstream\\n${content}\\nendstream`, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>'];
    let pdf = '%PDF-1.4\\n'; const offsets = [0];
    objects.forEach((object, index) => { offsets[index + 1] = pdf.length; pdf += `${index + 1} 0 obj\\n${object}\\nendobj\\n`; });
    const xref = pdf.length; pdf += `xref\\n0 ${objects.length + 1}\\n0000000000 65535 f \\n${offsets.slice(1).map((offset) => `${String(offset).padStart(10, '0')} 00000 n `).join('\\n')}\\ntrailer\\n<< /Size ${objects.length + 1} /Root 1 0 R >>\\nstartxref\\n${xref}\\n%%EOF`;
    return new TextEncoder().encode(pdf);
};

Deno.serve(async (request) => {
    if (request.method === 'OPTIONS') return new Response('ok', { headers: cors });
    try {
        const url = Deno.env.get('SUPABASE_URL');
        const anonKey = Deno.env.get('SUPABASE_ANON_KEY');
        const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');

        if (!url || !anonKey || !serviceKey) return json({ error: 'Configuração da função incompleta.' }, 500);

        const authHeader = request.headers.get('Authorization');
        if (!authHeader) return json({ error: 'Autenticação necessária.' }, 401);

        const userClient = createClient(url, anonKey, { global: { headers: { Authorization: authHeader } } });

        const { data: { user }, error: userError } = await userClient.auth.getUser();
        if (userError || !user) return json({ error: 'Sessão inválida.' }, 401);

        const admin = createClient(url, serviceKey);

        const body = await request.json();

        if (body.action === 'download') {
            const { data: certificate } = await admin.from('certificates').select('id, student_id, course_id, certificate_url, status').eq('id', body.certificateId).maybeSingle();
            if (!certificate || certificate.status !== 'issued' || !certificate.certificate_url) return json({ error: 'Certificado não disponível.' }, 404);
            let allowed = certificate.student_id === user.id;
            if (!allowed) { const { data: profile } = await admin.from('profiles').select('role').eq('id', user.id).maybeSingle(); if (profile?.role === 'professor') { const { data: member } = await admin.from('class_members').select('class_id, classes!inner(course_id, professor_id)').eq('student_id', certificate.student_id).eq('classes.course_id', certificate.course_id).eq('classes.professor_id', user.id).maybeSingle(); allowed = Boolean(member); } }
            if (!allowed) return json({ error: 'Acesso negado.' }, 403);
            const { data: signed, error: signError } = await admin.storage.from('certificates').createSignedUrl(certificate.certificate_url, 600); if (signError) return json({ error: 'Não foi possível preparar download.' }, 500);
            return json({ signedUrl: signed.signedUrl, expiresIn: 600 });
        }
        const { courseId } = body; if (!courseId) return json({ error: 'courseId obrigatório.' }, 400);
        const { data: existing } = await admin.from('certificates').select('*').eq('course_id', courseId).eq('student_id', user.id).maybeSingle(); if (existing) return json({ certificate: existing });
        const { data: course, error: courseError } = await admin.from('courses').select('id, slide_count').eq('id', courseId).single(); if (courseError || !course) return json({ error: 'Curso não encontrado.' }, 404);
        const { data: profile } = await admin.from('profiles').select('display_name, email').eq('id', user.id).single();
        const { data: slides, error: slidesError } = await admin.from('slides').select('id').eq('course_id', courseId); const slideIds = (slides || []).map((slide) => slide.id);
        const { data: progress, error: progressError } = slideIds.length ? await admin.from('student_progress').select('slide_id, study_gate_completed').eq('student_id', user.id).in('slide_id', slideIds) : { data: [], error: null };
        const { data: attempts, error: attemptsError } = await admin.from('quiz_attempts').select('score, passed, quizzes!inner(final_quiz)').eq('student_id', user.id).eq('quizzes.course_id', courseId);
        if (slidesError || progressError || attemptsError) return json({ error: 'Não foi possível validar requisitos.' }, 500);
        const allSlidesDone = slides?.length === 28 && progress?.length === 28 && progress.every((item) => item.study_gate_completed); const average = attempts?.length ? attempts.reduce((sum, item) => sum + Number(item.score), 0) / attempts.length : 0; const finalQuizDone = attempts?.some((item) => item.quizzes?.final_quiz && item.passed) || false;
        if (!allSlidesDone || average < 70 || !finalQuizDone) return json({ eligible: false, requirements: { allSlidesDone, average, finalQuizDone } }, 422);
        const certificateId = crypto.randomUUID(); const code = `HIK-${crypto.randomUUID().replaceAll('-', '').slice(0, 12).toUpperCase()}`; const path = `${user.id}/${certificateId}.pdf`; const completedAt = new Date().toISOString();
        const pdf = createPdf(['HIKROBOT A2 VISION EXPERTS', 'Certificado de conclusão', `Aluno: ${profile?.display_name || profile?.email || user.email || user.id}`, 'Curso: Hikrobot A2 Vision Experts', `Data de conclusão: ${completedAt.slice(0, 10)}`, `Código de validação: ${code}`]);
        const { error: uploadError } = await admin.storage.from('certificates').upload(path, pdf, { contentType: 'application/pdf', cacheControl: '3600', upsert: false }); if (uploadError) return json({ error: 'Falha ao armazenar PDF.' }, 500);
        const { data: certificate, error: insertError } = await admin.from('certificates').insert({ id: certificateId, course_id: courseId, student_id: user.id, certificate_code: code, status: 'issued', issued_at: completedAt, completed_at: completedAt, certificate_url: path }).select().single();
        if (insertError) { await admin.storage.from('certificates').remove([path]); return insertError.code === '23505' ? json({ error: 'Certificado já emitido.' }, 409) : json({ error: insertError.message }, 500); }
        return json({ certificate });
    } catch (error) { return json({ error: error instanceof Error ? error.message : 'Erro interno.' }, 500); }
});
