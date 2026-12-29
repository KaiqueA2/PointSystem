insert into courses (title, slug, description, slide_count)
values ('Hikrobot A2 Vision Experts', 'hikrobot-a2', 'Treinamento de visão industrial, VisionMaster e SCMVS.', 28)
on conflict (slug) do update set title = excluded.title, description = excluded.description, slide_count = excluded.slide_count;

insert into slides (course_id, slide_number, title, technical_theme)
select c.id, source.slide_number, source.title, source.technical_theme
from courses c
cross join (values
  (1, 'Capa', 'Introdução'),
  (2, 'Introdução aos sistemas de visão Hikrobot', 'Introdução à visão industrial'),
  (3, 'Visão computacional', 'Visão computacional'),
  (4, 'Famílias Hikrobot', 'Famílias Hikrobot'),
  (5, 'VisionMaster', 'VisionMaster'),
  (6, 'Arquitetura de fluxo', 'Arquitetura de fluxo'),
  (7, 'Interface principal', 'Interface principal'),
  (8, 'Aquisição e configuração de câmera', 'Aquisição e configuração de câmera'),
  (9, 'Localização e correção de posição', 'Localização e correção de posição'),
  (10, 'Ferramentas de medição', 'Ferramentas de medição'),
  (11, 'Reconhecimento', 'Reconhecimento'),
  (12, 'Presença, cor e defeitos', 'Presença, cor e defeitos'),
  (13, 'Lógica de julgamento OK/NG', 'Lógica de julgamento OK/NG'),
  (14, 'Comunicação e scripts', 'Comunicação e scripts'),
  (15, 'Visão geral do SCMVS', 'Visão geral do SCMVS'),
  (16, 'Conexão e descoberta de sensores', 'Conexão e descoberta de sensores'),
  (17, 'Ativação, perfis e login', 'Ativação, perfis e login'),
  (18, 'Criação de esquema', 'Criação de esquema'),
  (19, 'Câmera, trigger e iluminação', 'Câmera, trigger e iluminação'),
  (20, 'Imagem-base e Fixture', 'Imagem-base e Fixture'),
  (21, 'Ferramentas de inspeção', 'Ferramentas de inspeção'),
  (22, 'I/O e comunicação', 'I/O e comunicação'),
  (23, 'Monitoramento, logs e backup', 'Monitoramento, logs e backup'),
  (24, 'Calibração e ajustes', 'Calibração e ajustes'),
  (25, 'Handshake com PLC', 'Handshake com PLC'),
  (26, 'Diagnóstico de falhas', 'Diagnóstico de falhas'),
  (27, 'Manutenção preventiva', 'Manutenção preventiva'),
  (28, 'Encerramento e referências', 'Encerramento e referências')
) as source(slide_number, title, technical_theme)
where c.slug = 'hikrobot-a2'
on conflict (course_id, slide_number) do update set title = excluded.title, technical_theme = excluded.technical_theme;

insert into quizzes (course_id, slide_id, title, final_quiz, stable_key)
select c.id, s.id, 'Quiz slide ' || s.slide_number, s.slide_number = 28, 'hikrobot-slide-' || s.slide_number
from courses c join slides s on s.course_id = c.id
where c.slug = 'hikrobot-a2' and s.slide_number between 2 and 28
on conflict (stable_key) do update set slide_id = excluded.slide_id, final_quiz = excluded.final_quiz;
