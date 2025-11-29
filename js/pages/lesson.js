window.renderLesson = async function (params) {
    const container = document.createElement('div');
    container.className = 'lesson-page';

    // Find the lesson in the curriculum
    let lesson = null;
    let levelId = null;

    for (const level of CURRICULUM.levels) {
        const found = level.lessons.find(l => l.id === params.id);
        if (found) {
            lesson = found;
            levelId = level.id;
            break;
        }
    }

    if (!lesson) {
        container.innerHTML = '<h1>Lesson not found</h1><button onclick="window.app.navigate(\'home\')">Back to Map</button>';
        return container;
    }

    // Header
    container.innerHTML = `
        <header class="lesson-header">
            <button class="btn-back" id="btn-back">← Back</button>
            <h1>${lesson.title}</h1>
            <span class="xp-badge">${lesson.xp} XP</span>
        </header>
        <div class="lesson-content-wrapper"></div>
    `;

    const contentWrapper = container.querySelector('.lesson-content-wrapper');

    // Back Button Logic
    container.querySelector('#btn-back').addEventListener('click', () => {
        window.app.navigate('home');
    });

    // Helper to mark lesson as complete
    async function completeLesson(lvlId, lsnId) {
        // Save Progress
        const currentProgress = await storageService.getProgress();
        let levelProgress = currentProgress.find(p => p.id === lvlId) || { id: lvlId, lessons: [] };

        if (!levelProgress.lessons.includes(lsnId)) {
            levelProgress.lessons.push(lsnId);
            await storageService.saveProgress(lvlId, levelProgress);
            alert(`Lesson Complete! +${lesson.xp} XP`);
        } else {
            alert('Lesson already completed!');
        }

        window.app.navigate('home');
    }

    // Render Content based on Type
    if (lesson.type === 'quiz' || lesson.type === 'final_exam') {
        // Pass the completion callback to the quiz component
        contentWrapper.appendChild(await renderQuiz(lesson, async (score) => {
            const passThreshold = lesson.type === 'final_exam' ? 90 : 70;
            if (score >= passThreshold) {
                await completeLesson(levelId, lesson.id);
            } else {
                alert(`You scored ${score}%. You need ${passThreshold}% to pass.`);
            }
        }));
    } else if (lesson.type === 'study_material') {
        renderStudyMaterial(lesson, contentWrapper, () => completeLesson(levelId, lesson.id));
    } else {
        // Standard Lesson
        const lessonContent = document.createElement('div');
        lessonContent.className = 'lesson-body';
        lessonContent.innerHTML = lesson.content;

        const completeBtn = document.createElement('button');
        completeBtn.className = 'btn-primary btn-complete';
        completeBtn.textContent = 'Complete Lesson';
        completeBtn.addEventListener('click', async () => {
            await completeLesson(levelId, lesson.id);
        });

        lessonContent.appendChild(completeBtn);
        contentWrapper.appendChild(lessonContent);
    }

    return container;
};

function renderStudyMaterial(lesson, container, onComplete) {
    const data = window[lesson.dataId];
    if (!data) {
        container.innerHTML = '<p class="error">Error: Content not found. Please ensure data file is loaded.</p>';
        return;
    }

    const studyDiv = document.createElement('div');
    studyDiv.className = 'study-container fade-in';

    studyDiv.innerHTML = `
        <div class="study-tabs">
            <button class="tab-btn active" data-tab="vocab">Vocabulary (${data.words.length})</button>
            <button class="tab-btn" data-tab="sentences">Sentences (${data.sentences.length})</button>
        </div>

        <div id="vocab-tab" class="tab-content active">
            ${renderGroupedContent(data.words, 'vocab')}
        </div>

        <div id="sentences-tab" class="tab-content hidden">
            ${renderGroupedContent(data.sentences, 'sentence')}
        </div>

        <button id="complete-study-btn" class="btn-primary" style="margin-top: 2rem;">Mark as Studied</button>
    `;

    // Tab Logic
    const tabs = studyDiv.querySelectorAll('.tab-btn');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            studyDiv.querySelectorAll('.tab-content').forEach(c => c.classList.add('hidden'));

            tab.classList.add('active');
            const target = tab.dataset.tab;
            studyDiv.querySelector(`#${target}-tab`).classList.remove('hidden');
        });
    });

    studyDiv.querySelector('#complete-study-btn').addEventListener('click', onComplete);
    container.appendChild(studyDiv);
}

function renderGroupedContent(items, type) {
    // Get unique categories
    const categories = [...new Set(items.map(item => item.category))].sort();

    return categories.map(cat => `
        <div class="category-section">
            <h3 class="category-title">${cat.charAt(0).toUpperCase() + cat.slice(1).replace(/_/g, ' ')}</h3>
            <div class="${type === 'vocab' ? 'vocab-grid' : 'sentences-list'}">
                ${items.filter(item => item.category === cat).map(item => {
        if (type === 'vocab') {
            return `
                            <div class="vocab-card">
                                <div class="vocab-it">${item.it}</div>
                                <div class="vocab-en">${item.en}</div>
                                <div class="vocab-meta">${item.type}</div>
                            </div>
                        `;
        } else {
            return `
                            <div class="sentence-item">
                                ${item.image ? `<img src="${item.image}" alt="${item.en}" class="sentence-img">` : ''}
                                <div class="sentence-content">
                                    <div class="sentence-it">${item.it}</div>
                                    <div class="sentence-en">${item.en}</div>
                                </div>
                            </div>
                        `;
        }
    }).join('')}
            </div>
        </div>
    `).join('');
}
