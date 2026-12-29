export const content = {
  slide: 3,
  title: 'Visão computacional',
  subtitle: 'Do sinal capturado ao resultado da inspeção',
  topics: ['Aquisição: câmera, lente e iluminação.', 'Formação: imagem adequada ao requisito.', 'Inspeção, julgamento e comunicação do resultado.'],
  tip: 'Diagnóstico começa na imagem: valide aquisição e iluminação antes de ajustar ferramentas.',
  troubleshooting: 'Imagem ruim: confira trigger, exposição, foco e iluminação.',
  nodes: [
    { id: 'acquisition', label: 'Aquisição' },
    { id: 'formation', label: 'Formação' },
    { id: 'inspection', label: 'Inspeção' },
    { id: 'judgment', label: 'Julgamento' },
    { id: 'communication', label: 'Comunicação' },
  ],
  edges: [
    { from: 'acquisition', to: 'formation' },
    { from: 'formation', to: 'inspection' },
    { from: 'inspection', to: 'judgment' },
    { from: 'judgment', to: 'communication' },
  ],
  quiz: { question: 'Qual etapa deve ser validada primeiro?', options: [{ label: 'Aquisição e imagem', correct: true }, { label: 'Comunicação', correct: false }], correctIndex: 0 },
  gate: { required: ['acquisition', 'formation', 'inspection', 'judgment', 'communication'] },
};
