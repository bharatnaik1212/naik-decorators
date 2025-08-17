
// Enhanced Contact Form Handler with Email Functionality
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    if (!contactForm) return;

    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();

        // Get form data
        const formData = new FormData(contactForm);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            service: formData.get('service'),
            message: formData.get('message')
        };

        // Validate form
        if (!validateForm(data)) {
            return;
        }

        // Show loading state
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending Message...';
        submitBtn.disabled = true;

        try {
            // Choose your preferred method:
            // Method 1: EmailJS (Recommended for client-side)
            await sendEmailWithEmailJS(data);

            // Method 2: FormSubmit (Alternative)
            // await sendEmailWithFormSubmit(data);

            // Method 3: Your own backend
            // await sendEmailWithBackend(data);

            // Success
            showNotificationSafe('✅ Thank you! Your message has been sent successfully. We will contact you within 24 hours.', 'success');
            contactForm.reset();

        } catch (error) {
            console.error('Form submission error:', error);
            showNotificationSafe('❌ Sorry, there was an error sending your message. Please try again or call us directly.', 'error');
        } finally {
            // Reset button
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    });
}

// Form Validation
function validateForm(data) {
    let isValid = true;
    const errors = [];

    // Required fields
    if (!data.name || data.name.trim().length < 2) {
        markFieldError('name', 'Please enter your full name');
        errors.push('Name is required');
        isValid = false;
    } else {
        clearFieldError('name');
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email || !emailRegex.test(data.email)) {
        markFieldError('email', 'Please enter a valid email address');
        errors.push('Valid email is required');
        isValid = false;
    } else {
        clearFieldError('email');
    }

    // Service selection
    if (!data.service) {
        markFieldError('service', 'Please select a service');
        errors.push('Service selection is required');
        isValid = false;
    } else {
        clearFieldError('service');
    }

    // Message
    if (!data.message || data.message.trim().length < 10) {
        markFieldError('message', 'Please provide more details about your requirements');
        errors.push('Message must be at least 10 characters');
        isValid = false;
    } else {
        clearFieldError('message');
    }

    // Phone validation (optional but if provided should be valid)
    if (data.phone && data.phone.trim()) {
        const phoneRegex = /^[+]?[0-9\s\-()]{10,}$/;
        if (!phoneRegex.test(data.phone)) {
            markFieldError('phone', 'Please enter a valid phone number');
            errors.push('Invalid phone number format');
            isValid = false;
        } else {
            clearFieldError('phone');
        }
    }

    if (!isValid) {
        showNotificationSafe('Please fix the errors in the form', 'error');
    }

    return isValid;
}

// Mark field with error
function markFieldError(fieldName, message) {
    const field = document.getElementById(fieldName);
    if (field) {
        field.classList.add('error');

        // Remove existing error message
        const existingError = field.parentNode.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }

        // Add error message
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        field.parentNode.appendChild(errorDiv);
    }
}

// Clear field error
function clearFieldError(fieldName) {
    const field = document.getElementById(fieldName);
    if (field) {
        field.classList.remove('error');
        const errorMessage = field.parentNode.querySelector('.error-message');
        if (errorMessage) {
            errorMessage.remove();
        }
    }
}

// METHOD 1: EmailJS (Recommended - Free, Easy Setup)
async function sendEmailWithEmailJS(data) {
    // You need to sign up at https://emailjs.com and get your keys
    const serviceID = 'YOUR_SERVICE_ID'; // Replace with your EmailJS service ID
    const templateID = 'YOUR_TEMPLATE_ID'; // Replace with your EmailJS template ID
    const publicKey = 'YOUR_PUBLIC_KEY'; // Replace with your EmailJS public key

    const templateParams = {
        from_name: data.name,
        from_email: data.email,
        phone: data.phone || 'Not provided',
        service: data.service,
        message: data.message,
        to_email: 'bharatnaik5744@gmail.com' // Your email
    };

    // Load EmailJS if not already loaded
    if (typeof emailjs === 'undefined') {
        await loadEmailJS();
    }

    return emailjs.send(serviceID, templateID, templateParams, publicKey);
}

// Load EmailJS library
function loadEmailJS() {
    return new Promise((resolve, reject) => {
        if (typeof emailjs !== 'undefined') {
            resolve();
            return;
        }

        const script = document.createElement('script');
        script.src = 'https://cdn.emailjs.com/dist/email.min.js';
        script.onload = () => {
            emailjs.init('YOUR_PUBLIC_KEY'); // Replace with your public key
            resolve();
        };
        script.onerror = reject;
        document.head.appendChild(script);
    });
}

// METHOD 2: FormSubmit (Alternative - No signup required)
async function sendEmailWithFormSubmit(data) {
    const response = await fetch('https://formsubmit.co/bharatnaik5744@gmail.com', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            name: data.name,
            email: data.email,
            phone: data.phone,
            service: data.service,
            message: data.message,
            _subject: `New Event Inquiry from ${data.name}`,
            _captcha: 'false',
            _template: 'table'
        })
    });

    if (!response.ok) {
        throw new Error('Form submission failed');
    }

    return response.json();
}

// METHOD 3: Your Own Backend
async function sendEmailWithBackend(data) {
    const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
    });

    if (!response.ok) {
        throw new Error('Email sending failed');
    }

    return response.json();
}

// Alternative: Open default email client with pre-filled content
function openEmailClient(data) {
    const subject = encodeURIComponent(`Event Inquiry - ${data.service} from ${data.name}`);
    const body = encodeURIComponent(`
Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone || 'Not provided'}
Service: ${data.service}

Message:
${data.message}

---
Sent from Naik Decorators website contact form
    `);

    const mailtoLink = `mailto:bharatnaik5744@gmail.com?subject=${subject}&body=${body}`;
    window.open(mailtoLink, '_self');
}
