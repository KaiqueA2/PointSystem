insert into quiz_questions (quiz_id, prompt, technical_theme, position, options, correct_option, stable_key)
select q.id, s.prompt, s.theme, 1, s.options::jsonb, 0, 'hikrobot-slide-' || s.slide_number || '-question-1'
from quizzes q join (values
(2,'Qual é o foco?','Introdução à visão industrial','["Visão industrial","Planilhas"]'),
(3,'Qual etapa deve ser validada primeiro?','Visão computacional','["Aquisição e imagem","Comunicação"]'),
(4,'Qual família captura imagens?','Famílias Hikrobot','["Câmeras","Controladores"]'),
(5,'O que representa um operador?','VisionMaster','["Bloco de processamento","Elemento decorativo"]'),
(6,'Qual operador recebe saída de A?','Arquitetura de fluxo','["Operador B","Operador C"]'),
(7,'Onde estão os parâmetros?','Interface principal','["Painel de parâmetros","Catálogo"]'),
(8,'Imagem escura: o que investigar?','Aquisição e configuração de câmera','["Exposição e iluminação","Nome do arquivo"]'),
(9,'Qual é o papel da localização?','Localização e correção de posição','["Encontrar a referência","Substituir iluminação"]'),
(10,'O que orienta a escolha da ferramenta?','Ferramentas de medição','["Requisito da aplicação","Cor da interface"]'),
(11,'Qual ? o foco?','Reconhecimento','["Configura??o correta","A??o irrelevante"]'),
(12,'Qual o foco?','Presença, cor e defeitos','["Configuração correta","Ação irrelevante"]'),
(13,'O que o julgamento combina?','Lógica de julgamento OK/NG','["Critérios configurados","Tamanho da tela"]'),
(14,'Qual ? o foco?','Comunicação e scripts','["Configura??o correta","A??o irrelevante"]'),
(15,'Qual ? o foco?','Visão geral do SCMVS','["Configura??o correta","A??o irrelevante"]'),
(16,'Quais dados devem ser conferidos no sensor encontrado?','Conexão e descoberta de sensores','["IP, modelo e firmware","Somente a posição do card"]'),
(17,'Qual a??o ? correta?','Ativação, perfis e login','["Seguir procedimento","Ignorar documenta??o"]'),
(18,'Qual sequ?ncia est? correta?','Criação de esquema','["Fluxo em ordem","Fluxo invertido"]'),
(19,'Qual ? o foco?','Câmera, trigger e iluminação','["Configura??o correta","A??o irrelevante"]'),
(20,'Qual finalidade do Fixture?','Imagem-base e Fixture','["Acompanhar posição da peça","Alterar câmera"]'),
(21,'Qual a??o ? correta?','Ferramentas de inspeção','["Seguir procedimento","Ignorar documenta??o"]'),
(22,'Qual sequ?ncia est? correta?','I/O e comunicação','["Fluxo em ordem","Fluxo invertido"]'),
(23,'Qual a??o ? correta?','Monitoramento, logs e backup','["Seguir procedimento","Ignorar documenta??o"]'),
(24,'Qual a??o ? correta?','Calibração e ajustes','["Seguir procedimento","Ignorar documenta??o"]'),
(25,'Qual sequ?ncia est? correta?','Handshake com PLC','["Fluxo em ordem","Fluxo invertido"]'),
(26,'Qual a??o ? correta?','Diagnóstico de falhas','["Seguir procedimento","Ignorar documenta??o"]'),
(27,'Qual a??o ? correta?','Manutenção preventiva','["Seguir procedimento","Ignorar documenta??o"]'),
(28,'Qual a??o ? correta?','Encerramento e referências','["Seguir procedimento","Ignorar documenta??o"]')
) s(slide_number,prompt,theme,options) on true
where q.stable_key = 'hikrobot-slide-' || s.slide_number
on conflict (stable_key) do update set prompt=excluded.prompt, technical_theme=excluded.technical_theme, options=excluded.options, correct_option=excluded.correct_option;
