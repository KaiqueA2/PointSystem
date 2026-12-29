-- Real, idempotent quiz seed. Run only in trusted Supabase SQL/admin context.
-- Course must already exist with slug = hikrobot-a2 and slides 2..28.
-- No migration or seed execution performed by this change.

with course as (select id from public.courses where slug = 'hikrobot-a2'),
quiz_source(slide_number, prompt, options, correct_option, technical_theme, final_quiz) as (values
  (2, 'Qual é o foco?', 
  '["Visão industrial", 
  "Planilhas"]'::jsonb, 0, 
  'Introdução à visão industrial', false),

  (3, 'Qual etapa deve ser validada primeiro?', 
  '["Aquisição e imagem", 
  "Comunicação"]'::jsonb, 0, 
  'Visão computacional', false),

  (4, 'Qual família captura imagens?',
   '["Câmeras", "Controladores"]'::jsonb, 0, 
   'Famílias Hikrobot', false),

  (5, 'O que representa um operador?',
   '["Bloco de processamento", 
   "Elemento decorativo"]'::jsonb, 0, 
   'VisionMaster', false),

  (6, 'Qual operador recebe saída de A?', 
  '["Operador B", "Operador C"]'::jsonb, 0, 'Arquitetura de fluxo', false),
  (7, 'Onde estão os parâmetros?', '["Painel de parâmetros", "Catálogo"]'::jsonb, 0, 'Interface principal', false),
  (8, 'Imagem escura: o que investigar?', '["Exposição e iluminação", "Nome do arquivo"]'::jsonb, 0, 'Aquisição e configuração de câmera', false),
  (9, 'Qual é o papel da localização?', '["Encontrar a referência", "Substituir iluminação"]'::jsonb, 0, 'Localização e correção de posição', false),
  (10, 'O que orienta a escolha da ferramenta?', '["Requisito da aplicação", "Cor da interface"]'::jsonb, 0, 'Ferramentas de medição', false),
  (11, 'Qual ? o foco?', '["Configura??o correta", "A??o irrelevante"]'::jsonb, 0, 'Reconhecimento', false),
  (12, 'Qual o foco?', '["Configuração correta", "Ação irrelevante"]'::jsonb, 0, 'Presença, cor e defeitos', false),
  (13, 'O que o julgamento combina?', '["Critérios configurados", "Tamanho da tela"]'::jsonb, 0, 'Lógica de julgamento OK/NG', false),
  (14, 'Qual ? o foco?', '["Configura??o correta", "A??o irrelevante"]'::jsonb, 0, 'Comunicação e scripts', false),
  (15, 'Qual ? o foco?', '["Configura??o correta", "A??o irrelevante"]'::jsonb, 0, 'Visão geral do SCMVS', false),
  (16, 'Quais dados devem ser conferidos no sensor encontrado?', '["IP, modelo e firmware", "Somente a posição do card"]'::jsonb, 0, 'Conexão e descoberta de sensores', false),
  (17, 'Qual a??o ? correta?', '["Seguir procedimento", "Ignorar documenta??o"]'::jsonb, 0, 'Ativação, perfis e login', false),
  (18, 'Qual sequ?ncia est? correta?', '["Fluxo em ordem", "Fluxo invertido"]'::jsonb, 0, 'Criação de esquema', false),
  (19, 'Qual ? o foco?', '["Configura??o correta", "A??o irrelevante"]'::jsonb, 0, 'Câmera, trigger e iluminação', false),
  (20, 'Qual finalidade do Fixture?', '["Acompanhar posição da peça", "Alterar câmera"]'::jsonb, 0, 'Imagem-base e Fixture', false),
  (21, 'Qual a??o ? correta?', '["Seguir procedimento", "Ignorar documenta??o"]'::jsonb, 0, 'Ferramentas de inspeção', false),
  (22, 'Qual sequ?ncia est? correta?', '["Fluxo em ordem", "Fluxo invertido"]'::jsonb, 0, 'I/O e comunicação', false),
  (23, 'Qual a??o ? correta?', '["Seguir procedimento", "Ignorar documenta??o"]'::jsonb, 0, 'Monitoramento, logs e backup', false),
  (24, 'Qual a??o ? correta?', '["Seguir procedimento", "Ignorar documenta??o"]'::jsonb, 0, 'Calibração e ajustes', false),
  (25, 'Qual sequ?ncia est? correta?', '["Fluxo em ordem", "Fluxo invertido"]'::jsonb, 0, 'Handshake com PLC', false),
  (26, 'Qual a??o ? correta?', '["Seguir procedimento", "Ignorar documenta??o"]'::jsonb, 0, 'Diagnóstico de falhas', false),
  (27, 'Qual a??o ? correta?', '["Seguir procedimento", "Ignorar documenta??o"]'::jsonb, 0, 'Manutenção preventiva', false),
  (28, 'Qual a??o ? correta?', '["Seguir procedimento", "Ignorar documenta??o"]'::jsonb, 0, 'Encerramento e referências', true)
), upsert_quizzes as (
  insert into public.quizzes (course_id, slide_id, title, final_quiz, stable_key)
  select c.id, s.id, 'Quiz slide ' || q.slide_number, q.final_quiz, 'hikrobot-slide-' || q.slide_number
  from course c join quiz_source q on true join public.slides s on s.course_id = c.id and s.slide_number = q.slide_number
  on conflict (stable_key) do update set slide_id = excluded.slide_id, title = excluded.title, final_quiz = excluded.final_quiz
  returning id, stable_key
)
insert into public.quiz_questions (quiz_id, prompt, technical_theme, position, options, correct_option, stable_key)
select q.id, source.prompt, source.technical_theme, 1, source.options, source.correct_option, source.stable_key || '-question-1'
from upsert_quizzes q join quiz_source source on source.slide_number = substring(q.stable_key from '[0-9]+$')::integer
on conflict (stable_key) do update set quiz_id = excluded.quiz_id, prompt = excluded.prompt, technical_theme = excluded.technical_theme, position = excluded.position, options = excluded.options, correct_option = excluded.correct_option;
