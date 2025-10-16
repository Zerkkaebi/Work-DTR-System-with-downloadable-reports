// DOM Elements
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const showSignupLink = document.getElementById('showSignup');
const showLoginLink = document.getElementById('showLogin');
const togglePasswordBtns = document.querySelectorAll('.toggle-password');
const alertModal = document.getElementById('alertModal');
const modalMessage = document.getElementById('modalMessage');
const closeModal = document.querySelector('.close-modal');

// Demo user data (in a real app, this would be in a database)
const demoUser = {
    id: 'LCH001',
    name: 'Juan dela Cruz',
    email: 'juan.delacruz@jacolbelechon.com',
    password: 'password123', // In a real app, this would be hashed
    department: 'Kitchen Operations',
    position: 'Head Roaster',
    phone: '+63 912 345 6789'
};

// Form Switching
showSignupLink.addEventListener('click', (e) => {
    e.preventDefault();
    loginForm.classList.remove('active');
    signupForm.classList.add('active');
});

showLoginLink.addEventListener('click', (e) => {
    e.preventDefault();
    signupForm.classList.remove('active');
    loginForm.classList.add('active');
});

// Password Visibility Toggle
togglePasswordBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const input = btn.previousElementSibling;
        if (input.type === 'password') {
            input.type = 'text';
            btn.classList.replace('fa-eye', 'fa-eye-slash');
        } else {
            input.type = 'password';
            btn.classList.replace('fa-eye-slash', 'fa-eye');
        }
    });
});

// Modal Functions
function showAlert(message) {
    modalMessage.textContent = message;
    alertModal.style.display = 'block';
}

closeModal.addEventListener('click', () => {
    alertModal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === alertModal) {
        alertModal.style.display = 'none';
    }
});

// Form Validation
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePassword(password) {
    return password.length >= 8;
}

function validatePhone(phone) {
    const re = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4}$/;
    return re.test(phone);
}

// Login Handler
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    // Demo authentication
    if (email === demoUser.email && password === demoUser.password) {
        showAlert('Login successful!');
        loginForm.reset();
    } else {
        showAlert('Invalid email or password');
    }
});

// Signup Handler
signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const employeeId = document.getElementById('employeeId').value;
    const phone = document.getElementById('signupPhone').value;
    const department = document.getElementById('department').value;

    // Basic validation
    if (password !== confirmPassword) {
        showAlert('Passwords do not match');
        return;
    }

    // Show success message and switch to login form
    showAlert('Registration successful! Please log in.');
    signupForm.reset();
    signupForm.classList.remove('active');
    loginForm.classList.add('active');
}); 