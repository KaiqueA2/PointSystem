export const content = {
  slide: 9,
  title: 'Localização e correção de posição',
  subtitle: 'Template Matching e alinhamento',
  cards: [
    { id: 'template', front: 'O que é Template Matching?', back: 'Encontra referência da peça na imagem.' },
    { id: 'correction', front: 'Quando corrigir posição?', back: 'Antes de aplicar ferramentas dependentes.' },
  ],
  quiz: { question: 'Qual é o papel da localização?', options: [{ label: 'Encontrar a referência', correct: true }, { label: 'Substituir iluminação', correct: false }], correctIndex: 0 },
  gate: { required: ['template', 'correction'] },
};