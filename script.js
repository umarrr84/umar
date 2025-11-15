// ===================================
// Navbar Scroll Effect
// ===================================
const navbar = document.getElementById('navbar');
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Change navbar background on scroll
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ===================================
// Mobile Menu Toggle
// ===================================
mobileMenuToggle.addEventListener('click', () => {
    mobileMenuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenuToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ===================================
// Typewriter Effect for Hero Tagline
// ===================================
const heroTagline = document.getElementById('heroTagline');
const taglineText = 'Transforming Ideas Into Literary Masterpieces';
let charIndex = 0;

function typeWriter() {
    if (charIndex < taglineText.length) {
        heroTagline.textContent += taglineText.charAt(charIndex);
        charIndex++;
        setTimeout(typeWriter, 80);
    }
}

// Start typewriter effect after page loads
window.addEventListener('load', () => {
    setTimeout(typeWriter, 500);
});

// ===================================
// Smooth Scrolling for Navigation Links
// ===================================
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// Animated Counter for Statistics
// ===================================
const statNumbers = document.querySelectorAll('.stat-number');
let hasAnimated = false;

function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16); // 60fps
    let current = 0;
    
    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    };
    
    updateCounter();
}

// Trigger counter animation when stats section is visible
const observerOptions = {
    threshold: 0.5
};

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !hasAnimated) {
            statNumbers.forEach(stat => animateCounter(stat));
            hasAnimated = true;
        }
    });
}, observerOptions);

const aboutSection = document.querySelector('.about-stats');
if (aboutSection) {
    statsObserver.observe(aboutSection);
}

// ===================================
// Scroll Reveal Animation
// ===================================
const revealElements = document.querySelectorAll('.service-card, .portfolio-card, .testimonial-card');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('scroll-reveal', 'active');
            }, index * 100);
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1
});

revealElements.forEach(element => {
    element.classList.add('scroll-reveal');
    revealObserver.observe(element);
});

// ===================================
// Portfolio Modal
// ===================================
const portfolioCards = document.querySelectorAll('.portfolio-card');
const modal = document.getElementById('portfolioModal');
const modalClose = document.getElementById('modalClose');
const modalBody = document.getElementById('modalBody');

// Portfolio data
const portfolioData = {
    1: {
        title: 'The Silent Echo',
        genre: 'Mystery Thriller',
        gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        description: 'A gripping tale of suspense that keeps readers on the edge of their seats. When detective Sarah Morrison investigates a series of mysterious disappearances in a small coastal town, she uncovers a web of secrets that threatens to consume her.',
        details: 'Published in 2023, this bestselling thriller has captivated readers worldwide with its intricate plot twists and compelling characters. The book explores themes of trust, betrayal, and the darkness that can lurk beneath seemingly peaceful communities.',
        pages: 384,
        rating: '4.8/5'
    },
    2: {
        title: 'Hearts Entwined',
        genre: 'Romance',
        gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        description: 'A heartwarming love story that transcends time and circumstance. Emma and James meet by chance in Paris, but their connection feels destined. As they navigate the complexities of modern relationships, they discover that true love requires courage and vulnerability.',
        details: 'This contemporary romance novel beautifully captures the magic of falling in love while addressing real-world challenges. With its authentic dialogue and emotional depth, it has become a favorite among romance readers.',
        pages: 312,
        rating: '4.9/5'
    },
    3: {
        title: 'Beyond the Stars',
        genre: 'Science Fiction',
        gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        description: 'An epic journey through space exploring humanity\'s future. In the year 2247, Captain Alex Rivera leads a diverse crew on a mission to establish contact with an alien civilization. What they discover challenges everything humanity thought it knew about the universe.',
        details: 'This thought-provoking science fiction novel combines cutting-edge scientific concepts with deeply human storytelling. It explores themes of exploration, identity, and what it means to be human in an infinite cosmos.',
        pages: 456,
        rating: '4.7/5'
    },
    4: {
        title: 'The Entrepreneur\'s Path',
        genre: 'Business',
        gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
        description: 'Essential strategies for building a successful business from the ground up. Drawing from real-world experiences and proven methodologies, this comprehensive guide provides actionable insights for aspiring entrepreneurs.',
        details: 'Written by a successful serial entrepreneur, this book offers practical advice on everything from developing a business plan to scaling operations. It includes case studies, exercises, and templates to help readers apply the concepts to their own ventures.',
        pages: 328,
        rating: '4.8/5'
    },
    5: {
        title: 'Whispers of the Past',
        genre: 'Historical Fiction',
        gradient: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
        description: 'A vivid recreation of life in Victorian England with unforgettable characters. Lady Catherine Ashworth must navigate the rigid social expectations of 1880s London while pursuing her passion for medicine, a field forbidden to women of her class.',
        details: 'Meticulously researched and beautifully written, this historical novel brings the Victorian era to life with stunning detail. It explores themes of social change, women\'s rights, and the courage required to challenge societal norms.',
        pages: 412,
        rating: '4.9/5'
    },
    6: {
        title: 'Mindful Living',
        genre: 'Self-Help',
        gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
        description: 'Practical wisdom for achieving balance and peace in modern life. This transformative guide offers evidence-based techniques for reducing stress, increasing mindfulness, and cultivating genuine happiness.',
        details: 'Combining ancient wisdom with modern psychology, this book provides a roadmap for living with greater intention and awareness. It includes guided exercises, meditation practices, and strategies for integrating mindfulness into daily routines.',
        pages: 276,
        rating: '4.8/5'
    }
};

// Open modal when clicking on portfolio card
portfolioCards.forEach(card => {
    card.addEventListener('click', () => {
        const bookId = card.getAttribute('data-book');
        const book = portfolioData[bookId];
        
        if (book) {
            modalBody.innerHTML = `
                <div class="modal-book-cover" style="background: ${book.gradient};">
                    <div class="book-title-overlay">
                        <h4 style="font-size: 3rem; margin-bottom: 15px;">${book.title}</h4>
                        <p style="font-size: 1.3rem;">${book.genre}</p>
                    </div>
                </div>
                <h2 class="modal-book-title">${book.title}</h2>
                <p class="modal-book-genre">${book.genre}</p>
                <p class="modal-book-description">${book.description}</p>
                <p class="modal-book-description">${book.details}</p>
                <div style="display: flex; gap: 30px; margin-top: 20px; color: var(--text-secondary);">
                    <div><strong style="color: var(--accent-gold);">Pages:</strong> ${book.pages}</div>
                    <div><strong style="color: var(--accent-gold);">Rating:</strong> ${book.rating}</div>
                </div>
            `;
            modal.classList.add('show');
            document.body.style.overflow = 'hidden';
        }
    });
});

// Close modal
modalClose.addEventListener('click', closeModal);

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

function closeModal() {
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('show')) {
        closeModal();
    }
});

// ===================================
// Contact Form Validation
// ===================================
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

// Form field elements
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const serviceSelect = document.getElementById('service');
const messageInput = document.getElementById('message');

// Error message elements
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const serviceError = document.getElementById('serviceError');
const messageError = document.getElementById('messageError');

// Validation functions
function validateName() {
    const name = nameInput.value.trim();
    if (name === '') {
        nameError.textContent = 'Name is required';
        return false;
    } else if (name.length < 2) {
        nameError.textContent = 'Name must be at least 2 characters';
        return false;
    } else {
        nameError.textContent = '';
        return true;
    }
}

function validateEmail() {
    const email = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (email === '') {
        emailError.textContent = 'Email is required';
        return false;
    } else if (!emailRegex.test(email)) {
        emailError.textContent = 'Please enter a valid email address';
        return false;
    } else {
        emailError.textContent = '';
        return true;
    }
}

function validateService() {
    if (serviceSelect.value === '') {
        serviceError.textContent = 'Please select a service';
        return false;
    } else {
        serviceError.textContent = '';
        return true;
    }
}

function validateMessage() {
    const message = messageInput.value.trim();
    if (message === '') {
        messageError.textContent = 'Message is required';
        return false;
    } else if (message.length < 10) {
        messageError.textContent = 'Message must be at least 10 characters';
        return false;
    } else {
        messageError.textContent = '';
        return true;
    }
}

// Real-time validation
nameInput.addEventListener('blur', validateName);
emailInput.addEventListener('blur', validateEmail);
serviceSelect.addEventListener('change', validateService);
messageInput.addEventListener('blur', validateMessage);

// Form submission
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Validate all fields
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isServiceValid = validateService();
    const isMessageValid = validateMessage();
    
    // If all fields are valid, show success message
    if (isNameValid && isEmailValid && isServiceValid && isMessageValid) {
        // Show success message
        formSuccess.classList.add('show');
        
        // Reset form
        contactForm.reset();
        
        // Hide success message after 5 seconds
        setTimeout(() => {
            formSuccess.classList.remove('show');
        }, 5000);
        
        // Scroll to success message
        formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
});

// ===================================
// Parallax Effect for Hero Background
// ===================================
const heroBackground = document.querySelector('.hero-background');

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxSpeed = 0.5;
    
    if (heroBackground && scrolled < window.innerHeight) {
        heroBackground.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
    }
});

// ===================================
// Active Navigation Link on Scroll
// ===================================
const sections = document.querySelectorAll('.section, .hero');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ===================================
// Smooth Scroll for Hero Buttons
// ===================================
const heroButtons = document.querySelectorAll('.hero-buttons a');

heroButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = button.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// Add Hover Effect to Service Cards
// ===================================
const serviceCards = document.querySelectorAll('.service-card');

serviceCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});

// ===================================
// Initialize Animations on Page Load
// ===================================
window.addEventListener('load', () => {
    // Add fade-in class to hero elements
    const heroTitle = document.querySelector('.hero-title');
    const heroButtons = document.querySelector('.hero-buttons');
    
    if (heroTitle) {
        heroTitle.style.opacity = '1';
    }
    
    if (heroButtons) {
        heroButtons.style.opacity = '1';
    }
});

// ===================================
// Prevent Form Resubmission on Page Refresh
// ===================================
if (window.history.replaceState) {
    window.history.replaceState(null, null, window.location.href);
}

console.log('Epic Book Writers - Website Loaded Successfully! 📚');
