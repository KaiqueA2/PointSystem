export const content = {
    slide: 19, title:
        'Câmera, trigger e iluminação',
    subtitle: 'Aquisi??o alinhada',
    topics: ['Diferenciar trigger interno e externo.'],
    cards: [{
        id: 'trigger',
        front: 'C?mera, trigger e ilumina??o?', back:
            'Trigger externo depende de sinal configurado.'
    }], quiz: {
        question: 'Qual ? o foco?',
        options: [{ label: 'Configura??o correta', correct: true },
        { label: 'A??o irrelevante', correct: false }], correctIndex: 0
    },
    gate: { required: ['trigger'] }
};
