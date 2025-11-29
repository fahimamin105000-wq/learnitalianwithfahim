window.renderAdmin = async function () {
    const container = document.createElement('div');
    container.className = 'admin-panel';

    container.innerHTML = `
        <header class="page-header">
            <h1>Admin Dashboard 🛡️</h1>
            <p>Manage study materials and content.</p>
        </header>

        <div class="admin-grid">
            <!-- Upload Section -->
            <div class="card upload-card">
                <h2>Upload Material</h2>
                <form id="upload-form">
                    <div class="form-group">
                        <label>Title</label>
                        <input type="text" id="upload-title" placeholder="e.g., A1 Grammar Guide" required>
                    </div>
                    <div class="form-group">
                        <label>Type</label>
                        <select id="upload-type">
                            <option value="pdf">PDF Document</option>
                            <option value="image">Image</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>File</label>
                        <input type="file" id="upload-file" required>
                    </div>
                    <button type="submit" class="btn-primary">Upload Item</button>
                </form>
            </div>

            <!-- Manage Section -->
            <div class="card manage-card">
                <h2>Existing Uploads</h2>
                <div id="admin-uploads-list" class="uploads-list">
                    <p>Loading...</p>
                </div>
            </div>
        </div>
    `;

    // Event Listeners
    const form = container.querySelector('#upload-form');
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const title = container.querySelector('#upload-title').value;
        const type = container.querySelector('#upload-type').value;
        const fileInput = container.querySelector('#upload-file');
        const file = fileInput.files[0];

        if (file) {
            try {
                await storageService.saveUpload(file, title, type);
                alert('Upload successful!');
                form.reset();
                refreshList();
            } catch (err) {
                console.error(err);
                alert('Error uploading file.');
            }
        }
    });

    // Helper to refresh list
    async function refreshList() {
        const listContainer = container.querySelector('#admin-uploads-list');
        const uploads = await storageService.getUploads();

        if (uploads.length === 0) {
            listContainer.innerHTML = '<p>No uploads found.</p>';
            return;
        }

        listContainer.innerHTML = uploads.map(item => `
            <div class="upload-item">
                <div class="upload-info">
                    <strong>${item.title}</strong>
                    <span class="badge ${item.type}">${item.type.toUpperCase()}</span>
                </div>
                <button class="btn-delete" data-id="${item.id}">Delete</button>
            </div>
        `).join('');

        // Bind Delete Buttons
        listContainer.querySelectorAll('.btn-delete').forEach(btn => {
            btn.addEventListener('click', async () => {
                if (confirm('Are you sure?')) {
                    await storageService.deleteUpload(Number(btn.dataset.id));
                    refreshList();
                }
            });
        });
    }

    // Initial Load
    refreshList();

    return container;
}
