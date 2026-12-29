# Usar os diagramas

Carregue o módulo depois de GSAP, se a página precisar de animação:

```html
<link rel="stylesheet" href="css/graphify-theme.css" />
<script defer src="js/graphify-init.js"></script>
```

Depois de a página carregar, forneça um container e dados:

```js
GraphifyInit.renderFlowDiagram('flow-container', nodes, edges, {
  width: 900,
  height: 260,
});
```

Para handshake:

```js
GraphifyInit.renderHandshakeDiagram('handshake-container', [
  'READY',
  'TRIGGER',
  'BUSY',
  'RESULT_VALID',
  'ACK',
]);
```

Para arquitetura, use `renderArchitectureDiagram` com a mesma estrutura de nós e
arestas. Os dados iniciais ficam em `data/diagram-examples.json`.

# Usar os diagramas

Carregue o módulo depois de GSAP, se a página precisar de animação:

```html
<link rel="stylesheet" href="css/graphify-theme.css" />
<script defer src="js/graphify-init.js"></script>
```

Depois de a página carregar, forneça um container e dados:

```js
GraphifyInit.renderFlowDiagram('flow-container', nodes, edges, {
  width: 900,
  height: 260,
});
```

Para handshake:

```js
GraphifyInit.renderHandshakeDiagram('handshake-container', [
  'READY',
  'TRIGGER',
  'BUSY',
  'RESULT_VALID',
  'ACK',
]);
```

Para arquitetura, use `renderArchitectureDiagram` com a mesma estrutura de nós e
arestas. Os dados iniciais ficam em `data/diagram-examples.json`.
