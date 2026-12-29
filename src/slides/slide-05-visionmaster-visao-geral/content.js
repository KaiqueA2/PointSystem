export const content = {
  slide: 5,
  title: 'VisionMaster: visão geral',
  subtitle: 'Plataforma gráfica baseada em operadores',
  cards: [
    { id: 'platform', front: 'O que é o VisionMaster?', back: 'Plataforma gráfica para criar fluxos de visão.' },
    { id: 'operator', front: 'O que é um operador?', back: 'Bloco que recebe dados, processa e entrega resultado.' },
    { id: 'flow', front: 'Como funciona o fluxo?', back: 'Cada etapa usa a saída da etapa anterior.' },
  ],
  quiz: { question: 'O que representa um operador?', options: [{ label: 'Bloco de processamento', correct: true }, { label: 'Elemento decorativo', correct: false }], correctIndex: 0 },
  gate: { required: ['platform', 'operator', 'flow'] },
};
