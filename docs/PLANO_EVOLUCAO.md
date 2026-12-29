# Plano de Evolução — Hikrobot A2 Vision Experts

**Status:** planejamento, sem implementação nesta etapa  
**Escopo:** aplicação React/Vite com 28 slides para treinamento VisionMaster e SCMVS.  
**Destino futuro:** hospedagem interna via navegador em servidor TrueNAS.

## 1. Resumo executivo

Aplicação já possui base funcional: navegação linear por 28 slides, componentes interativos, Study Gate, quiz, flashcards, persistência local e build Vite com `vite-plugin-singlefile`. Arquitetura modular por slide facilita manutenção e desenvolvimento assistido por IA.

Estado atual ainda é protótipo avançado, não produto de treinamento pronto para operação multiusuário. Principais riscos: conteúdo e interações desiguais entre slides, contrato de dados não padronizado, Graphify dependente de DOM/API externa, persistência sem identidade de aluno, acessibilidade incompleta, cobertura de testes inexistente e configuração ainda orientada ao HTML único offline.

**Primeiro trabalho recomendado:** estabilizar contratos de interação e validar todos os gates dos 28 slides em navegador real, sem iniciar backend ou redesign amplo.

## 2. Diagnóstico da arquitetura atual

### Estrutura observada

- `src/App.jsx`: importa 28 componentes e controla índice, navegação e `StudyGate`.
- `src/components/`: `StudyGate`, `Quiz`, `Flashcard`, `GraphifyWrapper`, `AlignmentSimulator`, `SlideContainer`.
- `src/slides/slide-XX-nome/`: módulos por slide, normalmente `index.jsx`, `content.js` e, em poucos casos, `styles.css`.
- `src/app.css`: tokens visuais e estilos globais principais.
- `Imagens/`: capa, logo A2 e imagem de tela VisionMaster.
- `css/graphify-theme.css`: estilos Graphify separados do CSS principal.
- `graphify-out/`: relatório de análise estrutural e artefatos do Graphify.
- `roteiros/`: roteiro didático por parte e slide.
- `templates/` e `tools/`: templates e instruções operacionais.
- `dist/`: saída de build existente; não é fonte.

### Fluxo atual

1. `App` seleciona item do array `slides`.
2. `StudyGate` lê estado do `localStorage`.
3. Slide recebe `markStudy`.
4. Interações marcam IDs requeridos.
5. Quiz libera quando todos os IDs do gate estão presentes.
6. Navegação limita índice entre primeiro e último slide.

### Contratos centrais

`content` varia por slide. Campos recorrentes: `slide`, `title`, `subtitle`, `topics`, `quiz`, `gate`. Interações específicas usam `cards`, `nodes`, `edges`, `devices`, `scanId` ou estruturas próprias. Não existe schema/runtime validation.

## 3. Pontos fortes

- Separação clara entre conteúdo e apresentação na maioria dos slides.
- 28 posições explícitas no `App.jsx`; ordem fácil de auditar.
- Componentes reutilizáveis para quiz, flashcard, gate e diagramas.
- `StudyGate` encapsula desbloqueio e feedback.
- Persistência local permite retomar estudo no mesmo navegador.
- Dados técnicos possuem roteiros separados em `roteiros/`.
- Imagens e logo estão fora de componentes, facilitando substituição.
- Graphify já produz mapa de dependências e comunidades.
- Build único simplifica distribuição atual e pode continuar como opção de deploy estático.

## 4. Problemas identificados

### P0 — funcionamento

- `GraphifyWrapper` depende de `window.GraphifyInit`; não há garantia, no código React analisado, de que essa API esteja carregada no runtime.
- Delegação Graphify usa atributos DOM que dependem da implementação concreta do renderer. `nodes` com `onClick` não garantem que Graphify os preserve.
- `StudyGate` usa uma chave global fixa no `localStorage`; qualquer usuário do mesmo navegador compartilha progresso.
- IDs de gate são dados manualmente e podem divergir entre `content.js` e componente.
- `App.jsx` concentra imports e sequência inteira; qualquer erro de import impede a aplicação completa.
- Não há testes automatizados observados.

### P1 — consistência didática

- Slides têm níveis de acabamento diferentes; alguns usam flashcard genérico onde o roteiro pede walkthrough, screenshot, checklist ou cenário.
- Conteúdo de vários slides precisa validação técnica contra manual e interface reais Hikrobot.
- Quiz não registra histórico, tentativa, pontuação ou erro persistido.
- `Quiz` recebe `correctIndex`, mas não usa metadados de explicação fora do feedback local do botão.
- `StudyGate` contém função `answer` e toast que não são usados pelo `Quiz`; há responsabilidade duplicada/incompleta.

### P1 — UX e acessibilidade

- Navegação é apenas Anterior/Próximo; não há teclado de slides, índice, progresso percentual ou salto controlado.
- Estilos globais são responsivos apenas de forma básica; grid do quiz fixa duas colunas e precisa validação em telas estreitas.
- Alguns slides usam listas clicáveis ou elementos visuais sem semântica clara de controle.
- Diagramas têm `aria-label` genérico e não fornecem alternativa textual estruturada.
- Falta verificação sistemática de foco, contraste, zoom, leitor de tela e movimento reduzido.

### P2 — manutenção

- Poucos slides possuem `styles.css`; classes e layout ficam concentrados em `app.css`.
- `SlideContainer` e itens descritos como `NetworkSimulator`/`Walkthrough` não aparecem como componentes ativos na estrutura observada; confirmar se são planejados, removidos ou nomes antigos.
- `gsap` está no `package.json`, mas uso ativo precisa ser confirmado nos módulos atuais.
- `vite-plugin-singlefile` mantém foco em arquivo único, embora destino tenha mudado para servidor.
- `base` do Vite não está explicitamente definido para URL interna futura.
- Não há pipeline CI/CD, lint, type-check ou suíte de testes configurados.

## 5. Melhorias recomendadas

1. Definir contrato único de slide: metadados, interações, gate e quiz.
2. Validar gates automaticamente em desenvolvimento/build.
3. Separar `StudyGate` em estado de progresso, regra de desbloqueio e feedback.
4. Criar adaptador explícito para Graphify: renderer, mapa de IDs e callback; não depender de atributos implícitos.
5. Criar fallback acessível textual para cada diagrama.
6. Padronizar todos os slides em quatro camadas: objetivo, conteúdo, interação e checkpoint.
7. Adicionar screenshots reais somente após autorização/licenciamento e mapeamento por slide.
8. Melhorar navegação: teclado, progresso, índice e estado de conclusão.
9. Migrar persistência para um modelo versionado, ainda local, antes de backend.
10. Preparar build estático para Nginx/TrueNAS sem acoplar a um modo offline específico.

## 6. Plano por fases

### Fase 1 — Auditoria e estabilização

| ID | Prioridade | Tarefa | Resultado |
|---|---:|---|---|
| F1.1 | P0 | Testar manualmente gates dos 28 slides | Matriz slide/interação/ID/quiz |
| F1.2 | P0 | Validar Graphify com renderer real e SVG real | Contrato de clique comprovado |
| F1.3 | P0 | Corrigir IDs e gates divergentes | Nenhum quiz bloqueado indevidamente |
| F1.4 | P1 | Adicionar testes de componentes e fluxo | Regressão detectável |
| F1.5 | P1 | Confirmar dependências realmente usadas | Manifesto limpo, sem remover sem validação |
| F1.6 | P1 | Validar build e preview HTTP | Artefato executável em navegador |

### Fase 2 — UX/UI

| ID | Prioridade | Tarefa |
|---|---:|---|
| F2.1 | P1 | Consolidar identidade A2: logo real, cores, tipografia e estados |
| F2.2 | P1 | Criar barra de progresso e estado de slide concluído |
| F2.3 | P1 | Adicionar navegação por teclado e foco visível consistente |
| F2.4 | P1 | Revisar layout em desktop, tablet, mobile e zoom 200% |
| F2.5 | P1 | Melhorar feedback de bloqueio, acerto e erro |
| F2.6 | P2 | Padronizar CSS por tokens e componentes, preservando modularidade |

### Fase 3 — Revisão dos 28 slides

Revisar em lotes didáticos, não em refatoração global:

| Lote | Slides | Foco |
|---|---|---|
| Introdução | 1–4 | contexto, visão computacional e famílias |
| VisionMaster | 5–14 | fluxo, aquisição, localização, medição, julgamento e comunicação |
| SCMVS | 15–23 | descoberta, esquema, câmera, ferramentas, I/O e backup |
| Integração | 24–28 | calibração, PLC, diagnóstico, segurança e encerramento |

Para cada slide: objetivo mensurável, precisão técnica, texto, interação, gate, quiz, feedback, acessibilidade e necessidade de imagem real.

### Fase 4 — Gamificação

Priorizar valor pedagógico, não decoração:

- P1: progresso por módulo e conclusão geral.
- P1: feedback explicativo após resposta.
- P2: pontuação simples por checkpoint, sem punir revisão.
- P2: tela de revisão de erros.
- P3: conquistas por módulos, certificado e ranking — somente se houver necessidade real.
- P3: certificado exige identidade confiável e persistência server-side; não usar apenas `localStorage`.

### Fase 5 — Persistência e usuários

Estado atual local é adequado para protótipo individual, não para auditoria ou turmas. Evolução sugerida:

1. Definir identidade e papéis.
2. Versionar schema local e armazenar `userId`, versão, timestamps, respostas e conclusão.
3. Definir API de sincronização idempotente.
4. Backend com autenticação, progresso por usuário, tentativas e eventos mínimos.
5. Banco relacional para usuários, cursos, módulos, slides, progresso e tentativas.
6. Política de privacidade, retenção, exportação e recuperação.

Não escolher banco ou provedor antes de definir autenticação, volume, backup e requisitos de auditoria.

### Fase 6 — TrueNAS

- Confirmar versão, apps disponíveis, DNS interno, TLS e política de acesso.
- Preferir servir artefato estático com Nginx ou serviço equivalente.
- Usar Docker somente se operação e atualização forem suportadas pelo ambiente escolhido.
- Definir `base` do Vite conforme URL final.
- Manter assets com hash quando houver build em múltiplos arquivos; para singlefile, versionar o HTML.
- Configurar cache: HTML com revalidação curta; assets imutáveis com cache longo.
- Definir health check, logs, backup do artefato e rollback.

### Fase 7 — Build e publicação

1. Desenvolver em branch.
2. Rodar validações locais.
3. Gerar build identificado por versão/commit.
4. Testar `dist` via servidor HTTP local, não apenas `file://`.
5. Publicar em diretório versionado no TrueNAS.
6. Trocar ponteiro/symlink ou container.
7. Verificar smoke test e registrar rollback.

## 7. Priorização por impacto e esforço

| Prioridade | Itens | Impacto | Esforço |
|---|---|---:|---:|
| P0 | Gates, Graphify, build smoke test, IDs | Alto | Baixo–médio |
| P1 | UX, acessibilidade, conteúdo, testes, progresso | Alto | Médio |
| P2 | CSS modular, revisão visual, analytics local | Médio | Médio |
| P3 | Backend, certificado, conquistas avançadas, ranking | Variável | Alto |

## 8. Dependências entre tarefas

```text
Auditoria de gates
  -> contrato de conteúdo/interação
  -> testes de regressão
  -> revisão dos slides

Contrato estável + UX base
  -> progresso/pontuação
  -> persistência versionada

Requisitos de usuários e rede
  -> API/backend
  -> arquitetura de deploy TrueNAS

Build reproduzível + ambiente TrueNAS confirmado
  -> publicação automatizada
```

Não iniciar backend, certificado ou ranking antes de estabilizar identidade do slide, gate e resultado de quiz.

## 9. Riscos técnicos

| Risco | Probabilidade | Impacto | Mitigação |
|---|---:|---:|---|
| Graphify muda DOM/API | Alta | Alto | Adaptador, contrato de teste e fallback textual |
| Gate com ID incorreto | Alta | Alto | IDs declarativos + validação automatizada |
| Progresso compartilhado no navegador | Alta | Alto | Identidade e backend futuro; namespace local temporário |
| URL/base path incorreto | Média | Alto | Definir ambiente e testar URL final |
| Singlefile dificulta cache/diagnóstico | Média | Médio | Decidir entre singlefile e assets separados após benchmark |
| Conteúdo técnico desatualizado | Média | Alto | Revisão com manual e especialista Hikrobot |
| Acessibilidade insuficiente | Média | Alto | Checklist WCAG e teste manual |
| Dependência de imagens sem licença | Média | Alto | Inventário, origem e autorização documentadas |

## 10. Arquitetura futura sugerida

### Frontend

- `App` controla roteamento/sequência, não conteúdo detalhado.
- Registro de slides em manifesto tipado/validado.
- Cada slide mantém pasta própria.
- Componentes comuns recebem contratos pequenos e estáveis.
- `content.js` continua fonte didática; validação verifica campos obrigatórios.
- Serviço `progressStore` abstrai `localStorage` agora e API depois.
- Adaptador `graphRenderer` isola Graphify e fallback.

### Dados futuros

```text
Course
  Module
    Slide
      Interaction
      Gate
      Quiz

User
  Enrollment
  SlideProgress
  QuizAttempt
```

### Deploy

Frontend estático atrás de Nginx/reverse proxy no TrueNAS. Backend, se necessário, separado do frontend para permitir atualização independente. Logs, backup e rollback tratados pela operação do servidor.

## 11. Checklist de implementação

### Estabilização

- [ ] Matriz dos 28 slides criada.
- [ ] IDs de gate validados contra interações.
- [ ] Graphify testado com elementos SVG reais.
- [ ] Fallback de Graphify definido.
- [ ] Build e preview HTTP validados.
- [ ] Testes de navegação e Study Gate adicionados.

### Conteúdo e UX

- [ ] Objetivo de cada slide revisado.
- [ ] Quiz e explicação revisados por especialista.
- [ ] Screenshots reais catalogados e autorizados.
- [ ] Logo A2 real incorporado.
- [ ] Responsividade validada.
- [ ] Teclado, foco, contraste e leitor de tela verificados.

### Persistência e deploy

- [ ] Schema local versionado.
- [ ] Requisitos de usuário definidos.
- [ ] TrueNAS, DNS, TLS e URL definidos.
- [ ] Estratégia singlefile vs assets separados decidida.
- [ ] Publicação versionada e rollback documentados.

## 12. Critérios de conclusão

- Todos os 28 slides abrem sem erro e mantêm ordem correta.
- Cada gate libera após interação declarada, sem bloqueio falso.
- Cada quiz apresenta feedback compreensível e acessível.
- Graphify possui comportamento validado ou fallback funcional.
- Navegação funciona por mouse e teclado.
- Layout passa revisão em resoluções-alvo.
- Build reproduzível gera artefato servido por HTTP.
- Conteúdo possui revisão técnica e rastreabilidade de imagens.
- Deploy TrueNAS possui procedimento de publicação e rollback.

## 13. Próximos passos recomendados

1. Executar F1.1: matriz de gates dos 28 slides.
2. Corrigir primeiro falha de bloqueio ou erro de runtime.
3. Cobrir `StudyGate`, `Flashcard`, `Quiz` e `GraphifyWrapper` com testes focados.
4. Revisar slides 1–4 com especialista técnico e didático.
5. Definir decisão singlefile vs assets separados para hospedagem.
6. Só depois iniciar identidade visual completa e persistência de usuários.

## Uso eficiente do Graphify

- Gerar relatório apenas após mudanças estruturais relevantes.
- Consultar comunidades e hubs para localizar dependências; evitar reler todo o corpus.
- Para cada tarefa, analisar somente `App.jsx`, componente alvo, `content.js` e `index.jsx` relacionado.
- Manter um manifesto curto de contratos e IDs para futuras sessões de IA.
- Usar Graphify para detectar ciclos/imports órfãos; confirmar achados no código antes de agir.
- Não tratar inferências do relatório como fatos sem verificação local.

## Complexidade estimada

| Fase | Complexidade |
|---|---:|
| Auditoria e estabilização | Média |
| UX/UI | Média–alta |
| Revisão de 28 slides | Alta |
| Gamificação | Média |
| Persistência e usuários | Alta |
| Preparação TrueNAS | Média |
| Build/publicação | Baixa–média |

Estimativas são relativas; prazo real depende da revisão técnica do conteúdo, requisitos de usuários e ambiente TrueNAS.

## Decisões ainda necessárias

- Graphify permanecerá dependência de runtime ou será apenas ferramenta de desenvolvimento?
- Deploy usará singlefile ou assets separados?
- Haverá identificação obrigatória de aluno?
- Progresso precisa de auditoria/certificação?
- Qual ambiente de autenticação e banco será permitido?
- Screenshots reais serão fornecidos e licenciados?
- Qual versão, DNS, TLS e modelo operacional existirão no TrueNAS?
