export const content = {
  slide: 2,
  title: 'Introdução aos sistemas de visão Hikrobot',
  subtitle: 'O que vamos aprender nesta parte',
  topics: ['Plataforma de visão.', 'Aquisição e inspeção.'],
  cards: [
    { id: 'intro-2-topic', front: 'Qual é o foco?', back: 'Aplicações de visão industrial.' },
  ],
  quiz: {
    question: 'Qual é o foco?',
    options: [
      { label: 'Visão industrial', correct: true },
      { label: 'Planilhas', correct: false },
    ],
    correctIndex: 0,
  },
  gate: { required: ['intro-2-topic'] },
};
