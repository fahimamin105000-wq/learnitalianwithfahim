window.renderQuiz = async function (lesson, onComplete) {
    const container = document.createElement('div');
    container.className = 'quiz-container';

    let currentQuestionIndex = 0;
    let score = 0;
    let questions = [];
    const PASS_THRESHOLD = lesson.type === 'final_exam' ? 90 : 70;

    // Generate Questions if Final Exam
    if (lesson.type === 'final_exam') {
        questions = generateQuestions(lesson.dataId, 1);
    } else {
        questions = lesson.questions;
    }

    function showQuestion() {
        const q = questions[currentQuestionIndex];
        container.innerHTML = `
            <div class="quiz-progress">Question ${currentQuestionIndex + 1} / ${questions.length}</div>
            <h3 class="quiz-question">${q.question}</h3>
            <div class="quiz-options">
                ${q.options.map((opt, idx) => `
                    <button class="quiz-option" data-index="${idx}">${opt}</button>
                `).join('')}
            </div>
        `;

        container.querySelectorAll('.quiz-option').forEach(btn => {
            btn.addEventListener('click', (e) => handleAnswer(Number(e.target.dataset.index), e.target));
        });
    }

    function handleAnswer(selectedIndex, btn) {
        const q = questions[currentQuestionIndex];
        const isCorrect = selectedIndex === q.correct;

        // Disable all buttons
        const allBtns = container.querySelectorAll('.quiz-option');
        allBtns.forEach(b => b.disabled = true);

        // Highlight selected
        if (isCorrect) {
            btn.classList.add('correct');
            score++;
        } else {
            btn.classList.add('wrong');
            // Show correct answer
            allBtns[q.correct].classList.add('correct');
        }

        // Show Next Button
        const nextBtn = document.createElement('button');
        nextBtn.className = 'btn-primary btn-next fade-in';
        nextBtn.textContent = currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'Finish Exam';
        nextBtn.style.marginTop = '1rem';

        nextBtn.addEventListener('click', () => {
            if (currentQuestionIndex < questions.length - 1) {
                currentQuestionIndex++;
                showQuestion();
            } else {
                showResults();
            }
        });

        container.querySelector('.quiz-options').appendChild(nextBtn);
    }

    function showResults() {
        // Clear container first to ensure clean state
        container.innerHTML = '';

        const percentage = Math.round((score / questions.length) * 100);
        const passed = percentage >= PASS_THRESHOLD;

        const resultDiv = document.createElement('div');
        resultDiv.className = `quiz-results ${passed ? 'passed' : 'failed'} fade-in`;
        resultDiv.innerHTML = `
            <h2>${passed ? 'Benissimo! 🎉' : 'Riprova (Try Again) 😔'}</h2>
            <p class="score-text">You scored ${percentage}%</p>
            <p class="score-details">(${score} out of ${questions.length} correct)</p>
            <p class="pass-mark">Pass mark: ${PASS_THRESHOLD}%</p>
            <button id="btn-finish" class="btn-primary">${passed ? 'Finish' : 'Retry'}</button>
        `;

        container.appendChild(resultDiv);

        container.querySelector('#btn-finish').addEventListener('click', () => {
            if (passed) {
                onComplete(percentage);
            } else {
                // Reset
                currentQuestionIndex = 0;
                score = 0;
                // Regenerate questions if it's a dynamic exam for variety
                if (lesson.type === 'final_exam') {
                    questions = generateQuestions(lesson.dataId, 100);
                }
                showQuestion();
            }
        });
    }

    function generateQuestions(dataId, count) {
        const data = window[dataId];
        if (!data) return [];

        const generated = [];
        const allItems = [...data.words, ...data.sentences];

        for (let i = 0; i < count; i++) {
            // Pick a random item
            const item = allItems[Math.floor(Math.random() * allItems.length)];
            const isWord = !item.it.includes(' '); // Simple heuristic, or check data structure

            // Create Distractors
            const distractors = [];
            while (distractors.length < 3) {
                const d = allItems[Math.floor(Math.random() * allItems.length)];
                if (d.en !== item.en && !distractors.includes(d.en)) {
                    distractors.push(d.en);
                }
            }

            // Shuffle options
            const options = [...distractors, item.en];
            // Fisher-Yates shuffle
            for (let j = options.length - 1; j > 0; j--) {
                const k = Math.floor(Math.random() * (j + 1));
                [options[j], options[k]] = [options[k], options[j]];
            }

            generated.push({
                question: `Translate: "${item.it}"`,
                options: options,
                correct: options.indexOf(item.en)
            });
        }
        return generated;
    }

    showQuestion();
    return container;
}
