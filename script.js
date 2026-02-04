// =================================================================
// BLACK & WHITE LAW FIRM - PROFESSIONAL JAVASCRIPT
// All interactive features and functionality
// =================================================================

// =================================================================
// NAVIGATION & HEADER
// =================================================================

// Get elements
const header = document.getElementById('header');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav__link');
const backToTop = document.getElementById('backToTop');

// Sticky Header on Scroll
function handleScroll() {
    const scrollY = window.scrollY;
    
    // Add/remove scrolled class for header
    if (scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    // Show/hide back to top button
    if (scrollY > 300) {
        backToTop.classList.add('active');
    } else {
        backToTop.classList.remove('active');
    }
    
    // Scroll animations
    animateOnScroll();
}

window.addEventListener('scroll', handleScroll);

// =================================================================
// MOBILE NAVIGATION TOGGLE
// =================================================================

function toggleMenu() {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    // Prevent body scroll when menu is open
    if (navMenu.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
}

navToggle.addEventListener('click', toggleMenu);

// Close menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (navMenu.classList.contains('active')) {
            toggleMenu();
        }
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (navMenu.classList.contains('active') && 
        !navMenu.contains(e.target) && 
        !navToggle.contains(e.target)) {
        toggleMenu();
    }
});

// =================================================================
// ACTIVE NAVIGATION LINK HIGHLIGHTING
// =================================================================

function highlightActiveSection() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.scrollY;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav__link[href="#${sectionId}"]`);
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (navLink) {
                navLink.classList.add('active');
            }
        }
    });
}

window.addEventListener('scroll', highlightActiveSection);

// =================================================================
// SMOOTH SCROLLING
// =================================================================

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const headerHeight = header.offsetHeight;
            const targetPosition = targetSection.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Smooth scroll for hero scroll button
const scrollDown = document.querySelector('.scroll-down');
if (scrollDown) {
    scrollDown.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = scrollDown.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const headerHeight = header.offsetHeight;
            const targetPosition = targetSection.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
}

// =================================================================
// BACK TO TOP BUTTON
// =================================================================

backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// =================================================================
// CONTACT FORM HANDLING
// =================================================================

const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            service: document.getElementById('service').value,
            message: document.getElementById('message').value
        };
        
        // Validate form
        if (validateForm(formData)) {
            // Hide form and show success message
            contactForm.style.display = 'none';
            formSuccess.classList.add('active');
            
            // Log form data (in production, this would be sent to a server)
            console.log('Form submitted with data:', formData);
            
            // Reset form after 5 seconds
            setTimeout(() => {
                contactForm.reset();
                contactForm.style.display = 'block';
                formSuccess.classList.remove('active');
            }, 5000);
        }
    });
}

// =================================================================
// FORM VALIDATION
// =================================================================

function validateForm(data) {
    // Name validation
    if (data.name.trim().length < 2) {
        showError('Please enter a valid name');
        return false;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        showError('Please enter a valid email address');
        return false;
    }
    
    // Phone validation
    const phoneRegex = /^[0-9]{10,15}$/;
    const cleanPhone = data.phone.replace(/\D/g, '');
    if (!phoneRegex.test(cleanPhone)) {
        showError('Please enter a valid phone number');
        return false;
    }
    
    // Service validation
    if (!data.service) {
        showError('Please select a legal service');
        return false;
    }
    
    // Message validation
    if (data.message.trim().length < 10) {
        showError('Please enter a message (at least 10 characters)');
        return false;
    }
    
    return true;
}

function showError(message) {
    // Create error element
    const errorDiv = document.createElement('div');
    errorDiv.className = 'form__error';
    errorDiv.style.cssText = `
        background-color: rgba(244, 67, 54, 0.1);
        border: 2px solid #f44336;
        color: #fff;
        padding: 1rem;
        border-radius: 8px;
        margin-bottom: 1rem;
        text-align: center;
        animation: fadeInUp 0.3s ease;
    `;
    errorDiv.textContent = message;
    
    // Insert error before form
    contactForm.insertBefore(errorDiv, contactForm.firstChild);
    
    // Remove error after 4 seconds
    setTimeout(() => {
        errorDiv.remove();
    }, 4000);
}

// =================================================================
// REAL-TIME FORM INPUT VALIDATION
// =================================================================

const formInputs = document.querySelectorAll('.form__input');

formInputs.forEach(input => {
    input.addEventListener('blur', () => {
        validateInput(input);
    });
    
    input.addEventListener('input', () => {
        if (input.classList.contains('invalid')) {
            validateInput(input);
        }
    });
});

function validateInput(input) {
    const value = input.value.trim();
    const inputType = input.type || input.tagName.toLowerCase();
    
    let isValid = true;
    
    switch(inputType) {
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            isValid = emailRegex.test(value);
            break;
        case 'tel':
            const phoneRegex = /^[0-9]{10,15}$/;
            const cleanPhone = value.replace(/\D/g, '');
            isValid = phoneRegex.test(cleanPhone);
            break;
        case 'select':
            isValid = value !== '';
            break;
        case 'textarea':
            isValid = value.length >= 10;
            break;
        default:
            isValid = value.length >= 2;
    }
    
    if (isValid) {
        input.classList.remove('invalid');
        input.style.borderColor = 'var(--color-gold)';
    } else {
        input.classList.add('invalid');
        input.style.borderColor = '#f44336';
    }
    
    return isValid;
}

// =================================================================
// TEAM CARD TOUCH INTERACTIONS
// =================================================================

const teamCards = document.querySelectorAll('.team__card');

// Handle touch interactions for mobile devices
teamCards.forEach(card => {
    let touchStartTime;
    let isTouched = false;
    
    // Touch/Click handler for mobile
    card.addEventListener('touchstart', (e) => {
        touchStartTime = Date.now();
    });
    
    card.addEventListener('touchend', (e) => {
        const touchDuration = Date.now() - touchStartTime;
        
        // Only toggle if it was a tap (not a scroll)
        if (touchDuration < 200) {
            e.preventDefault();
            
            // Close other cards first
            teamCards.forEach(otherCard => {
                if (otherCard !== card) {
                    otherCard.setAttribute('data-touch', 'false');
                }
            });
            
            // Toggle current card
            const currentState = card.getAttribute('data-touch') === 'true';
            card.setAttribute('data-touch', !currentState);
        }
    });
    
    // Click handler for desktop (fallback)
    card.addEventListener('click', (e) => {
        // Only handle on touch devices
        if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
            return;
        }
    });
});

// Close team cards when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.team__card')) {
        teamCards.forEach(card => {
            card.setAttribute('data-touch', 'false');
        });
    }
});

// =================================================================
// SCROLL ANIMATIONS
// =================================================================

function animateOnScroll() {
    const elements = document.querySelectorAll(
        '.about__content, .practice__card, .feature__item, .team__card, .testimonial__card'
    );
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementBottom = element.getBoundingClientRect().bottom;
        const windowHeight = window.innerHeight;
        
        // Check if element is in viewport
        if (elementTop < windowHeight - 100 && elementBottom > 0) {
            element.classList.add('fade-in', 'visible');
        }
    });
}

// Initialize scroll animations
window.addEventListener('load', animateOnScroll);
window.addEventListener('scroll', animateOnScroll);

// =================================================================
// STAT COUNTER ANIMATION
// =================================================================

function animateCounters() {
    const counters = document.querySelectorAll('.stat__number');
    const speed = 200; // Animation speed
    
    counters.forEach(counter => {
        const updateCount = () => {
            const target = parseInt(counter.textContent.replace(/\D/g, ''));
            const count = parseInt(counter.getAttribute('data-count') || 0);
            const increment = target / speed;
            
            if (count < target) {
                const newCount = Math.ceil(count + increment);
                counter.setAttribute('data-count', newCount);
                
                // Handle different formats
                if (counter.textContent.includes('%')) {
                    counter.textContent = newCount + '%';
                } else if (counter.textContent.includes('+')) {
                    counter.textContent = newCount + '+';
                } else if (counter.textContent.includes('.')) {
                    counter.textContent = (newCount / 10).toFixed(1);
                } else {
                    counter.textContent = newCount + '+';
                }
                
                setTimeout(updateCount, 10);
            } else {
                counter.textContent = counter.textContent; // Keep original format
            }
        };
        
        // Start animation when element is in viewport
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !counter.classList.contains('animated')) {
                    counter.classList.add('animated');
                    counter.setAttribute('data-count', 0);
                    updateCount();
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(counter);
    });
}

// Initialize counter animation
window.addEventListener('load', animateCounters);

// =================================================================
// LAZY LOADING IMAGES
// =================================================================

function lazyLoadImages() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

window.addEventListener('load', lazyLoadImages);

// =================================================================
// PREVENT DEFAULT LINK BEHAVIOR FOR DEMO
// =================================================================

// Prevent external link navigation for social media (demo purposes)
const socialLinks = document.querySelectorAll('.social__link');
socialLinks.forEach(link => {
    if (link.getAttribute('href') === '#') {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            console.log('Social media link clicked');
        });
    }
});

// =================================================================
// PERFORMANCE OPTIMIZATION
// =================================================================

// Debounce function for scroll events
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

// Apply debounce to scroll handler
window.addEventListener('scroll', debounce(handleScroll, 10));

// =================================================================
// ACCESSIBILITY ENHANCEMENTS
// =================================================================

// Keyboard navigation for hamburger menu
navToggle.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleMenu();
    }
});

// Trap focus in mobile menu when open
function trapFocus(element) {
    const focusableElements = element.querySelectorAll(
        'a[href], button, textarea, input, select'
    );
    const firstFocusable = focusableElements[0];
    const lastFocusable = focusableElements[focusableElements.length - 1];
    
    element.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            if (e.shiftKey) {
                if (document.activeElement === firstFocusable) {
                    e.preventDefault();
                    lastFocusable.focus();
                }
            } else {
                if (document.activeElement === lastFocusable) {
                    e.preventDefault();
                    firstFocusable.focus();
                }
            }
        }
        
        if (e.key === 'Escape') {
            if (navMenu.classList.contains('active')) {
                toggleMenu();
                navToggle.focus();
            }
        }
    });
}

if (navMenu) {
    trapFocus(navMenu);
}

// =================================================================
// PRELOADER (OPTIONAL)
// =================================================================

window.addEventListener('load', () => {
    // Add fade-in animation to body
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// =================================================================
// HERO PARALLAX EFFECT (SUBTLE)
// =================================================================

function heroParallax() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    const heroBackground = hero.querySelector('.hero__background');
    const scrollY = window.scrollY;
    
    if (scrollY < hero.offsetHeight) {
        heroBackground.style.transform = `translateY(${scrollY * 0.5}px)`;
    }
}

window.addEventListener('scroll', debounce(heroParallax, 10));

// =================================================================
// DYNAMIC CURRENT YEAR IN FOOTER
// =================================================================

function updateYear() {
    const yearElement = document.querySelector('.footer__copyright');
    if (yearElement) {
        const currentYear = new Date().getFullYear();
        yearElement.textContent = yearElement.textContent.replace(/\d{4}/, currentYear);
    }
}

window.addEventListener('load', updateYear);

// =================================================================
// CONSOLE LOG (PROFESSIONAL TOUCH)
// =================================================================

console.log('%c Black & White Law Firm ', 'background: #C9A227; color: #000; font-size: 20px; font-weight: bold; padding: 10px;');
console.log('%c Website developed with excellence ', 'color: #C9A227; font-size: 12px;');

// =================================================================
// ANALYTICS TRACKING (PLACEHOLDER)
// =================================================================

function trackEvent(category, action, label) {
    // Placeholder for analytics tracking
    console.log('Event tracked:', { category, action, label });
    
    // In production, integrate with Google Analytics or other services
    // Example: gtag('event', action, { 'event_category': category, 'event_label': label });
}

// Track button clicks
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', () => {
        const buttonText = button.textContent.trim();
        trackEvent('Button', 'Click', buttonText);
    });
});

// Track form submission
if (contactForm) {
    contactForm.addEventListener('submit', () => {
        trackEvent('Form', 'Submit', 'Contact Form');
    });
}

// Track WhatsApp button
const whatsappButton = document.querySelector('.whatsapp-float');
if (whatsappButton) {
    whatsappButton.addEventListener('click', () => {
        trackEvent('Contact', 'WhatsApp Click', 'WhatsApp Button');
    });
}

// =================================================================
// ERROR HANDLING
// =================================================================

window.addEventListener('error', (e) => {
    console.error('An error occurred:', e.error);
    // In production, send error to monitoring service
});

// =================================================================
// SERVICE WORKER (OPTIONAL - FOR OFFLINE CAPABILITY)
// =================================================================

if ('serviceWorker' in navigator) {
    // Uncomment to enable service worker
    // window.addEventListener('load', () => {
    //     navigator.serviceWorker.register('/sw.js')
    //         .then(registration => console.log('SW registered:', registration))
    //         .catch(error => console.log('SW registration failed:', error));
    // });
}

// =================================================================
// INITIALIZATION
// =================================================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('Black & White Law Firm website initialized');
    
    // Initialize all features
    handleScroll();
    highlightActiveSection();
    animateOnScroll();
    lazyLoadImages();
    updateYear();
    
    // Add loaded class to body
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);
});

// =================================================================
// EXPORT FOR TESTING (IF NEEDED)
// =================================================================

// Export functions for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        validateForm,
        validateInput,
        handleScroll,
        toggleMenu,
        trackEvent
    };
}