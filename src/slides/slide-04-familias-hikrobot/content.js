export const content = {
  slide: 4,
  title: 'Famílias Hikrobot',
  subtitle: 'Escolha o componente conforme requisito da aplicação',
  families: [
    { id: 'cameras', front: 'Câmeras', back: 'Capturam imagens para inspeção.' },
    { id: 'readers', front: 'Leitores', back: 'Leem códigos e caracteres.' },
    { id: 'sensors-3d', front: 'Sensores 3D', back: 'Medem forma, profundidade e volume.' },
    { id: 'controllers', front: 'Controladores', back: 'Integram sinais, lógica e resultados.' },
  ],
  quiz: { question: 'Qual família captura imagens?', options: [{ label: 'Câmeras', correct: true }, { label: 'Controladores', correct: false }], correctIndex: 0 },
  gate: { required: ['cameras', 'readers', 'sensors-3d', 'controllers'] },
};
