export const content = {
  slide: 8,
  title: 'Aquisição e configuração de câmera',
  subtitle: 'Trigger, exposição e ganho',
  topics: [{ id: 'topico-1', text: 'Trigger interno vs externo.' }, { id: 'topico-2', text: 'Exposição e tempo de captura.' }, { id: 'topico-3', text: 'Ganho e iluminação.' }],
  quiz: { question: 'Imagem escura: o que investigar?', options: [{ label: 'Exposição e iluminação', correct: true }, { label: 'Nome do arquivo', correct: false }], correctIndex: 0 },
  gate: { required: ['trigger', 'exposicao', 'ganho'] },
};