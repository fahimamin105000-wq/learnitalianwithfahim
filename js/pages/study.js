window.renderStudyMaterials = async function () {
    const container = document.createElement('div');
    container.className = 'study-page';

    container.innerHTML = `
        <header class="page-header">
            <h1>Study Materials 📚</h1>
            <p>Downloadable resources to help you learn.</p>
        </header>
        
        <div id="materials-grid" class="materials-grid">
            <p>Loading materials...</p>
        </div>
    `;

    const grid = container.querySelector('#materials-grid');
    const uploads = await storageService.getUploads();

    // Render Uploads
    if (uploads.length === 0) {
        grid.innerHTML = `
            <div class="empty-state">
                <p>No materials uploaded yet. Check back later!</p>
            </div>
        `;
    } else {
        grid.innerHTML = uploads.map(item => {
            const url = URL.createObjectURL(item.file);
            return `
            <div class="material-card">
                <div class="material-icon">
                    ${item.type === 'pdf' ? '📄' : '🖼️'}
                </div>
                <div class="material-content">
                    <h3>${item.title}</h3>
                    <span class="date">Added: ${new Date(item.date).toLocaleDateString()}</span>
                    <a href="${url}" download="${item.file.name}" class="btn-download">
                        Download ${item.type.toUpperCase()}
                    </a>
                    ${item.type === 'image' ? `<button class="btn-preview" onclick="window.open('${url}')">Preview</button>` : ''}
                </div>
            </div>
        `}).join('');
    }

    // Exercises removed as per user request
    return container;
}
