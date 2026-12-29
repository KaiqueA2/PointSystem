export const content = {
  slide: 16,
  title: 'Conexão e descoberta de sensores',
  subtitle: 'Rede, IP, máscara e busca de dispositivos',
  topics: [
    'Executar uma busca de dispositivos na rede.',
    'Conferir endereço IP e máscara de rede.',
    'Ler modelo e firmware antes de selecionar o sensor.',
  ],
  scanId: 'scmvs-16-scan',
  devices: [
    { ip: '192.0.2.10', model: 'Sensor SC simulado A' },
    { ip: '192.0.2.11', model: 'Sensor SC simulado B' },
  ],
  quiz: {
    question: 'Quais dados devem ser conferidos no sensor encontrado?',
    options: [
      { label: 'IP, modelo e firmware', correct: true },
      { label: 'Somente a posição do card', correct: false },
    ],
    correctIndex: 0,
  },
  gate: { required: ['scmvs-16-scan'] },
};
