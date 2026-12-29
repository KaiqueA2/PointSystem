# Graphify e alternativa recomendada

## Resultado da avaliação

Nenhum arquivo Graphify foi encontrado no workspace e não há uma API local verificável
para recomendar uma versão. Não foi adicionada uma dependência inventada.

## Recomendação

Para esta apresentação, a opção recomendada é SVG manual com GSAP:

- não adiciona uma biblioteca pesada;
- funciona offline depois que GSAP já estiver disponível;
- permite `stroke-dasharray`, fade e pulse;
- mantém o visual sob controle do CSS A2 Vision Experts;
- serve para fluxo, arquitetura e handshake.

A implementação está em `js/graphify-init.js` e expõe `window.GraphifyInit`.

## Se Graphify for validado depois

Caso um pacote oficial e compatível seja fornecido, mantenha-o local em:

```text
/js/vendor/graphify.min.js
```

Ou, temporariamente, inclua uma CDN com versão fixada antes de `graphify-init.js`:

```html
<script defer src="/js/vendor/graphify.min.js"></script>
<script defer src="/js/graphify-init.js"></script>
```

O projeto não depende dessa biblioteca. Alternativas possíveis, se a complexidade
futura exigir, são Vis.js Network, Cytoscape.js ou D3.js. Para os diagramas previstos,
SVG manual continua sendo a alternativa mais leve.
