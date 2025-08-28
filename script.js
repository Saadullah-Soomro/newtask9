// TaskFlow Pro Landing Page JavaScript
// Minimal JavaScript for form validation, mobile nav, scroll effects, and dark mode

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initMobileNavigation();
    initThemeToggle();
    initScrollEffects();
    initFormValidation();
    initScrollToTop();
    initModal();
    initSmoothScrolling();
});

/**
 * Mobile Navigation Toggle
 */
function initMobileNavigation() {
    const mobileToggle = document.getElementById('mobile-toggle');
    const nav = document.getElementById('nav');
    
    if (!mobileToggle || !nav) return;
    
    mobileToggle.addEventListener('click', function() {
        mobileToggle.classList.toggle('active');
        nav.classList.toggle('active');
        
        // Update aria-expanded for accessibility
        const isExpanded = nav.classList.contains('active');
        mobileToggle.setAttribute('aria-expanded', isExpanded);
    });
    
    // Close mobile menu when clicking on nav links
    const navLinks = nav.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileToggle.classList.remove('active');
            nav.classList.remove('active');
            mobileToggle.setAttribute('aria-expanded', 'false');
        });
    });
}

/**
 * Dark/Light Theme Toggle
 */
function initThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    
    if (!themeToggle) return;
    
    // Load saved theme preference or default to light mode
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeToggleIcon(savedTheme);
    
    themeToggle.addEventListener('click', function() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeToggleIcon(newTheme);
    });
}

/**
 * Update theme toggle icon
 */
function updateThemeToggleIcon(theme) {
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
    }
}

/**
 * Scroll Effects - Animate elements on scroll
 */
function initScrollEffects() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);
    
    // Observe all fade-in and slide-in elements
    const animatedElements = document.querySelectorAll('.fade-in, .slide-in');
    animatedElements.forEach(el => observer.observe(el));
}

/**
 * Form Validation
 */
function initFormValidation() {
    initNewsletterValidation();
    initContactFormValidation();
}

/**
 * Newsletter Form Validation
 */
function initNewsletterValidation() {
    const form = document.getElementById('newsletter-form');
    const emailInput = document.getElementById('newsletter-email');
    const errorElement = document.getElementById('newsletter-error');
    const successElement = document.getElementById('newsletter-success');
    
    if (!form || !emailInput || !errorElement || !successElement) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Clear previous messages
        clearMessages(errorElement, successElement);
        
        const email = emailInput.value.trim();
        
        // Validate email
        if (!email) {
            showError(errorElement, emailInput, 'Email address is required.');
            return;
        }
        
        if (!isValidEmail(email)) {
            showError(errorElement, emailInput, 'Please enter a valid email address.');
            return;
        }
        
        // Success
        showSuccess(successElement, emailInput, 'Thank you for subscribing! You will receive updates soon.');
        emailInput.value = '';
    });
}

/**
 * Contact Form Validation
 */
function initContactFormValidation() {
    const form = document.getElementById('contact-form');
    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const messageInput = document.getElementById('contact-message');
    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const messageError = document.getElementById('message-error');
    const successElement = document.getElementById('contact-success');
    
    if (!form || !nameInput || !emailInput || !messageInput) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Clear previous messages
        clearMessages(nameError, emailError, messageError, successElement);
        
        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const message = messageInput.value.trim();
        
        let isValid = true;
        
        // Validate name
        if (!name) {
            showError(nameError, nameInput, 'Name is required.');
            isValid = false;
        }
        
        // Validate email
        if (!email) {
            showError(emailError, emailInput, 'Email address is required.');
            isValid = false;
        } else if (!isValidEmail(email)) {
            showError(emailError, emailInput, 'Please enter a valid email address.');
            isValid = false;
        }
        
        // Validate message
        if (!message) {
            showError(messageError, messageInput, 'Message is required.');
            isValid = false;
        } else if (message.length < 10) {
            showError(messageError, messageInput, 'Message must be at least 10 characters long.');
            isValid = false;
        }
        
        if (isValid) {
            // Show success modal
            showModal('Your message has been sent successfully! We will get back to you soon.');
            
            // Clear form
            nameInput.value = '';
            emailInput.value = '';
            messageInput.value = '';
        }
    });
}

/**
 * Email validation helper
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Show error message and update input state
 */
function showError(errorElement, inputElement, message) {
    if (errorElement) {
        errorElement.textContent = message;
    }
    if (inputElement) {
        inputElement.setAttribute('aria-invalid', 'true');
    }
}

/**
 * Show success message and update input state
 */
function showSuccess(successElement, inputElement, message) {
    if (successElement) {
        successElement.textContent = message;
    }
    if (inputElement) {
        inputElement.setAttribute('aria-invalid', 'false');
    }
}

/**
 * Clear all error and success messages
 */
function clearMessages(...elements) {
    elements.forEach(element => {
        if (element) {
            element.textContent = '';
        }
    });
    
    // Reset aria-invalid on all form inputs
    const inputs = document.querySelectorAll('input[aria-invalid], textarea[aria-invalid]');
    inputs.forEach(input => {
        input.setAttribute('aria-invalid', 'false');
    });
}

/**
 * Scroll to Top Button
 */
function initScrollToTop() {
    const scrollToTopBtn = document.getElementById('scroll-to-top');
    
    if (!scrollToTopBtn) return;
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.classList.add('visible');
        } else {
            scrollToTopBtn.classList.remove('visible');
        }
    });
    
    // Smooth scroll to top when clicked
    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/**
 * Modal Functionality
 */
function initModal() {
    const modal = document.getElementById('success-modal');
    const modalClose = document.getElementById('modal-close');
    const modalMessage = document.getElementById('modal-message');
    
    if (!modal || !modalClose || !modalMessage) return;
    
    // Close modal when clicking close button
    modalClose.addEventListener('click', function() {
        hideModal();
    });
    
    // Close modal when clicking outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            hideModal();
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('show')) {
            hideModal();
        }
    });
    
    function hideModal() {
        modal.classList.remove('show');
        document.body.style.overflow = '';
    }
    
    // Make showModal function available globally
    window.showModal = function(message) {
        modalMessage.textContent = message;
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
        
        // Auto-close after 5 seconds
        setTimeout(hideModal, 5000);
    };
}

/**
 * Smooth Scrolling for Navigation Links
 */
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerOffset = 80; // Account for sticky header
                const elementPosition = targetSection.offsetTop;
                const offsetPosition = elementPosition - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Enhanced Scroll Effects with Staggered Animations
 */
function initAdvancedScrollEffects() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add staggered delay for multiple elements in the same container
                const container = entry.target.closest('.features-grid, .testimonials-grid, .pricing-grid');
                if (container) {
                    const siblings = container.querySelectorAll('.fade-in, .slide-in');
                    const index = Array.from(siblings).indexOf(entry.target);
                    setTimeout(() => {
                        entry.target.classList.add('animate');
                    }, index * 100); // 100ms delay between each element
                } else {
                    entry.target.classList.add('animate');
                }
            }
        });
    }, observerOptions);
    
    const animatedElements = document.querySelectorAll('.fade-in, .slide-in');
    animatedElements.forEach(el => observer.observe(el));
}

// Initialize advanced scroll effects if desired
// initAdvancedScrollEffects();

// Utility Functions

/**
 * Debounce function to limit the rate of function calls
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Check if element is in viewport
 */
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Performance optimization: Use passive event listeners where appropriate
const supportsPassive = (() => {
    let supportsPassive = false;
    try {
        const opts = Object.defineProperty({}, 'passive', {
            get() {
                supportsPassive = true;
                return false;
            }
        });
        window.addEventListener('test', null, opts);
        window.removeEventListener('test', null, opts);
    } catch (e) {}
    return supportsPassive;
})();

// Add passive event listeners for better scroll performance
if (supportsPassive) {
    window.addEventListener('scroll', debounce(() => {
        // Scroll-related performance optimizations can be added here
    }, 10), { passive: true });
}
