window.renderLevelMap = async function () {
    const container = document.createElement('div');
    container.className = 'level-map';

    const progress = await storageService.getProgress();
    // Convert array to map for easier lookup
    const progressMap = new Map(progress.map(p => [p.id, p]));

    container.innerHTML = `
        <div class="hero-section fade-in">
            <h1 class="hero-title">Benvenuto! 🇮🇹</h1>
            <p class="hero-subtitle">Start your journey to fluency. Complete lessons, earn XP, and unlock new levels.</p>
        </div>
        <div class="levels-container"></div>
    `;

    const levelsContainer = container.querySelector('.levels-container');

    // Logic to determine if a level is unlocked
    // A0 is always unlocked. A1 unlocks if A0 is complete, etc.
    let isPreviousLevelComplete = true;

    CURRICULUM.levels.forEach((level, index) => {
        const levelProgress = progressMap.get(level.id) || { completed: false, lessons: [] };
        const isUnlocked = level.id === 'A0' || isPreviousLevelComplete;

        // Check if THIS level is complete to unlock the NEXT one
        // For simplicity, let's say a level is complete if the Quiz is passed (last item)
        const lastLessonId = level.lessons[level.lessons.length - 1]?.id;
        const isLevelComplete = levelProgress.lessons && levelProgress.lessons.includes(lastLessonId);

        // Update for next iteration
        isPreviousLevelComplete = isLevelComplete;

        const levelCard = document.createElement('div');
        levelCard.className = `level-card ${isUnlocked ? 'unlocked' : 'locked'} slide-in`;
        levelCard.style.borderLeft = `5px solid ${level.color}`;
        levelCard.style.animationDelay = `${index * 0.1}s`;

        levelCard.innerHTML = `
            <div class="level-header">
                <span class="level-badge" style="background:${level.color}">${level.id}</span>
                <h2>${level.title}</h2>
                ${isUnlocked ? '' : '🔒'}
            </div>
            <p>${level.description}</p>
            
            ${isUnlocked ? `
                <div class="lessons-list">
                    ${level.lessons.map(lesson => {
            const isDone = levelProgress.lessons && levelProgress.lessons.includes(lesson.id);
            return `
                            <button class="lesson-btn ${isDone ? 'done' : ''}" data-id="${lesson.id}" data-type="${lesson.type}">
                                ${isDone ? '✅' : '⭕'} ${lesson.title}
                            </button>
                        `;
        }).join('')}
                </div>
            ` : '<button class="btn-locked" disabled>Complete previous level to unlock</button>'}
        `;

        levelsContainer.appendChild(levelCard);
    });

    // Event Delegation for Lesson Clicks
    levelsContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('.lesson-btn');
        if (btn) {
            const lessonId = btn.dataset.id;
            const type = btn.dataset.type;
            // Trigger navigation to lesson view (we need to implement this)
            window.app.navigate('lesson', { id: lessonId, type });
        }
    });

    return container;
}
