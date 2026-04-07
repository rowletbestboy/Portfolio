// Modern Portfolio JavaScript
class PortfolioApp {
    constructor() {
        this.init();
    }

    init() {
        this.setupThemeToggle();
        this.setupNavigation();
        this.setupMobileMenu();
        this.setupTypewriterEffect();
        this.setupScrollEffects();
        this.setupContactForm();
        this.setupScrollToTop();
        this.setupIntersectionObserver();
        this.setupKeyboardNavigation();
        this.setupLucideIcons();
    }

    // Theme Toggle with smooth transitions
    setupThemeToggle() {
        const themeToggle = document.querySelector('.theme-toggle');
        if (!themeToggle) return;

        const updateTheme = () => {
            const isDark = document.body.classList.contains('dark');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
        };

        const toggleTheme = () => {
            document.body.classList.toggle('dark');
            updateTheme();
        };

        // Load saved theme
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            document.body.classList.add('dark');
        }

        themeToggle.addEventListener('click', toggleTheme);
        themeToggle.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleTheme();
            }
        });
    }

    // Navigation with active states
    setupNavigation() {
        const navLinks = document.querySelectorAll('.nav-link');
        const sections = document.querySelectorAll('section[id]');

        const updateActiveNav = () => {
            const scrollY = window.scrollY + 100;

            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                const sectionId = section.getAttribute('id');

                if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${sectionId}`) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        };

        // Smooth scroll for navigation links
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);

                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }

                // Close mobile menu if open
                this.closeMobileMenu();
            });
        });

        window.addEventListener('scroll', updateActiveNav);
        updateActiveNav(); // Initial call
    }

    // Mobile Menu Functionality
    setupMobileMenu() {
        const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
        const mobileMenu = document.querySelector('.mobile-menu');
        const hamburgerLines = document.querySelectorAll('.hamburger-line');

        if (!mobileMenuBtn || !mobileMenu) return;

        const toggleMobileMenu = () => {
            const isOpen = mobileMenu.classList.contains('show');

            if (isOpen) {
                this.closeMobileMenu();
            } else {
                this.openMobileMenu();
            }
        };

        const updateHamburgerIcon = (isOpen) => {
            if (isOpen) {
                hamburgerLines[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
                hamburgerLines[1].style.opacity = '0';
                hamburgerLines[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
            } else {
                hamburgerLines[0].style.transform = 'none';
                hamburgerLines[1].style.opacity = '1';
                hamburgerLines[2].style.transform = 'none';
            }
        };

        mobileMenuBtn.addEventListener('click', toggleMobileMenu);

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!mobileMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
                this.closeMobileMenu();
            }
        });

        this.openMobileMenu = () => {
            mobileMenu.classList.add('show');
            updateHamburgerIcon(true);
        };

        this.closeMobileMenu = () => {
            mobileMenu.classList.remove('show');
            updateHamburgerIcon(false);
        };
    }

    // Typewriter Effect
    setupTypewriterEffect() {
        const typewriterElement = document.querySelector('.typewriter');
        if (!typewriterElement) return;

        const texts = [
            'UI/UX Designer',
            'Problem Solver',
            'Creative Thinker'
        ];

        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingSpeed = 100;

        const typeWriter = () => {
            const currentText = texts[textIndex];

            if (isDeleting) {
                typewriterElement.textContent = currentText.substring(0, charIndex - 1);
                charIndex--;
                typingSpeed = 50;
            } else {
                typewriterElement.textContent = currentText.substring(0, charIndex + 1);
                charIndex++;
                typingSpeed = 100;
            }

            if (!isDeleting && charIndex === currentText.length) {
                isDeleting = true;
                typingSpeed = 2000; // Pause at end
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
                typingSpeed = 500; // Pause before next word
            }

            setTimeout(typeWriter, typingSpeed);
        };

        // Start typewriter effect after a delay
        setTimeout(typeWriter, 1000);
    }

    // Scroll Effects
    setupScrollEffects() {
        // Navbar background change on scroll
        const navbar = document.querySelector('.navbar');
        let lastScrollY = window.scrollY;

        const updateNavbar = () => {
            const currentScrollY = window.scrollY;

            if (currentScrollY > 50) {
                navbar.classList.add('glass-morphism');
            } else {
                navbar.classList.remove('glass-morphism');
            }

            lastScrollY = currentScrollY;
        };

        window.addEventListener('scroll', updateNavbar);
        updateNavbar();

        // Parallax effect for floating elements
        const floatingElements = document.querySelectorAll('.floating-icon');

        const updateParallax = () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;

            floatingElements.forEach((element, index) => {
                const speed = (index + 1) * 0.1;
                element.style.transform = `translateY(${rate * speed}px)`;
            });
        };

        window.addEventListener('scroll', updateParallax);
    }

    // Contact Form with enhanced validation
    setupContactForm() {
        const contactForm = document.getElementById('contactForm');
        const statusMessage = document.getElementById('statusMessage');

        if (!contactForm || !statusMessage) return;

        const showStatus = (message, type) => {
            statusMessage.textContent = message;
            statusMessage.className = `status-message ${type}`;

            // Auto-hide success messages
            if (type === 'success') {
                setTimeout(() => {
                    statusMessage.textContent = '';
                    statusMessage.className = 'status-message';
                }, 5000);
            }
        };

        const validateEmail = (email) => {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return re.test(email);
        };

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();

            // Validation
            if (!name) {
                showStatus('❌ Please enter your name.', 'error');
                return;
            }

            if (!email) {
                showStatus('❌ Please enter your email address.', 'error');
                return;
            }

            if (!validateEmail(email)) {
                showStatus('❌ Please enter a valid email address.', 'error');
                return;
            }

            if (!message) {
                showStatus('❌ Please enter your message.', 'error');
                return;
            }

            // Show sending state
            showStatus('📧 Opening your email client...', 'sending');

            // Create mailto link
            const subject = `Portfolio Contact from ${name}`;
            const body = `Hello Sergrudolf,

I found your portfolio and wanted to get in touch!

Name: ${name}
Email: ${email}

Message:
${message}

Best regards,
${name}`;

            const mailtoLink = `mailto:sergrudolfarago@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

            // Open email client
            window.location.href = mailtoLink;

            // Show success message
            showStatus('✅ Your email client should open with a pre-filled message. If it doesn\'t, please send your message manually to sergrudolfarago@gmail.com', 'success');

            // Reset form
            contactForm.reset();
        });

        // Real-time validation
        const inputs = contactForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', () => {
                if (input.value.trim() === '') {
                    input.style.borderColor = 'var(--error)';
                } else {
                    input.style.borderColor = 'var(--success)';
                }
            });

            input.addEventListener('focus', () => {
                input.style.borderColor = 'var(--primary)';
            });
        });
    }

    // Scroll to Top Button
    setupScrollToTop() {
        const scrollToTopBtn = document.querySelector('.scroll-to-top');

        if (!scrollToTopBtn) return;

        const toggleScrollToTop = () => {
            if (window.scrollY > 500) {
                scrollToTopBtn.classList.add('show');
            } else {
                scrollToTopBtn.classList.remove('show');
            }
        };

        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

        window.addEventListener('scroll', toggleScrollToTop);
        toggleScrollToTop();
    }

    // Intersection Observer for animations
    setupIntersectionObserver() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);

        // Observe elements that should animate in
        const animateElements = document.querySelectorAll('.skill-card, .project-card, .highlight-item, .stat');
        animateElements.forEach(element => {
            observer.observe(element);
        });
    }

    // Keyboard Navigation
    setupKeyboardNavigation() {
        document.addEventListener('keydown', (e) => {
            // Escape key closes mobile menu
            if (e.key === 'Escape') {
                this.closeMobileMenu();
            }

            // Arrow keys for project navigation (if lightbox is open)
            // This would be implemented if we add a lightbox feature
        });
    }

    // Initialize Lucide Icons
    setupLucideIcons() {
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    }
}

// Performance optimization: Debounce function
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

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new PortfolioApp();
});

// Add loading class removal for smooth transitions
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Error handling
window.addEventListener('error', (e) => {
    console.error('JavaScript error:', e.error);
});

// Service Worker registration (for PWA features - optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // navigator.serviceWorker.register('/sw.js')
        //     .then(registration => console.log('SW registered'))
        //     .catch(error => console.log('SW registration failed'));
    });
}