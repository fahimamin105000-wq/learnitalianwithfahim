// Imports removed for non-module support

class App {
    constructor() {
        this.mainContent = document.getElementById('main-content');
        this.navButtons = document.querySelectorAll('.nav-btn');
        this.loginModal = document.getElementById('login-modal');

        this.init();
    }

    async init() {
        await storageService.init();
        authService.restoreSession();
        this.updateUI();
        this.bindEvents();

        // Default Route
        this.navigate('home');
    }

    bindEvents() {
        // Navigation
        document.getElementById('nav-home').addEventListener('click', () => this.navigate('home'));
        document.getElementById('nav-study').addEventListener('click', () => this.navigate('study'));
        document.getElementById('nav-admin').addEventListener('click', () => this.navigate('admin'));

        // Login Modal
        const loginBtn = document.getElementById('nav-login');
        const closeBtn = document.querySelector('.close-modal');
        const submitLogin = document.getElementById('login-submit');

        loginBtn.addEventListener('click', () => {
            if (authService.currentUser) {
                authService.logout();
                this.updateUI();
                this.navigate('home');
            } else {
                this.loginModal.classList.remove('hidden');
            }
        });

        closeBtn.addEventListener('click', () => this.loginModal.classList.add('hidden'));

        submitLogin.addEventListener('click', () => {
            const email = document.getElementById('login-email').value;
            if (email) {
                authService.login(email);
                this.loginModal.classList.add('hidden');
                this.updateUI();
            }
        });
    }

    updateUI() {
        const loginBtn = document.getElementById('nav-login');
        const adminBtn = document.getElementById('nav-admin');

        if (authService.currentUser) {
            loginBtn.textContent = 'Logout';
            if (authService.isAdmin()) {
                adminBtn.classList.remove('hidden');
            } else {
                adminBtn.classList.add('hidden');
            }
        } else {
            loginBtn.textContent = 'Login';
            adminBtn.classList.add('hidden');
        }
    }

    async navigate(page, params = {}) {
        // Update Active Nav
        this.navButtons.forEach(btn => btn.classList.remove('active'));
        const activeBtn = document.getElementById(`nav-${page}`);
        if (activeBtn) activeBtn.classList.add('active');

        this.mainContent.innerHTML = ''; // Clear content

        switch (page) {
            case 'home':
                this.mainContent.appendChild(await renderLevelMap()); // Changed Home to LevelMap for better UX
                break;
            case 'study':
                this.mainContent.appendChild(await renderStudyMaterials());
                break;
            case 'admin':
                if (authService.isAdmin()) {
                    this.mainContent.appendChild(await renderAdmin());
                } else {
                    this.navigate('home');
                }
                break;
            case 'lesson':
                this.mainContent.appendChild(await renderLesson(params));
                break;
            default:
                this.mainContent.innerHTML = '<h1>404 Not Found</h1>';
        }
    }
}

// Start App
document.addEventListener('DOMContentLoaded', () => {
    window.app = new App();
});
