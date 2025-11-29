class AuthService {
    constructor() {
        this.currentUser = null;
        this.adminEmail = 'fahimamin105000@gmail.com';
    }

    login(email) {
        this.currentUser = { email };
        localStorage.setItem('user_email', email);
        return this.currentUser;
    }

    logout() {
        this.currentUser = null;
        localStorage.removeItem('user_email');
    }

    isAdmin() {
        return this.currentUser && this.currentUser.email === this.adminEmail;
    }

    restoreSession() {
        const email = localStorage.getItem('user_email');
        if (email) {
            this.currentUser = { email };
        }
        return this.currentUser;
    }
}

window.authService = new AuthService();
