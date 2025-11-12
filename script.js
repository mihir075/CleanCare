// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Form submission handling
const bookingForm = document.querySelector('.booking-form');
const contactForm = document.querySelector('.contact-form form');

// Set minimum date to today
const pickupDateInput = document.getElementById('pickup-date');
if (pickupDateInput) {
    const today = new Date().toISOString().split('T')[0];
    pickupDateInput.setAttribute('min', today);
}

// Booking form submission
if (bookingForm) {
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);
        
        // Basic validation
        if (!data.name || !data.phone || !data.email || !data.service || !data['pickup-date'] || !data['pickup-time'] || !data.address) {
            alert('Please fill in all required fields.');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            alert('Please enter a valid email address.');
            return;
        }
        
        // Phone validation (basic)
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        if (!phoneRegex.test(data.phone.replace(/\D/g, ''))) {
            alert('Please enter a valid phone number.');
            return;
        }
        
        // Success message
        alert('Thank you! Your pickup has been scheduled. We will contact you shortly to confirm the details.');
        
        // Reset form
        this.reset();
        
        // In a real application, you would send this data to your server
        console.log('Booking data:', data);
    });
}

// Contact form submission
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);
        
        // Basic validation
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const message = this.querySelector('textarea').value;
        
        if (!name || !email || !message) {
            alert('Please fill in all fields.');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address.');
            return;
        }
        
        // Success message
        alert('Thank you for your message! We will get back to you soon.');
        
        // Reset form
        this.reset();
        
        // In a real application, you would send this data to your server
        console.log('Contact data:', { name, email, message });
    });
}

// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = '#fff';
        header.style.backdropFilter = 'none';
    }
});

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.service-card, .step, .pricing-card, .contact-item');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Price calculator (optional feature)
function calculatePrice(service, weight = 1) {
    const prices = {
        'laundry': 2.50,
        'dry-cleaning': 8.00,
        'household': 15.00
    };
    
    return prices[service] * weight;
}

// Utility function to format phone numbers
function formatPhoneNumber(phoneNumber) {
    const cleaned = phoneNumber.replace(/\D/g, '');
    const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
    if (match) {
        return '(' + match[1] + ') ' + match[2] + '-' + match[3];
    }
    return phoneNumber;
}

// Auto-format phone number input
const phoneInput = document.getElementById('phone');
if (phoneInput) {
    phoneInput.addEventListener('input', function(e) {
        const formatted = formatPhoneNumber(e.target.value);
        e.target.value = formatted;
    });
}

// Language Toggle Functionality
let currentLanguage = 'en'; // Default language is English

const languageToggle = document.getElementById('languageToggle');
const currentLangSpan = document.getElementById('currentLang');

if (languageToggle) {
    languageToggle.addEventListener('click', function() {
        // Toggle language
        currentLanguage = currentLanguage === 'en' ? 'gu' : 'en';
        
        // Update button text
        currentLangSpan.textContent = currentLanguage === 'en' ? 'EN' : 'ગુ';
        
        // Update all elements with data attributes
        const elements = document.querySelectorAll('[data-en][data-gu]');
        
        elements.forEach(element => {
            const enText = element.getAttribute('data-en');
            const guText = element.getAttribute('data-gu');
            
            if (currentLanguage === 'en') {
                element.textContent = enText;
            } else {
                element.textContent = guText;
            }
        });
        
        // Save language preference
        localStorage.setItem('preferredLanguage', currentLanguage);
    });
}

// Load saved language preference on page load
document.addEventListener('DOMContentLoaded', function() {
    const savedLanguage = localStorage.getItem('preferredLanguage');
    
    if (savedLanguage && savedLanguage === 'gu') {
        // Trigger language toggle to switch to Gujarati
        if (languageToggle) {
            languageToggle.click();
        }
    }
});