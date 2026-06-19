// Carousel Logic
let slideIndex = 0;
const slides = document.querySelectorAll('.carousel-slide');

function showSlides() {
    slides.forEach((slide, index) => {
        slide.style.transform = `translateX(${(index - slideIndex) * 100}%)`;
    });
}

function moveSlide(n) {
    slideIndex += n;
    if (slideIndex >= slides.length) {
        slideIndex = 0;
    }
    if (slideIndex < 0) {
        slideIndex = slides.length - 1;
    }
    showSlides();
}

// Auto slide every 3 seconds
setInterval(() => {
    moveSlide(1);
}, 3000);

// Initialize carousel
showSlides();

// Modal Logic
function toggleLogin() {
    const modal = document.getElementById('loginModal');
    if (modal.style.display === "block") {
        modal.style.display = "none";
    } else {
        modal.style.display = "block";
    }
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('loginModal');
    if (event.target === modal) {
        modal.style.display = "none";
    }
}

// Auth Logic
function checkLoginState() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const loginBtn = document.getElementById('loginBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    
    if (isLoggedIn === 'true') {
        if(loginBtn) loginBtn.style.display = 'none';
        if(logoutBtn) logoutBtn.style.display = 'block';
    } else {
        if(loginBtn) loginBtn.style.display = 'block';
        if(logoutBtn) logoutBtn.style.display = 'none';
    }
}

function login() {
    localStorage.setItem('isLoggedIn', 'true');
    checkLoginState();
    toggleLogin(); // close modal
    alert('You have logged in successfully!');
}

function logout() {
    localStorage.setItem('isLoggedIn', 'false');
    checkLoginState();
    alert('You have been logged out.');
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    checkLoginState();
});

