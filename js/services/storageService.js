const DB_NAME = 'LearnItalianDB';
const DB_VERSION = 1;

class StorageService {
    constructor() {
        this.db = null;
    }

    async init() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(DB_NAME, DB_VERSION);

            request.onerror = (event) => {
                console.error("IndexedDB error:", event.target.error);
                reject(event.target.error);
            };

            request.onsuccess = (event) => {
                this.db = event.target.result;
                console.log("IndexedDB initialized");
                resolve(this.db);
            };

            request.onupgradeneeded = (event) => {
                const db = event.target.result;

                // Store for User Progress
                if (!db.objectStoreNames.contains('progress')) {
                    db.createObjectStore('progress', { keyPath: 'id' });
                }

                // Store for Admin Uploads (PDFs/Images)
                if (!db.objectStoreNames.contains('uploads')) {
                    const uploadStore = db.createObjectStore('uploads', { keyPath: 'id', autoIncrement: true });
                    uploadStore.createIndex('type', 'type', { unique: false });
                    uploadStore.createIndex('date', 'date', { unique: false });
                }
            };
        });
    }

    // --- Uploads (Admin) ---
    async saveUpload(file, title, type) {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction(['uploads'], 'readwrite');
            const store = transaction.objectStore('uploads');

            const upload = {
                title,
                type, // 'pdf' or 'image'
                file, // Blob/File object
                date: new Date().toISOString()
            };

            const request = store.add(upload);

            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    async getUploads() {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction(['uploads'], 'readonly');
            const store = transaction.objectStore('uploads');
            const request = store.getAll();

            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    async deleteUpload(id) {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction(['uploads'], 'readwrite');
            const store = transaction.objectStore('uploads');
            const request = store.delete(id);

            request.onsuccess = () => resolve();
            request.onerror = () => reject(request.error);
        });
    }

    // --- Progress (User) ---
    async saveProgress(levelId, data) {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction(['progress'], 'readwrite');
            const store = transaction.objectStore('progress');
            const request = store.put({ id: levelId, ...data });

            request.onsuccess = () => resolve();
            request.onerror = () => reject(request.error);
        });
    }

    async getProgress() {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction(['progress'], 'readonly');
            const store = transaction.objectStore('progress');
            const request = store.getAll();

            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }
}

window.storageService = new StorageService();
