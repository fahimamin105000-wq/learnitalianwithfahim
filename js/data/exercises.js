const exercisesData = [
    {
        id: 'ex_a1_sample_1',
        level: 'A1',
        source: 'Sample',
        type: 'multiple_choice',
        question: 'Come ti chiami?',
        options: ['Io sono Mario', 'Mi chiamo Mario', 'Ho Mario', 'Sono chiamare Mario'],
        correctAnswer: 1,
        explanation: '"Mi chiamo" is the standard way to say "My name is".'
    },
    {
        id: 'ex_a1_sample_2',
        level: 'A1',
        source: 'Sample',
        type: 'fill_in_blank',
        question: 'Io ___ italiano.',
        options: ['sono', 'ho', 'faccio', 'vado'],
        correctAnswer: 0,
        explanation: 'Verb "essere" (to be): Io sono.'
    },
    {
        id: 'ex_a2_sample_1',
        level: 'A2',
        source: 'Sample',
        type: 'multiple_choice',
        question: 'Ieri ___ al cinema.',
        options: ['vado', 'sono andato', 'andrò', 'vada'],
        correctAnswer: 1,
        explanation: 'Passato prossimo is used for completed actions in the past.'
    }
];

// Make it available globally
window.exercisesData = exercisesData;
