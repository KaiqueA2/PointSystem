export const content = {
  slide: 6,
  title: 'Arquitetura de fluxo',
  subtitle: 'Operadores encadeados por dependência de dados',
  topics: ['Operador A inicia o processamento.', 'Operador B usa saída de A.', 'Operador C entrega resultado final.'],
  nodes: [{ id: 'operator-a', label: 'Operador A' }, { id: 'operator-b', label: 'Operador B' }, { id: 'operator-c', label: 'Operador C' }],
  edges: [{ from: 'operator-a', to: 'operator-b' }, { from: 'operator-b', to: 'operator-c' }],
  quiz: { question: 'Qual operador recebe saída de A?', options: [{ label: 'Operador B', correct: true }, { label: 'Operador C', correct: false }], correctIndex: 0 },
  gate: { required: ['operator-a', 'operator-b', 'operator-c'] },
};
