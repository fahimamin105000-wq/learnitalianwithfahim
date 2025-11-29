window.CURRICULUM = {
    levels: [
        {
            id: 'A0',
            title: 'Ultra Beginner',
            description: 'Start here! Alphabet, pronunciation, and survival phrases.',
            color: 'var(--color-green)',
            lessons: [
                {
                    id: 'a0-study',
                    title: '📚 Vocabulary & Sentences (Study Mode)',
                    type: 'study_material',
                    dataId: 'LEVEL_A0_CONTENT',
                    xp: 50
                },

                {
                    id: 'a0-exam',
                    title: '🏆 Level A0 Final Exam',
                    type: 'final_exam',
                    dataId: 'LEVEL_A0_CONTENT',
                    description: 'Pass with 90% to unlock Level A1. 100 Questions.',
                    xp: 500
                }
            ]
        },
        {
            id: 'A1',
            title: 'Beginner',
            description: 'Basic grammar, present tense, and daily life.',
            color: 'var(--color-primary)',
            locked: true,
            lessons: [
                {
                    id: 'a1-study',
                    title: '📚 Vocabulary & Sentences (Study Mode)',
                    type: 'study_material',
                    dataId: 'LEVEL_A1_CONTENT', // Reference to the global variable
                    xp: 50
                },

                {
                    id: 'a1-exam',
                    title: '🏆 Level A1 Final Exam',
                    type: 'final_exam',
                    dataId: 'LEVEL_A1_CONTENT',
                    description: 'Pass with 90% to unlock Level A2. 100 Questions.',
                    xp: 500
                }
            ]
        },
        {
            id: 'A2',
            title: 'Elementary',
            description: 'Past tense, future tense, and more complex sentences.',
            color: 'var(--color-accent)',
            locked: true,
            lessons: [
                {
                    id: 'a2-study',
                    title: '📚 Vocabulary & Sentences (Study Mode)',
                    type: 'study_material',
                    dataId: 'LEVEL_A2_CONTENT',
                    xp: 50
                },
                {
                    id: 'a2-exam',
                    title: '🏆 Level A2 Final Exam',
                    type: 'final_exam',
                    dataId: 'LEVEL_A2_CONTENT',
                    description: 'Pass with 90% to unlock Level B1. 100 Questions.',
                    xp: 500
                }
            ]
        },
        {
            id: 'B1',
            title: 'Intermediate',
            description: 'Subjunctive, conditional, and fluency building.',
            color: 'var(--color-red)',
            locked: true,
            lessons: [
                {
                    id: 'b1-study',
                    title: '📚 Vocabulary & Sentences (Study Mode)',
                    type: 'study_material',
                    dataId: 'LEVEL_B1_CONTENT',
                    xp: 50
                },
                {
                    id: 'b1-exam',
                    title: '🏆 Level B1 Final Exam',
                    type: 'final_exam',
                    dataId: 'LEVEL_B1_CONTENT',
                    description: 'Pass with 90% to unlock Level B2. 100 Questions.',
                    xp: 500
                }
            ]
        }
    ]
};
