export const content = {
  slide: 10,
  title: 'Ferramentas de medição',
  subtitle: 'Fluxo de medição',
  nodes: [{ id: 'edge-a', label: 'Borda A' }, { id: 'calculate', label: 'Cálculo' }, { id: 'edge-b', label: 'Borda B' }],
  edges: [{ from: 'edge-a', to: 'calculate' }, { from: 'calculate', to: 'edge-b' }],
  quiz: { question: 'O que orienta a escolha da ferramenta?', options: [{ label: 'Requisito da aplicação', correct: true }, { label: 'Cor da interface', correct: false }], correctIndex: 0 },
  gate: { required: ['edge-a', 'calculate', 'edge-b'] },
};