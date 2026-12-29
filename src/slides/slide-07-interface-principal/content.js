export const content = {
  slide: 7,
  title: 'Interface principal',
  subtitle: 'Walkthrough interativo',
  topics: ['Árvore de operadores.', 'Catálogo de ferramentas.', 'Área de imagem.', 'Painel de parâmetros.'],
  hotspots: [
    { id: 'tree', label: 'Árvore de operadores', x: 20, y: 30 },
    { id: 'catalog', label: 'Catálogo', x: 60, y: 30 },
    { id: 'image', label: 'Área de imagem', x: 40, y: 60 },
    { id: 'params', label: 'Parâmetros', x: 75, y: 60 },
  ],
  quiz: { question: 'Onde estão os parâmetros?', options: [{ label: 'Painel de parâmetros', correct: true }, { label: 'Catálogo', correct: false }], correctIndex: 0 },
  gate: { required: ['tree', 'catalog', 'image', 'params'] },
};