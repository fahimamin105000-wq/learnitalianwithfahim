window.renderHome = async function () {
    const container = document.createElement('div');
    container.className = 'home-page';

    container.innerHTML = `
        <section class="hero">
            <h1>Benvenuto! Ready to learn Italian? 🇮🇹</h1>
            <p>Start your journey from Beginner (A0) to Intermediate (B1).</p>
        </section>

        <section class="levels-track">
            <!-- Levels will be dynamically generated here -->
            <div class="level-card locked">
                <div class="level-header">
                    <span class="level-badge">A0</span>
                    <h2>Ultra Beginner</h2>
                </div>
                <p>The basics: Alphabet, Greetings, Survival Phrases.</p>
                <button class="btn-start" disabled>Coming Soon</button>
            </div>
             <div class="level-card locked">
                <div class="level-header">
                    <span class="level-badge">A1</span>
                    <h2>Beginner</h2>
                </div>
                <p>Basic grammar, daily conversations, present tense.</p>
                <button class="btn-start" disabled>Locked</button>
            </div>
        </section>
    `;
    return container;
}
