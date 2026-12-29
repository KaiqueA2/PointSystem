# Guia de formatação

## Indentação

- Usar 2 espaços por nível.
- Não usar tabs.
- Manter uma instrução JavaScript por linha.

## Linhas

- Preferir no máximo 100 caracteres por linha.
- Quebrar atributos HTML longos em linhas separadas.
- Evitar parágrafos gigantes no Markdown.

## Aspas

- HTML usa aspas duplas.
- JavaScript usa aspas simples para strings.
- JSON usa aspas duplas conforme o padrão JSON.

## CSS

Ordenar propriedades nesta sequência:

1. Layout e posicionamento.
2. Box model.
3. Tipografia.
4. Cores e aparência.
5. Animação e transição.

Uma propriedade deve ocupar uma linha. Chaves ficam em linhas próprias.

## Classes

Usar BEM simplificado quando houver componentes novos:

- `slide__titulo`
- `slide__imagem`
- `slide--capa`

As classes existentes são preservadas para não quebrar a apresentação.

## Convenções de nomes

- Slugs de imagem: `vm-01`, `vm-02`, `scmvs-01`, `scmvs-02`.
- Slugs de slide: `slide-1` até `slide-28`.
- Slugs de timeline: `tlSlide1` até `tlSlide28`.
- Slugs de notas: `notesSlide1` até `notesSlide28`.
- Arquivos de roteiro: `roteiros/parte-N-nome.md`.
- Seções de roteiro: `slide-N`, com `parte`, `titulo` e `timeline-nome` correspondentes.
- Orientação de imagem: usar `paisagem`, `retrato` ou `quadrada` conforme a proporção real.

## JavaScript

- Usar camelCase.
- Nomear funções com verbos: `renderImage`, `getImage`, `listPendingImages`.
- Preferir funções pequenas e responsabilidades explícitas.
- Comentários devem orientar, não narrar cada linha.

## Zebra visual

A classe `.zebra` pode ser usada em exemplos didáticos dentro de `<pre><code>`. Ela alterna linhas com `repeating-linear-gradient` e usa tipografia monoespaçada.

## Graphify

- Diagramas são renderizados por `js/graphify-init.js`.
- Usar `renderFlowDiagram`, `renderHandshakeDiagram` ou
  `renderArchitectureDiagram`.
- Dados de diagramas ficam em JSON, separados da lógica de renderização.
- O slug de cada diagrama deve indicar o slide, por exemplo `slide-25-handshake`.
- Não adicionar Graphify ou outra dependência sem versão verificável e decisão registrada.
