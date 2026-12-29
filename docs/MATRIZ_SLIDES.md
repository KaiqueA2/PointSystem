# Matriz de Rastreabilidade — 28 Slides

**Escopo:** F1.1 — inventário estático dos módulos em `src/slides/`.  
**Método:** inspeção de `App.jsx`, `content.js`, `index.jsx`, componentes importados e relatório Graphify existente.  
**Restrições respeitadas:** nenhum componente, ID, configuração ou lógica foi alterado; nenhum build foi executado.

## 1. Tabela geral

| # | Módulo | `index.jsx` | `content.js` | Interação observada | Gate | Quiz | Dependências | Status |
|---:|---|---|---|---|---|---:|---|---|
| 1 | Capa | presente | presente | imagem | nenhum | 0 | imagem | implementado, sem checkpoint |
| 2 | Introdução | presente | presente | 1 flashcard | `intro-2-topic` | 1 | `Flashcard` | implementado |
| 3 | Visão computacional | presente | presente | Graphify | 5 nós | 1 | `GraphifyWrapper` | risco de clique/ID |
| 4 | Famílias Hikrobot | presente | presente | 4 flashcards | 4 cards | 1 | `Flashcard` | implementado |
| 5 | VisionMaster geral | presente | presente | 3 flashcards | 3 cards | 1 | `Flashcard` | implementado |
| 6 | Arquitetura de fluxo | presente | presente | Graphify | 3 nós | 1 | `GraphifyWrapper` | risco de clique/ID |
| 7 | Interface principal | presente | presente | 4 hotspots | 4 hotspots | 1 | nenhum externo | implementado, animação não confirmada |
| 8 | Aquisição câmera | presente | presente | 3 botões de tópico | gate diverge | 1 | nenhum externo | bloqueio provável |
| 9 | Localização | presente | presente | 2 flashcards | 2 cards | 1 | `Flashcard` | implementado |
| 10 | Ferramentas medição | presente | presente | Graphify | 3 nós | 1 | `GraphifyWrapper` | risco de clique/ID |
| 11 | Reconhecimento | presente | presente | 1 flashcard | `resultado` | 1 | `Flashcard` | conteúdo mínimo |
| 12 | Presença/cor/defeitos | presente | presente | 1 flashcard | `ferramenta` | 1 | `Flashcard` | conteúdo mínimo |
| 13 | Lógica julgamento | presente | presente | 2 flashcards + AND/OR | 4 IDs | 1 | `Flashcard` | mini-jogo parcial |
| 14 | Comunicação/scripts | presente | presente | 1 flashcard | `contrato` | 1 | `Flashcard` | layout não corresponde ao pedido de tópicos |
| 15 | SCMVS geral | presente | presente | 1 flashcard | `foco` | 1 | `Flashcard` | conteúdo mínimo |
| 16 | Conexão sensores | presente | presente | scan + cards encontrados | `scmvs-16-scan` | 1 | `localStorage`, `setTimeout` | implementado |
| 17 | Ativação/perfis | presente | presente | 1 flashcard | `slide-17-check` | 1 | `Flashcard` | não é quiz de cenário real |
| 18 | Criação esquema | presente | presente | Graphify | 3 nós | 1 | `GraphifyWrapper` | risco de clique/ID |
| 19 | Câmera/trigger | presente | presente | 1 flashcard | `trigger` | 1 | `Flashcard` | conteúdo mínimo |
| 20 | Imagem-base/Fixture | presente | presente | slider | `scmvs-20-fixture` | 1 | `AlignmentSimulator` | implementado |
| 21 | Ferramentas inspeção | presente | presente | 1 flashcard | `slide-21-check` | 1 | `Flashcard` | não é tópicos + quiz puro |
| 22 | I/O comunicação | presente | presente | Graphify | 4 nós | 1 | `GraphifyWrapper` | risco de clique/ID |
| 23 | Monitoramento/backup | presente | presente | 1 flashcard | `slide-23-check` | 1 | `Flashcard` | checklist não é interativo real |
| 24 | Calibração | presente | presente | 1 flashcard | `slide-24-check` | 1 | `Flashcard` | migração mínima |
| 25 | Handshake PLC | presente | presente | Graphify | 4 nós | 1 | `GraphifyWrapper` | gate pode não liberar |
| 26 | Diagnóstico falhas | presente | presente | 1 flashcard | `slide-26-check` | 1 | `Flashcard` | conteúdo mínimo |
| 27 | Manutenção/segurança | presente | presente | 1 flashcard | `slide-27-check` | 1 | `Flashcard` | conteúdo mínimo |
| 28 | Encerramento | presente | presente | 1 flashcard | `slide-28-check` | 1 | `Flashcard` | conteúdo mínimo |

**Contagem:** 28 módulos importados no array `slides` de [App.jsx](<C:/Users/Kaique/Desktop/Treinamento Hik/src/App.jsx>), em ordem 1–28.

## 2. Detalhamento individual

### Slide 1 — Capa
- Arquivos: `slide-01-capa/index.jsx`, `content.js`.
- Objetivo inferido: apresentar treinamento VisionMaster/SCMVS e visão industrial Hikrobot.
- Interação: nenhuma; imagem `../../../Imagens/capa-hikrobot.png`.
- Gate/IDs: nenhum. Quiz: nenhum.
- Dependências: asset de imagem; `styles.css` local.
- Inconsistência: logo A2 é apenas comentário de substituição; não há checkpoint.
- Status: implementado como capa.

### Slide 2 — Introdução
- Objetivo declarado: introduzir plataforma de visão, aquisição e inspeção.
- Interação: `Flashcard` ID `intro-2-topic`; flip chama `markStudy`.
- Gate: exige `intro-2-topic` sob `slide-2`.
- Quiz: 1 pergunta, “Qual é o foco?”.
- Status: implementado.

### Slide 3 — Visão computacional
- Objetivo declarado: fluxo aquisição → formação → inspeção → julgamento → comunicação.
- Interação: `GraphifyWrapper` com nós `acquisition`, `formation`, `inspection`, `judgment`, `communication`.
- Gate: cinco IDs acima.
- Quiz: “Qual etapa deve ser validada primeiro?”.
- Inconsistências: `index.jsx` adiciona `onClick` dentro de `nodes`, mas o wrapper não usa diretamente essa propriedade; desbloqueio depende dos atributos DOM produzidos pelo Graphify.
- Status: visual e conteúdo presentes; integração precisa validação real.

### Slide 4 — Famílias Hikrobot
- Objetivo declarado: apresentar Câmeras, Leitores, Sensores 3D e Controladores.
- Interação: quatro `Flashcard`s: `cameras`, `readers`, `sensors-3d`, `controllers`.
- Gate: exige os quatro flips. Quiz: “Qual família captura imagens?”.
- Status: implementado.

### Slide 5 — VisionMaster visão geral
- Objetivo declarado: explicar plataforma, operador e fluxo.
- Interação: flashcards `platform`, `operator`, `flow`.
- Gate: três IDs. Quiz: “O que representa um operador?”.
- Status: implementado.

### Slide 6 — Arquitetura de fluxo
- Objetivo declarado: pipeline Operador A → B → C.
- Interação: Graphify com `operator-a`, `operator-b`, `operator-c`.
- Gate: três IDs. Quiz: “Qual operador recebe saída de A?”.
- Inconsistência: mesma dependência implícita de atributos Graphify do slide 3.
- Status: visual presente; desbloqueio não comprovado.

### Slide 7 — Interface principal
- Objetivo declarado: apresentar árvore, catálogo, área de imagem e parâmetros.
- Interação: hotspots `tree`, `catalog`, `image`, `params`; cada botão chama `markStudy`.
- Gate: quatro hotspots. Quiz: “Onde estão os parâmetros?”.
- Inconsistência: content menciona walkthrough/cursor, mas `index.jsx` contém somente mockup e botões; GSAP não é importado.
- Status: interação básica implementada; tutorial animado não confirmado.

### Slide 8 — Aquisição e configuração de câmera
- Objetivo declarado: trigger, exposição, ganho e iluminação.
- Interação: botões usam IDs explícitos `topico-1`, `topico-2`, `topico-3`.
- Gate declarado no content: `trigger`, `exposicao`, `ganho`.
- Quiz: “Imagem escura: o que investigar?”.
- **Falha provável:** IDs marcados pela UI não coincidem com IDs exigidos pelo gate; quiz permanece bloqueado.
- Status: implementado com inconsistência P0.

### Slide 9 — Localização e correção
- Objetivo declarado: Template Matching e correção de posição.
- Interação: flashcards `template` e `correction`.
- Gate: ambos os IDs. Quiz: papel da localização.
- Status: implementado.

### Slide 10 — Ferramentas de medição
- Objetivo declarado: fluxo Borda A → Cálculo → Borda B.
- Interação: Graphify; IDs `edge-a`, `calculate`, `edge-b`.
- Gate: três IDs. Quiz: requisito que orienta ferramenta.
- Inconsistência: desbloqueio depende de renderer produzir IDs compatíveis.
- Status: visual presente; integração não comprovada.

### Slide 11 — Reconhecimento
- Objetivo inferido: códigos, caracteres e validação de resultado.
- Interação: flashcard `resultado`.
- Gate: `resultado`. Quiz genérico: “Qual é o foco?”.
- Inconsistência: o roteiro pede distinção código/OCR, mas o módulo tem um único card genérico.
- Status: mínimo implementado.

### Slide 12 — Presença, cor e defeitos
- Objetivo inferido: inspeção por presença, cor e defeito.
- Interação: flashcard `ferramenta`.
- Gate: `ferramenta`. Quiz genérico.
- Inconsistência: roteiro descreve três categorias; implementação expõe um card.
- Status: mínimo implementado.

### Slide 13 — Lógica de julgamento
- Objetivo declarado: critérios OK/NG e operadores lógicos.
- Interação: flashcards `crit-presenca`, `crit-medida`; botões `operador-e`, `operador-ou`.
- Gate: quatro IDs. Quiz: critérios configurados.
- Inconsistência: botões marcam IDs, mas não montam nem exibem uma expressão lógica; mini-jogo é parcial.
- Status: parcialmente implementado.

### Slide 14 — Comunicação e scripts
- Objetivo declarado: integração, sinais, dados e temporização.
- Interação real: um flashcard `contrato`.
- Gate: `contrato`. Quiz genérico.
- Inconsistência: solicitado como tópicos + quiz; atual é flashcard.
- Status: mínimo implementado.

### Slide 15 — SCMVS visão geral
- Objetivo declarado: configurar sensores, esquema e ferramentas.
- Interação: flashcard `foco`.
- Gate: `foco`. Quiz genérico.
- Inconsistência: roteiro prevê definição e foco; somente um card.
- Status: mínimo implementado.

### Slide 16 — Conexão e descoberta
- Objetivo declarado: busca de dispositivos, IP, modelo e firmware.
- Interação: botão de scan com `setTimeout`; resultados exibidos; clicar em dispositivo chama `markStudy('scmvs-16-scan')`.
- Gate: `scmvs-16-scan`. Quiz: dados do sensor encontrado.
- Dependências: estado React, `window.setTimeout`, `localStorage` via gate.
- Status: implementado; teste de interação real pendente.

### Slides 17–19
- Slide 17: content/index usam um flashcard genérico ID `slide-17-check`; não há cenário de perfis Admin/Técnico/Operador confirmado.
- Slide 18: Graphify com IDs `node-a`, `node-b`, `node-c`; gate desses IDs; risco igual aos demais Graphify.
- Slide 19: flashcard `trigger`; gate `trigger`; conteúdo mínimo para trigger/iluminação.

### Slide 20 — Imagem-base e Fixture
- Objetivo declarado: referência e compensação de posição.
- Interação: `AlignmentSimulator` com slider `fixture-offset`; cada mudança chama `onStudy('scmvs-20-fixture')`.
- Gate: `scmvs-20-fixture`. Quiz: finalidade do Fixture.
- Status: implementação funcional aparente; depende da interação `input`.

### Slides 21–23
- Slide 21: um flashcard `slide-21-check`; gate/quiz genéricos; não corresponde integralmente a tópicos + quiz pedido.
- Slide 22: Graphify handshake `ready`, `trigger`, `busy`, `result`; quatro IDs; risco de clique/DOM.
- Slide 23: um flashcard `slide-23-check`; gate/quiz genéricos; checklist interativo não confirmado.

### Slides 24–28
- Cada módulo possui um flashcard/checklist mínimo e um quiz genérico.
- Gates: `slide-24-check`, `ready/trigger/busy/result` no slide 25, `slide-26-check`, `slide-27-check`, `slide-28-check`.
- Slide 25 usa Graphify e repete IDs de handshake do slide 22, mas o namespace do Study Gate é `slide-25`, portanto não há colisão efetiva no storage.
- Conteúdo está presente, mas ainda não rastreia integralmente os dados de integração originalmente descritos nos roteiros.

## 3. Matriz de gates

| Slide | `gate.required` | Como UI marca | Resultado esperado |
|---:|---|---|---|
| 1 | vazio/ausente | nada | quiz inexistente |
| 2 | `intro-2-topic` | flip | libera |
| 3 | cinco nós | Graphify | incerto até validar DOM |
| 4 | quatro famílias | flips | libera |
| 5 | três cards | flips | libera |
| 6 | três operadores | Graphify | incerto |
| 7 | quatro hotspots | botões | libera |
| 8 | `trigger`, `exposicao`, `ganho` | `topico-1/2/3` | **não libera por mismatch** |
| 9 | `template`, `correction` | flips | libera |
| 10 | três nós | Graphify | incerto |
| 11–12 | um ID | flip | libera |
| 13 | quatro IDs | flips + AND/OR | libera após quatro ações; lógica não é calculada |
| 14–15 | um ID | flip | libera |
| 16 | `scmvs-16-scan` | scan + resultado | libera após resultado |
| 17 | `slide-17-check` | flip | libera, mas conteúdo não é cenário |
| 18 | três nós | Graphify | incerto |
| 19 | `trigger` | flip | libera |
| 20 | `scmvs-20-fixture` | slider | libera ao mover |
| 21 | `slide-21-check` | flip | libera |
| 22 | quatro nós | Graphify | incerto |
| 23–24, 26–28 | um ID | flip | libera |
| 25 | quatro nós | Graphify | incerto |

`StudyGate` monta a chave como `slide-${meta.slide}:${id}` e usa `required.every(...)`. Portanto qualquer divergência textual impede desbloqueio; não há validação ou mensagem específica de ID faltante.

## 4. Matriz de quizzes

| Slide | Pergunta observada | Quantidade | Estado |
|---:|---|---:|---|
| 1 | nenhuma | 0 | sem quiz |
| 2 | Qual é o foco? | 1 | específico |
| 3 | Qual etapa deve ser validada primeiro? | 1 | específico |
| 4 | Qual família captura imagens? | 1 | específico |
| 5 | O que representa um operador? | 1 | específico |
| 6 | Qual operador recebe saída de A? | 1 | específico |
| 7 | Onde estão os parâmetros? | 1 | específico |
| 8 | Imagem escura: o que investigar? | 1 | específico |
| 9 | Qual é o papel da localização? | 1 | específico |
| 10 | O que orienta a escolha da ferramenta? | 1 | específico |
| 11–12 | Qual é o foco? | 1 cada | genérico |
| 13 | O que o julgamento combina? | 1 | específico |
| 14–15 | Qual é o foco? | 1 cada | genérico |
| 16 | Quais dados devem ser conferidos no sensor encontrado? | 1 | específico |
| 17 | Qual ação é correta? | 1 | genérico |
| 18 | Qual sequência está correta? | 1 | específico |
| 19 | Qual é o foco? | 1 | genérico |
| 20 | Qual finalidade do Fixture? | 1 | específico |
| 21 | Qual ação é correta? | 1 | genérico |
| 22 | Qual sequência está correta? | 1 | específico |
| 23–28 | Qual ação é correta? / sequência correta | 1 cada | genérico ou específico de fluxo |

Todos os `content.js` observados definem no máximo uma pergunta. `Quiz` seleciona uma resposta localmente, mas não persiste tentativas nem pontuação.

## 5. Inventário de IDs e duplicidades

### IDs de gate

| ID | Slides | Observação |
|---|---|---|
| `intro-2-topic` | 2 | único |
| `acquisition`, `formation`, `inspection`, `judgment`, `communication` | 3 | conjunto único, Graphify |
| `cameras`, `readers`, `sensors-3d`, `controllers` | 4 | únicos |
| `platform`, `operator`, `flow` | 5 | únicos |
| `operator-a`, `operator-b`, `operator-c` | 6 | únicos, Graphify |
| `tree`, `catalog`, `image`, `params` | 7 | únicos |
| `topico-1`, `topico-2`, `topico-3` | 8 | **não coincidem com gate** |
| `template`, `correction` | 9 | únicos |
| `edge-a`, `calculate`, `edge-b` | 10 | únicos, Graphify |
| `resultado` | 11 | único no namespace atual |
| `ferramenta` | 12 | único no namespace atual |
| `crit-presenca`, `crit-medida`, `operador-e`, `operador-ou` | 13 | únicos |
| `contrato` | 14 | único |
| `foco` | 15 | único |
| `scmvs-16-scan` | 16 | usado no scan/resultado |
| `slide-17-check` … `slide-28-check` | 17, 21, 23, 24, 26–28 | IDs diferentes por número |
| `ready`, `trigger`, `busy`, `result` | 22, 25 | repetidos entre slides, isolados pelo `gateId` |
| `node-a`, `node-b`, `node-c` | 18 | únicos |
| `trigger` | 19 | repetido com slide 8 semanticamente, isolado pelo `gateId` |
| `scmvs-20-fixture` | 20 | usado pelo `AlignmentSimulator` |

Não há duplicidade efetiva de chave enquanto `StudyGate` continuar prefixando cada ID com `slide-${meta.slide}`. Há, porém, duplicidade semântica (`trigger`, handshake) que pode confundir manutenção.

## 6. Interações com risco de falha

1. **Slide 8 — P0:** UI grava `topico-1`, `topico-2`, `topico-3`; gate exige `trigger`, `exposicao`, `ganho`. Quiz deve permanecer bloqueado.
2. **Slides Graphify 3, 6, 10, 18, 22, 25 — P0:** `GraphifyWrapper` tenta obter ID do DOM (`data-node-id`, `data-id` ou `id`). O renderer real não foi confirmado nesta matriz. `onClick` presente nos objetos `nodes` não é prova de callback executado.
3. **Graphify com SVG — P1:** `closest` pode encontrar `id` do `<svg>` ou container em vez do nó, gravando ID errado; precisa inspeção DOM real.
4. **Slide 13 — P1:** AND/OR marcam conclusão, mas não calculam expressão nem exibem resultado; interação pedagógica incompleta.
5. **Slide 7 — P1:** hotspots funcionam como botões, mas walkthrough animado/cursor/GSAP não está presente no `index.jsx` observado.
6. **Slide 16 — P1:** resultado depende de `setTimeout` e clique posterior; refresh ou navegação antes do retorno pode impedir gate.
7. **Slide 20 — P1:** gate libera somente em `onChange`; mover slider é necessário, não apenas visualizar estado inicial.
8. **Slides 11–15 e 17, 19, 21, 23–28 — P1/P2:** cards genéricos podem liberar gate, mas não comprovam o objetivo didático descrito nos roteiros.
9. **Persistência — P1:** progresso de todos os alunos no mesmo navegador compartilha `treinamento-hikrobot-study`; não há usuário, expiração ou versão de schema.

## 7. Pendências identificadas

- Confirmar Graphify runtime e atributos reais dos nós.
- Corrigir ou decidir contrato de IDs do slide 8 em tarefa posterior.
- Definir schema de `content` e validação de campos obrigatórios.
- Testar 28 gates em navegador real, incluindo refresh e navegação.
- Confirmar se GSAP será usado nos slides ou removido do escopo.
- Confirmar componentes planejados versus existentes (`NetworkSimulator`, `Walkthrough` não estão no diretório atual).
- Revisar slides mínimos contra `roteiros/` e manual Hikrobot.
- Substituir placeholder de logo quando asset oficial for aprovado.
- Definir fallback textual acessível para Graphify.
- Adicionar testes automatizados; nenhum script de teste foi observado no `package.json`.
- Validar responsividade e teclado.

## 8. Recomendações de validação

### Sequência F1.1/F1.2

1. Abrir aplicação por servidor HTTP local; não usar somente `file://`.
2. Para cada slide, registrar IDs requeridos, ação executada e estado do quiz.
3. Testar cada interação duas vezes; confirmar que repetição não altera resultado.
4. Nos Graphify, inspecionar DOM após renderização e registrar elemento clicado, ID extraído e ID esperado.
5. Testar clique no texto, caixa, círculo e path do mesmo nó.
6. Testar refresh após gate parcial e retorno ao slide.
7. Testar viewport estreito, teclado e foco.
8. Registrar evidência em uma futura matriz de execução, sem alterar o código durante F1.1.

### Critérios de aceite da matriz

- 28 slides enumerados e vinculados a arquivos reais.
- Todo `required` possui ação identificada ou é marcado como desconhecido.
- Todo quiz possui pergunta e quantidade registrada.
- Toda dependência externa está listada.
- Toda divergência tem prioridade e evidência de código.

## Próxima tarefa recomendada

**F1.2 — Validar o Graphify com o renderer e DOM reais, em conjunto com F1.3 para o mismatch do slide 8 somente depois de registrar a evidência.**

Ordem sugerida:

1. Executar teste manual dos gates P0: slides 3, 6, 8, 10, 18, 22 e 25.
2. Confirmar DOM/IDs do Graphify.
3. Corrigir IDs somente na tarefa F1.3, após aprovação desta matriz.
4. Depois criar testes focados de `StudyGate`, `Flashcard`, `Quiz` e `GraphifyWrapper`.
