/* // Naik Decorators - Multi-page Website JavaScript
    const captchaLabel = document.getElementById("captcha-label");
    const captchaError = document.getElementById("captcha-error");
    const captchaInput = document.getElementById("captcha");
    let correctAnswer;

    function generateCaptcha() {
        let num1 = Math.floor(Math.random() * 10) + 1;
        let num2 = Math.floor(Math.random() * 10) + 1;
        correctAnswer = num1 + num2;
        captchaLabel.textContent = `${num1} + ${num2}`;
    }

    generateCaptcha();

    document.getElementById("contact-form").addEventListener("submit", function (e) {
        if (parseInt(captchaInput.value) !== correctAnswer) {
            e.preventDefault();
            captchaError.style.display = "block";
            captchaInput.value = "";
            generateCaptcha();
        } else {
            captchaError.style.display = "none";
        }
    }); */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initNavigation();
    initMobileMenu();
    initGalleryFilters();
    initContactForm();
    initScrollAnimations();
    initInteractiveElements();
    initNotificationSystem();
    
    // Add loading animation
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);
});

// Multi-page Navigation System
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav__link[data-page]');
    const footerLinks = document.querySelectorAll('.footer a[data-page]');
    const ctaButtons = document.querySelectorAll('.btn[data-page]');
    const pages = document.querySelectorAll('.page');

    // Show specific page
    function showPage(pageId) {
        // Hide all pages with fade out
        pages.forEach(page => {
            if (page.classList.contains('active')) {
                page.style.opacity = '0';
                page.style.transform = 'translateY(20px)';
                
                setTimeout(() => {
                    page.classList.remove('active');
                }, 150);
            }
        });

        // Show target page with fade in
        setTimeout(() => {
            const targetPage = document.getElementById(pageId + '-page');
            if (targetPage) {
                targetPage.classList.add('active');
                
                // Trigger fade in animation
                setTimeout(() => {
                    targetPage.style.opacity = '1';
                    targetPage.style.transform = 'translateY(0)';
                }, 50);
            }
        }, 200);

        // Update active nav links
        document.querySelectorAll('.nav__link').forEach(link => {
            link.classList.remove('active');
        });
        
        document.querySelectorAll(`[data-page="${pageId}"]`).forEach(link => {
            if (link.classList.contains('nav__link')) {
                link.classList.add('active');
            }
        });

        // Scroll to top smoothly
        window.scrollTo({ 
            top: 0, 
            behavior: 'smooth' 
        });

        // Close mobile menu if open
        closeMobileMenu();

        // Update page title
        updatePageTitle(pageId);

        // Trigger page animations
        setTimeout(() => {
            triggerPageAnimations();
        }, 300);
    }

    // Update page title based on current page
    function updatePageTitle(pageId) {
        const titles = {
            'home': 'Naik Decorators & Events Management – Bringing your celebrations to life with stunning decorations, unforgettable events, and Dj Celebrations.',
            'about': 'About Us - Naik Decorators & Events Management',
            'services': 'Our Services - Naik Decorators & Events Management',
            'gallery': 'Portfolio Gallery - Naik Decorators & Events Management',
            'naik-sound': 'Naik Sound - Naik Decorators & Events Management',
            'contact': 'Contact Us - Naik Decorators & Events Management'
        };
        
        document.title = titles[pageId] || titles['home'];
    }

    // Add click event listeners to all navigation links
    [...navLinks, ...footerLinks, ...ctaButtons].forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const pageId = this.getAttribute('data-page');
            if (pageId) {
                showPage(pageId);
            }
        });
    });

    // Initialize with home page
    showPage('home');
}

// Mobile Menu Functionality
function initMobileMenu() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function(e) {
            e.preventDefault();
            toggleMobileMenu();
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navToggle.contains(e.target) && 
                !navMenu.contains(e.target) && 
                navMenu.classList.contains('active')) {
                closeMobileMenu();
            }
        });

        // Close menu on escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && navMenu.classList.contains('active')) {
                closeMobileMenu();
            }
        });
    }
}


/* //Home Page Image Slider Code
let currentSlide = 0;
    const slides = document.querySelectorAll('.creators__single-image');
    const totalSlides = slides.length;

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        slides[index].classList.add('active');
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        showSlide(currentSlide);
    }

    // Auto slide every 2 seconds
    setInterval(nextSlide, 2000);

    // Manual controls
    document.getElementById('prev').addEventListener('click', () => {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        showSlide(currentSlide);
    });

    document.getElementById('next').addEventListener('click', nextSlide);

    // Initialize first slide
    showSlide(currentSlide);  */


function toggleMobileMenu() {
    const navMenu = document.getElementById('nav-menu');
    const navToggle = document.getElementById('nav-toggle');
    
    if (navMenu && navToggle) {
        navMenu.classList.toggle('active');
        
        // Update toggle icon
        const icon = navToggle.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    }
}

//Main Slider Code
document.addEventListener("DOMContentLoaded", function () {
    const slides = document.querySelectorAll(".slide");
    let index = 0;

    function showSlide(i) {
        slides.forEach(slide => slide.classList.remove("active"));
        slides[i].classList.add("active");
    }

    setInterval(() => {
        index = (index + 1) % slides.length;
        showSlide(index);
    }, 4000); // 4 seconds per slide
});

function closeMobileMenu() {
    const navMenu = document.getElementById('nav-menu');
    const navToggle = document.getElementById('nav-toggle');
    
    if (navMenu && navToggle) {
        navMenu.classList.remove('active');
        
        const icon = navToggle.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
}

// Gallery Filter Functionality
function initGalleryFilters() {
    const filterButtons = document.querySelectorAll('.filter__btn');
    const galleryItems = document.querySelectorAll('.gallery__item');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filterValue = this.getAttribute('data-filter');
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            // Filter gallery items with animation
            galleryItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');
                
                // Fade out all items first
                item.style.opacity = '0';
                item.style.transform = 'scale(0.8)';
                
                setTimeout(() => {
                    if (filterValue === 'all' || itemCategory === filterValue) {
                        item.style.display = 'block';
                        // Trigger reflow
                        item.offsetHeight;
                        // Fade in matching items
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    } else {
                        item.style.display = 'none';
                    }
                }, 200);
            });

            // Show success message
            showNotification(`Showing ${filterValue === 'all' ? 'all projects' : filterValue + ' projects'}`, 'success');
        });
    });

    // Add click effects to gallery items
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            // Bounce effect
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1.05)';
            }, 100);
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
            
            const title = this.querySelector('span').textContent;
            showNotification(`Viewing: ${title}`, 'info');
        });
    });
}

// Contact Form Handling
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleFormSubmission(this);
        });

        // Add real-time validation
        const formInputs = contactForm.querySelectorAll('.form__input');
        formInputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });

            input.addEventListener('input', function() {
                // Remove error styling on input
                this.style.borderColor = '';
            });
        });
    }
}

function handleFormSubmission(form) {
    const formData = new FormData(form);
    const formObject = Object.fromEntries(formData.entries());
    
    // Validate form
    if (validateForm(formObject)) {
        const submitButton = form.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        
        // Show loading state
        submitButton.textContent = 'Sending Message...';
        submitButton.disabled = true;
        submitButton.style.opacity = '0.7';
        
        // Simulate form submission
        setTimeout(() => {
            // Show success message
            showNotification('Message sent successfully! We will get back to you within 24 hours.', 'success');
            
            // Reset form with animation
            form.reset();
            
            // Reset button
            submitButton.textContent = originalText;
            submitButton.disabled = false;
            submitButton.style.opacity = '1';
            
            // Add success styling to form
            form.style.background = '#f0fdf4';
            form.style.borderColor = '#10B981';
            
            setTimeout(() => {
                form.style.background = '';
                form.style.borderColor = '';
            }, 3000);
            
        }, 2000);
    }
}

function validateForm(data) {
    const errors = [];
    
    // Name validation
    if (!data.name || data.name.trim().length < 2) {
        errors.push('Please enter a valid name (minimum 2 characters)');
        highlightField('name');
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email || !emailRegex.test(data.email)) {
        errors.push('Please enter a valid email address');
        highlightField('email');
    }
    
    // Phone validation (optional but if provided should be valid)
    if (data.phone && data.phone.trim().length > 0) {
        const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
        if (!phoneRegex.test(data.phone)) {
            errors.push('Please enter a valid phone number');
            highlightField('phone');
        }
    }
    
    // Service validation
    if (!data.service) {
        errors.push('Please select a service');
        highlightField('service');
    }
    
    // Message validation
    if (!data.message || data.message.trim().length < 10) {
        errors.push('Please enter a detailed message (minimum 10 characters)');
        highlightField('message');
    }
    
    // Show errors if any
    if (errors.length > 0) {
        showNotification(errors.join('\n'), 'error');
        return false;
    }
    
    return true;
}

function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    
    switch (field.name) {
        case 'name':
            isValid = value.length >= 2;
            break;
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            isValid = emailRegex.test(value);
            break;
        case 'phone':
            if (value) {
                const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
                isValid = phoneRegex.test(value);
            }
            break;
        case 'service':
            isValid = value !== '';
            break;
        case 'message':
            isValid = value.length >= 10;
            break;
    }
    
    if (!isValid) {
        highlightField(field.name);
    } else {
        clearFieldHighlight(field.name);
    }
    
    return isValid;
}

function highlightField(fieldName) {
    const field = document.getElementById(fieldName);
    if (field) {
        field.style.borderColor = '#EF4444';
        field.style.boxShadow = '0 0 0 3px rgba(239, 68, 68, 0.1)';
    }
}

function clearFieldHighlight(fieldName) {
    const field = document.getElementById(fieldName);
    if (field) {
        field.style.borderColor = '';
        field.style.boxShadow = '';
    }
}

// Scroll Animations
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll(`
        .service__card, 
        .benefit__card, 
        .creator__card, 
        .team__member, 
        .process__step,
        .blog__post,
        .gallery__item
    `);
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
                // Add stagger effect for grid items
                const index = Array.from(entry.target.parentNode.children).indexOf(entry.target);
                entry.target.style.animationDelay = `${index * 0.1}s`;
            }
        });
    }, observerOptions);
    
    animatedElements.forEach(element => {
        observer.observe(element);
    });

    // Header scroll effect
    let lastScrollTop = 0;
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.1)';
        }
        
        lastScrollTop = scrollTop;
    });
}

// Interactive Elements
function initInteractiveElements() {
    // Stats counter animation
    initStatsCounter();
    
    // Service card interactions
    initServiceCardEffects();
    
    // Blog post interactions
    initBlogInteractions();
    
    // Team member interactions
    initTeamInteractions();
    
    // Add scroll to top button
    addScrollToTopButton();
    
    // Phone and email click handlers
    initContactClickHandlers();
}

function initStatsCounter() {
    const stats = document.querySelectorAll('.stat__number');
    let animated = false;
    
    const animateStats = () => {
        if (animated) return;
        animated = true;
        
        stats.forEach(stat => {
            const finalValue = stat.textContent;
            const numericValue = parseInt(finalValue.replace(/[^\d]/g, ''));
            const suffix = finalValue.replace(/[\d]/g, '');
            
            let currentValue = 0;
            const increment = numericValue / 60;
            
            const counter = setInterval(() => {
                currentValue += increment;
                if (currentValue >= numericValue) {
                    stat.textContent = finalValue;
                    clearInterval(counter);
                } else {
                    stat.textContent = Math.floor(currentValue) + suffix;
                }
            }, 30);
        });
    };
    
    // Trigger animation when stats section is visible
    const statsSection = document.querySelector('.stats');
    if (statsSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateStats();
                    observer.disconnect();
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(statsSection);
    }
}

function initServiceCardEffects() {
    const serviceCards = document.querySelectorAll('.service__card');
    
    serviceCards.forEach((card, index) => {
        card.addEventListener('mouseenter', () => {
            // Dim other cards
            serviceCards.forEach((otherCard, otherIndex) => {
                if (otherIndex !== index) {
                    otherCard.style.opacity = '0.7';
                    otherCard.style.transform = 'scale(0.98)';
                }
            });
        });
        
        card.addEventListener('mouseleave', () => {
            // Restore all cards
            serviceCards.forEach(otherCard => {
                otherCard.style.opacity = '1';
                otherCard.style.transform = 'scale(1)';
            });
        });
        
        card.addEventListener('click', () => {
            const title = card.querySelector('.service__title').textContent;
            showNotification(`Learn more about our ${title} services on our Services page!`, 'info');
        });
    });
}

function initBlogInteractions() {
    const blogPosts = document.querySelectorAll('.blog__post');
    
    blogPosts.forEach(post => {
        post.addEventListener('click', () => {
            const title = post.querySelector('.post__title').textContent;
            showNotification(`"${title}" - Full article coming soon!`, 'info');
            
            // Add reading effect
            post.style.background = '#f9fafb';
            setTimeout(() => {
                post.style.background = '';
            }, 2000);
        });
    });
}

function initTeamInteractions() {
    const teamMembers = document.querySelectorAll('.team__member');
    
    teamMembers.forEach(member => {
        member.addEventListener('click', () => {
            const name = member.querySelector('h3').textContent;
            const role = member.querySelector('.member__role').textContent;
            showNotification(`${name} - ${role}. Connect with our team for personalized service!`, 'info');
        });
    });
}

// Scroll to Top Button
function addScrollToTopButton() {
    const scrollButton = document.createElement('button');
    scrollButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollButton.className = 'scroll-to-top';
    scrollButton.setAttribute('aria-label', 'Scroll to top');

    function applyScrollButtonStyles() {
        if (window.innerWidth <= 768) {
            // Mobile size
            scrollButton.style.cssText = `
                position: fixed;
                bottom: 20px;
                right: 10px;
                width: 30px;
                height: 30px;
                background: linear-gradient(135deg, #FF8C42 0%, #F97316 100%);
                color: white;
                border: none;
                border-radius: 50%;
                cursor: pointer;
                font-size: 1rem;
                box-shadow: 0 4px 15px rgba(255, 140, 66, 0.3);
                transition: all 0.3s ease;
                transform: scale(0);
                z-index: 1000;
                opacity: 0;
            `;
        } else {
            // Desktop size
            scrollButton.style.cssText = `
                position: fixed;
                bottom: 30px;
                right: 20px;
                width: 50px;
                height: 50px;
                background: linear-gradient(135deg, #FF8C42 0%, #F97316 100%);
                color: white;
                border: none;
                border-radius: 50%;
                cursor: pointer;
                font-size: 1.25rem;
                box-shadow: 0 4px 15px rgba(255, 140, 66, 0.3);
                transition: all 0.3s ease;
                transform: scale(0);
                z-index: 1000;
                opacity: 0;
            `;
        }
    }

    applyScrollButtonStyles();
    window.addEventListener("resize", applyScrollButtonStyles);

    document.body.appendChild(scrollButton);

    scrollButton.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Show/hide based on scroll position
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            scrollButton.style.transform = 'scale(1)';
            scrollButton.style.opacity = '1';
        } else {
            scrollButton.style.transform = 'scale(0)';
            scrollButton.style.opacity = '0';
        }
    });
}


/* function initContactClickHandlers() {
  // Attach to specific classes only
  const phoneElements = document.querySelectorAll('.clickable-phone');
  const emailElements = document.querySelectorAll('.clickable-email');

  phoneElements.forEach(el => {
    el.style.cursor = 'pointer';
    el.addEventListener('click', (e) => {
      e.stopPropagation(); // prevents click from bubbling
      window.open('tel:+919902231299', '_self');
      showNotification('Opening phone dialer...', 'info');
    });
  });

  emailElements.forEach(el => {
    el.style.cursor = 'pointer';
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      window.open('mailto:info@naikdecorators.com?subject=Inquiry about Event Decoration Services', '_self');
      showNotification('Opening email client...', 'info');
    });
  });
} */

  // Initialize EmailJS with your User ID
  emailjs.init('YOUR_USER_ID'); // Replace with your EmailJS user ID

  document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault(); // Prevent default form submission

    // Collect form data
    const form = e.target;
    const data = {
      name: form.name.value,
      email: form.email.value,
      phone: form.phone.value,
      service: form.service.value,
      message: form.message.value,
    };

    // Send email via EmailJS
    emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', data)
      .then(function(response) {
        alert('Your message has been sent successfully!');
        form.reset(); // Clear form after success
      }, function(error) {
        alert('Failed to send message. Please try again later.');
        console.error('EmailJS error:', error);
      });
  });

// Notification System
function initNotificationSystem() {
    // Create notification styles
    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            top: 100px;
            right: 20px;
            max-width: 400px;
            min-width: 300px;
            padding: 1rem 1.5rem;
            border-radius: 12px;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
            z-index: 10001;
            display: flex;
            align-items: flex-start;
            gap: 0.75rem;
            transform: translateX(100%);
            transition: all 0.3s ease;
            backdrop-filter: blur(10px);
        }
        
        .notification.show {
            transform: translateX(0);
        }
        
        .notification--success {
            background: linear-gradient(135deg, #10B981, #059669);
            color: white;
        }
        
        .notification--error {
            background: linear-gradient(135deg, #EF4444, #DC2626);
            color: white;
        }
        
        .notification--info {
            background: linear-gradient(135deg, #FF8C42, #F97316);
            color: white;
        }
        
        .notification--warning {
            background: linear-gradient(135deg, #F59E0B, #D97706);
            color: white;
        }
        
        .notification__content {
            flex: 1;
            line-height: 1.4;
        }
        
        .notification__icon {
            font-size: 1.25rem;
            margin-top: 2px;
        }
        
        .notification__close {
            background: none;
            border: none;
            color: inherit;
            cursor: pointer;
            font-size: 1.25rem;
            padding: 0;
            opacity: 0.8;
            transition: opacity 0.2s ease;
        }
        
        .notification__close:hover {
            opacity: 1;
        }
        
        @media (max-width: 480px) {
            .notification {
                right: 10px;
                left: 10px;
                max-width: none;
                min-width: auto;
            }
        }
    `;
    document.head.appendChild(style);
}

function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
    });
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    
    const icons = {
        success: 'fas fa-check-circle',
        error: 'fas fa-exclamation-circle',
        warning: 'fas fa-exclamation-triangle',
        info: 'fas fa-info-circle'
    };
    
    notification.innerHTML = `
        <i class="notification__icon ${icons[type]}"></i>
        <div class="notification__content">${message.replace(/\n/g, '<br>')}</div>
        <button class="notification__close" aria-label="Close notification">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification__close');
    closeBtn.addEventListener('click', () => {
        hideNotification(notification);
    });
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            hideNotification(notification);
        }
    }, 5000);
}

function hideNotification(notification) {
    notification.classList.remove('show');
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 300);
}

// Trigger page-specific animations
function triggerPageAnimations() {
    const currentPage = document.querySelector('.page.active');
    if (!currentPage) return;
    
    // Add entrance animations to page elements
    const animatableElements = currentPage.querySelectorAll(`
        .service__card, 
        .benefit__card, 
        .creator__card, 
        .team__member, 
        .process__step,
        .blog__post,
        .gallery__item
    `);
    
    animatableElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            element.style.transition = 'all 0.6s ease';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 50);
    });
}

// Enhanced button interactions
document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        // Add ripple effect
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // Add ripple animation CSS
    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = `
        @keyframes ripple {
            to {
                transform: scale(2);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(rippleStyle);
});

// Keyboard navigation support
document.addEventListener('keydown', (e) => {
    // Navigate pages with arrow keys (when not in form)
    if (!e.target.matches('input, textarea, select')) {
        const currentPageId = document.querySelector('.page.active').id.replace('-page', '');
        const pages = ['home', 'about', 'services', 'gallery', 'naik-sound', 'contact'];
        const currentIndex = pages.indexOf(currentPageId);
        
        if (e.key === 'ArrowRight' && currentIndex < pages.length - 1) {
            e.preventDefault();
            const nextPage = pages[currentIndex + 1];
            document.querySelector(`[data-page="${nextPage}"]`).click();
        } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
            e.preventDefault();
            const prevPage = pages[currentIndex - 1];
            document.querySelector(`[data-page="${prevPage}"]`).click();
        }
    }
});

// Enhanced performance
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

// Debounce scroll events for better performance
const debouncedScrollHandler = debounce(() => {
    // Handle scroll-based animations here if needed
}, 16); // ~60fps

window.addEventListener('scroll', debouncedScrollHandler);

// Initialize intersection observer for better performance
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

// Lazy load animations and effects only when elements are visible
const performanceObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-viewport');
        }
    });
}, observerOptions);

// Observe all major sections for performance optimizations
document.querySelectorAll('section').forEach(section => {
    performanceObserver.observe(section);
});

// Welcome message on first visit
setTimeout(() => {
    showNotification('Welcome to Naik Decorators! Explore our services and let us make your events unforgettable.', 'info');
}, 2000);

function initCreatorsAutoScroll() {
    const scrollContainer = document.querySelector('.creators__scroll-container');
    if (!scrollContainer) return;

    const scrollStep = 320; // pixels to scroll each step; adjust based on card width + gap
    const scrollInterval = 2000; // 2 seconds

    let scrollPosition = 0;

    setInterval(() => {
        scrollPosition += scrollStep;

        if (scrollPosition > scrollContainer.scrollWidth - scrollContainer.clientWidth) {
            // Reset to start when end is reached
            scrollPosition = 0;
        }

        scrollContainer.scrollTo({
            left: scrollPosition,
            behavior: 'smooth'
        });
    }, scrollInterval);
}

// Call the function on DOM content loaded or when section is ready
document.addEventListener('DOMContentLoaded', () => {
    initCreatorsAutoScroll();
});


 AOS.init({
        duration: 1000,
        once: true
    });


