// Slideshow functionality
let slideIndex = 0;
showSlides(slideIndex);

function plusSlides(n) {
    showSlides(slideIndex += n);
}

function currentSlide(n) {
    showSlides(slideIndex = n);
}

function showSlides(n) {
    let i;
    const slides = document.getElementsByClassName("slide");
    const dots = document.getElementsByClassName("slideshow-dot");
    
    if (n >= slides.length) { slideIndex = 0; }
    if (n < 0) { slideIndex = slides.length - 1; }
    
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    
    for (i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active", "");
    }
    
    slides[slideIndex].style.display = "block";
    dots[slideIndex].className += " active";
}

// Auto slideshow
let slideInterval = setInterval(() => {
    plusSlides(1);
}, 5000);

// Pause slideshow on hover
const slideshowContainer = document.querySelector('.slideshow-container');
slideshowContainer.addEventListener('mouseenter', () => {
    clearInterval(slideInterval);
});

slideshowContainer.addEventListener('mouseleave', () => {
    slideInterval = setInterval(() => {
        plusSlides(1);
    }, 5000);
});

// Create slideshow navigation dots
function createSlideshowDots() {
    const slides = document.getElementsByClassName("slide");
    const navContainer = document.getElementById("slideshowNav");
    
    for (let i = 0; i < slides.length; i++) {
        const dot = document.createElement("div");
        dot.className = "slideshow-dot";
        dot.addEventListener("click", () => currentSlide(i));
        navContainer.appendChild(dot);
    }
    
    // Initialize first dot as active
    const dots = document.getElementsByClassName("slideshow-dot");
    if (dots.length > 0) {
        dots[0].className += " active";
    }
}

// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    mainNav.classList.toggle('active');
});

// Header scroll effect
const header = document.getElementById('mainHeader');
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        header.classList.add('header-scrolled');
    } else {
        header.classList.remove('header-scrolled');
    }
});

// Back to top button
const backToTopButton = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTopButton.classList.add('visible');
    } else {
        backToTopButton.classList.remove('visible');
    }
});

backToTopButton.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Animation on scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.animate-fade-in, .animate-fade-in-up');
    
    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (elementPosition < screenPosition) {
            element.style.opacity = 1;
            element.style.transform = 'translateY(0)';
        }
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    createSlideshowDots();
    
    // Set initial opacity for animated elements
    const animatedElements = document.querySelectorAll('.animate-fade-in, .animate-fade-in-up');
    animatedElements.forEach(el => {
        el.style.opacity = 0;
        if (el.classList.contains('animate-fade-in-up')) {
            el.style.transform = 'translateY(20px)';
        }
    });
    
    // Listen for scroll events
    window.addEventListener('scroll', animateOnScroll);
    // Trigger once on load in case elements are already in view
    animateOnScroll();
});

// Form validation for newsletter
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = newsletterForm.querySelector('input[type="email"]');
        
        if (emailInput.value && isValidEmail(emailInput.value)) {
            alert('Cảm ơn bạn đã đăng ký nhận tin từ Bánh Cuốn Như Thảo!');
            emailInput.value = '';
        } else {
            alert('Vui lòng nhập địa chỉ email hợp lệ.');
        }
    });
}

function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}