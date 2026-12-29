# Substituir placeholder

1. Abra `index.html`.
2. Localize a seção `<section id="slide-N">` correspondente.
3. Substitua o conteúdo interno pelo [template de slide](../templates/slide-template.html).
4. Preencha título, subtítulo, objetivo, imagem e até cinco tópicos.
5. Atualize `images-map.json` com a imagem usada, seu `alt`, `usedIn` e status.
6. Atualize as notas do apresentador no próprio slide ou no módulo de notas adotado.
7. Adicione a timeline `tlSlideN` em `script.js` com as animações específicas.
8. Confirme a convenção `data-slide-id="slide-N"` e `data-part="N"`.
9. Rode `node --check script.js` e `node --check assets-manifest.js`.
10. Abra no navegador e teste `#slide-N`, overview, notas e animações.

Para diagramas, carregue `css/graphify-theme.css` e `js/graphify-init.js`,
registre os dados em `data/diagram-examples.json` e use o renderizador adequado.
