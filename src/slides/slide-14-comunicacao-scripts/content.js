export const content = {
    slide: 14, title: 'Comunicação e scripts',
    subtitle: 'Integra??o do resultado',
    topics: ['Enviar resultado e validar temporiza??o.'],
    cards: [{
        id: 'contrato', front: 'Comunica??o e scripts?',
        back: 'Documentar contrato antes da integra??o.'
    }], quiz:
    {
        question: 'Qual ? o foco?', options:
            [{ label: 'Configura??o correta', correct: true },
            { label: 'A??o irrelevante', correct: false }], correctIndex: 0
    }, gate: { required: ['contrato'] }
};
