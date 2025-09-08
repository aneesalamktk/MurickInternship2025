// DOM Elements
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = themeToggle.querySelector('i');
const authModal = document.getElementById('auth-modal');
const loginBtn = document.getElementById('login-btn');
const registerBtn = document.getElementById('register-btn');
const closeModal = document.getElementById('close-modal');
const authTabs = document.querySelectorAll('.auth-tab');
const authForms = document.querySelectorAll('.auth-form');
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const profileSection = document.getElementById('profile-section');
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');
const editPersonalBtn = document.getElementById('edit-personal-btn');

// Theme Toggle
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    if (document.body.classList.contains('dark-mode')) {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
        localStorage.setItem('theme', 'dark');
    } else {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
        localStorage.setItem('theme', 'light');
    }
});

// Check for saved theme preference or respect OS preference
const savedTheme = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    document.body.classList.add('dark-mode');
    themeIcon.classList.remove('fa-moon');
    themeIcon.classList.add('fa-sun');
}

// Auth Modal Toggle
loginBtn.addEventListener('click', (e) => {
    e.preventDefault();
    authModal.style.display = 'flex';
    switchTab('login');
});

registerBtn.addEventListener('click', (e) => {
    e.preventDefault();
    authModal.style.display = 'flex';
    switchTab('register');
});

closeModal.addEventListener('click', () => {
    authModal.style.display = 'none';
    clearErrors();
});

authModal.addEventListener('click', (e) => {
    if (e.target === authModal) {
        authModal.style.display = 'none';
        clearErrors();
    }
});

// Auth Tabs
authTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const tabId = tab.getAttribute('data-tab');
        switchTab(tabId);
    });
});

function switchTab(tabId) {
    authTabs.forEach(tab => {
        if (tab.getAttribute('data-tab') === tabId) {
            tab.classList.add('active');
        } else {
            tab.classList.remove('active');
        }
    });
    
    authForms.forEach(form => {
        if (form.id === `${tabId}-form`) {
            form.classList.add('active');
        } else {
            form.classList.remove('active');
        }
    });
}

// Form Validation
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    let isValid = true;
    
    if (!validateEmail(email)) {
        document.getElementById('login-email-error').style.display = 'block';
        isValid = false;
    } else {
        document.getElementById('login-email-error').style.display = 'none';
    }
    
    if (password.trim() === '') {
        document.getElementById('login-password-error').style.display = 'block';
        isValid = false;
    } else {
        document.getElementById('login-password-error').style.display = 'none';
    }
    
    if (isValid) {
        // Simulate login success
        authModal.style.display = 'none';
        profileSection.style.display = 'block';
        updateProfile('John Doe', 'Student', 'john.doe@example.com');
        clearErrors();
    }
});

registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('register-name').value;
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;
    const role = document.getElementById('register-role').value;
    let isValid = true;
    
    if (name.trim() === '') {
        document.getElementById('register-name-error').style.display = 'block';
        isValid = false;
    } else {
        document.getElementById('register-name-error').style.display = 'none';
    }
    
    if (!validateEmail(email)) {
        document.getElementById('register-email-error').style.display = 'block';
        isValid = false;
    } else {
        document.getElementById('register-email-error').style.display = 'none';
    }
    
    if (password.length < 6) {
        document.getElementById('register-password-error').style.display = 'block';
        isValid = false;
    } else {
        document.getElementById('register-password-error').style.display = 'none';
    }
    
    if (isValid) {
        // Simulate registration success
        authModal.style.display = 'none';
        profileSection.style.display = 'block';
        updateProfile(name, role, email);
        clearErrors();
    }
});

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function clearErrors() {
    document.querySelectorAll('.error-message').forEach(error => {
        error.style.display = 'none';
    });
}

function updateProfile(name, role, email) {
    document.getElementById('profile-name').textContent = name;
    document.getElementById('profile-role').textContent = role;
    document.getElementById('profile-email').textContent = email;
    document.getElementById('info-name').textContent = name;
    document.getElementById('info-email').textContent = email;
    document.getElementById('info-role').textContent = role;
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
});

// Profile edit functionality
editPersonalBtn.addEventListener('click', () => {
    alert('Edit functionality would be implemented here with a backend connection.');
});