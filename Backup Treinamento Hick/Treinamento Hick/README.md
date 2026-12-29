# Treinamento Hikrobot | A2 Vision Experts

Apresentacao HTML de estudo individual e em sala de aula preparada para 28 posições: uma capa real e 27 placeholders de roteiros futuros.

## Uso

Abra `index.html` diretamente no navegador. A apresentacao tambem pode ser servida localmente com qualquer servidor estatico, por exemplo:

```powershell
python -m http.server 8000
```

Depois acesse `http://localhost:8000`.

A fonte GSAP e as fontes tipograficas sao carregadas por CDN na primeira abertura. O restante do projeto nao exige build step.

## Estrutura de 28 slides

O slide 1 e a capa editorial. Os slides 2 a 28 estao como placeholders, distribuídos em quatro partes: Introducao (1-4), VisionMaster (5-14), SCMVS (15-23) e Integracao e Praticas (24-28). Para substituir um placeholder, edite o item correspondente em `partData`/`placeholderMarkup` no `script.js` ou troque a secao gerada por uma secao real mantendo as classes `slide`, `data-slide`, `data-part` e `speaker-notes`.

Slides 1 a 4 formam a versão inicial de aula: a capa inclui um flashcard, e os slides
2–4 combinam mapa visual, flashcards, quizzes rápidos e fluxo SVG interativo. O
componente reutilizável de estudo está no `script.js`; estilos estão em `lesson.css`.
Os slides 5–28 permanecem reservados para os roteiros futuros.

Para adicionar uma nova Parte, inclua uma entrada em `partData`, atualize o intervalo e os slides, e ajuste o numero total se a apresentacao deixar de ter 28 posições. O overview, filtros, hash, contador, progresso, notas e persistencia sao derivados desses dados.

## Controles

- Setas, PageUp/PageDown, Espaco, Home e End: navegar.
- `N`: notas do apresentador.
- `O`: visao geral.
- `F`: tela cheia.
- Swipe horizontal em telas touch.
- O slide atual fica no hash (`#slide-1` a `#slide-28`) e no localStorage.
- `P` ou clique com o botao direito sobre um slide: menu Ir para Parte.

## Estrutura

- `index.html`: capa, container da apresentacao, controles e overview.
- `styles.css`: identidade visual, componentes, mocks didaticos, responsividade e reduced motion.
- `script.js`: metadados das quatro partes, placeholders, navegacao, hash, persistencia, overview, filtros, notas, fullscreen, swipe e timelines GSAP nomeadas.
- `deck.css`: layout dos placeholders, filtros, overview por parte e menu de partes.
- `cover.css`: layout editorial da capa.
- `assets-manifest.js`: carregamento e consulta do manifesto de imagens.
- `images-map.json`: fonte de verdade dos caminhos, alt texts e status dos assets.
- `images-map.md`: tabela legível gerada a partir do manifesto.
- `format-guide.md`: regras de formatação e convenções do projeto.
- `Imagens/`: imagens recebidas ou reservadas para substituicao.
- `roteiros/`: um arquivo Markdown por slide, agrupado em quatro partes.

## Manifesto de imagens

O arquivo `images-map.json` centraliza cada caminho lógico de imagem. As funções
`getImage`, `getImagesBySlide`, `listPendingImages` e `renderImage` ficam expostas
por `assets-manifest.js` em `window.AssetManifest`.

Cada imagem também registra MPX esperado, pixels esperados, limites de MPX,
orientação, formatos aceitos e peso máximo. Esses valores são critérios de
validação, não substituem a confirmação da resolução real do arquivo.

Para auditar uma imagem carregada, use:

```js
AssetManifest.validarImagem(
  'cover.capa-hikrobot',
  document.querySelector('img[data-image-key="cover.capa-hikrobot"]'),
);
```

Para listar assets disponíveis sem metadados de resolução:

```js
AssetManifest.listarImagensForaDoPadrao();
```

Para adicionar uma imagem, crie uma entrada no grupo correspondente com `src`,
`alt`, `usedIn` e `status`. Use `disponivel` somente quando o arquivo existir;
use `pendente` para assets previstos e `placeholder` quando a interface ainda
exibir um fallback. Atualize também `images-map.md` para manter a revisão humana
sincronizada.

Para substituir a capa, coloque o arquivo em `Imagens/capa-hikrobot.png`, altere
o status de `cover.capa-hikrobot` para `disponivel` e atualize a observação. O
logo oficial deve substituir `brand.logo` quando recebido; o arquivo atual foi
mantido pendente porque identifica outra marca.

## Padrões de código

As regras de indentação, tamanho de linha, aspas, ordem de propriedades CSS,
classes e nomes de funções estão em [format-guide.md](format-guide.md).

Os arquivos formatados usam 2 espaços e instruções JavaScript em linhas
separadas. Exemplos de código didático devem usar `<pre class="zebra"><code>`;
a classe `.zebra` alterna as linhas com `repeating-linear-gradient`.

## Roteiros por parte

O padrão da Parte 1 está em
[roteiros/parte-1-introducao.md](roteiros/parte-1-introducao.md). O slide 1 está
preenchido como exemplo; os slides 2, 3 e 4 possuem apenas o esqueleto com
`[A PREENCHER]` e `[A CONFIRMAR]`. Esse formato será replicado nas demais partes.

## Substituir placeholder

O procedimento detalhado está em [tools/replace-placeholder.md](tools/replace-placeholder.md).
Em resumo: localize `#slide-N`, aplique o template em `templates/slide-template.html`,
registre a imagem no manifesto, escreva as notas e crie `tlSlideN` antes de validar
hash, overview, console e `node --check`.

## Roteiros por slide

Cada posição possui um roteiro em `roteiros/parte-N-nome/slide-N-slug.md`.
O mapa completo está em `ROTEIROS`, no `script.js`, e fica disponível por
`window.Roteiros`.

O painel de notas tem o botão **Abrir roteiro**, que carrega o Markdown do slide
atual. Para consultar os pendentes no console:

```js
Roteiros.listarRoteirosPendentes();
```

Preencha somente os campos do arquivo correspondente. Os slides 2–28 começam como
esqueletos com `[A PREENCHER]` e `[A CONFIRMAR]`; não use esses marcadores como texto
final de apresentação.

## Adicionar imagem

Adicione o arquivo em `Imagens/`, crie a entrada correspondente em `images-map.json`
com `src`, `alt`, `usedIn` e `status`, e replique a linha em `images-map.md`. Use
`loading="eager"` somente na imagem da capa; imagens de conteúdo devem usar lazy loading.

## Validar capa vertical

A capa atual é retrato, com 1024 × 1536 pixels e aproximadamente 1.57 MP. O CSS usa
`contain` para preservar a arte inteira dentro do slide horizontal. Valide em desktop,
tablet e mobile conferindo se a imagem não está cortada e se a mensagem de validação
do manifesto não indica divergência.

## Validar botão de notas

Teste as resoluções 1920 × 1080, 1366 × 768, 1280 × 720 e 1024 × 768. O painel usa
posição absoluta dentro do slide ativo, com z-index acima do conteúdo. Abra-o pelo
botão superior, pela tecla `N` e por toque; em seguida use **Abrir roteiro** para
verificar o modal e o caminho registrado no console.

## Imagens

`Imagens/capa-hikrobot.png` foi recebida e é usada na capa. `Imagens/logo-a2-vision-experts.png`
foi recebida, mas identifica Automação Soluções em Visão, portanto continua pendente até
que o logo oficial A2 seja confirmado. A captura do VisionMaster permanece disponível no
manifesto; os slides 2 a 28 aguardam roteiros e imagens oficiais.

Imagens planejadas:

| Slide | Titulo                                | Imagem usada                    | Arquivo de origem               | Animacoes                                                                             |
| ----- | ------------------------------------- | ------------------------------- | ------------------------------- | ------------------------------------------------------------------------------------- |
| 1     | Treinamento Sistema de Visao Hikrobot | Capa Hikrobot recebida          | `Imagens/capa-hikrobot.png`     | SplitType por palavra, fade-up, clip-path reveal, cascata de temas e pulse em Parte 1 |
| 2–4   | Parte 1 – Introducao                  | Placeholder de roteiro e imagem | A fornecer nos proximos pedidos | Entrada GSAP `tlSlideN`                                                               |
| 5–14  | Parte 2 – VisionMaster                | Placeholder de roteiro e imagem | A fornecer nos proximos pedidos | Entrada GSAP `tlSlideN`                                                               |
| 15–23 | Parte 3 – SCMVS                       | Placeholder de roteiro e imagem | A fornecer nos proximos pedidos | Entrada GSAP `tlSlideN`                                                               |
| 24–28 | Parte 4 – Integracao e Praticas       | Placeholder de roteiro e imagem | A fornecer nos proximos pedidos | Entrada GSAP `tlSlideN`                                                               |

## Lacunas para revisao

- Inserir o logo oficial A2 Vision Experts; o arquivo encontrado em `Imagens/logo.png` pertence a outra marca e nao foi usado.
- Substituir os placeholders dos slides 2 a 28 pelos roteiros oficiais e imagens anexadas dos manuais.
- Confirmar nomenclaturas, modelos, firmware e protocolos conforme a apostila e manual oficial.
- Revisar a identidade visual e os textos com a A2 Vision Experts antes do uso oficial.
- Para uso totalmente offline, baixar GSAP e as fontes e trocar os links CDN por arquivos locais.

## Ajustes rapidos

As cores ficam no inicio de `styles.css` em `:root`. Para desativar animacoes, use a preferencia de movimento reduzido do sistema ou adicione `reduced` como classe de controle no projeto. O JavaScript ja respeita `prefers-reduced-motion`.

## Graphify

Graphify não foi encontrado no workspace nem foi adicionada uma dependência não
verificada. A opção recomendada é SVG manual com GSAP opcional, implementada em
`js/graphify-init.js`: é leve, controlável por CSS e adequada para uso offline.

O módulo expõe `renderFlowDiagram`, `renderHandshakeDiagram` e
`renderArchitectureDiagram` em `window.GraphifyInit`. Os exemplos prontos ficam em
`data/diagram-examples.json` e o uso está descrito em
`tools/graphify-usage.md`. A avaliação de alternativas e o caminho reservado
`/js/vendor/graphify.min.js` estão em `tools/graphify-install.md`.

## Auditar imagens pendentes

Com a apresentação aberta, execute no console:

```js
AssetManifest.listPendingImages();
```

O retorno lista somente entradas com status `pendente` ou `placeholder`, incluindo
o logo A2 enquanto ele não for confirmado.
