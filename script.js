// ============================================
// Maya Recreation Club - JavaScript
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all modules
    initNavbar();
    initBookingForm();
    initContactForm();
    initScrollAnimations();
    initMobileMenu();
    initDatePicker();
});

// ============================================
// Navbar Scroll Effect
// ============================================
function initNavbar() {
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '12px 0';
            navbar.style.background = 'rgba(5, 11, 38, 0.98)';
        } else {
            navbar.style.padding = '16px 0';
            navbar.style.background = 'rgba(5, 11, 38, 0.95)';
        }
    });

    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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
}

// ============================================
// Mobile Menu
// ============================================
function initMobileMenu() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            menuBtn.innerHTML = navLinks.classList.contains('active')
                ? '<i class="fas fa-times"></i>'
                : '<i class="fas fa-bars"></i>';
        });
    }

    // Add mobile menu styles dynamically
    const style = document.createElement('style');
    style.textContent = `
        @media (max-width: 1024px) {
            .nav-links.active {
                display: flex;
                position: absolute;
                top: 100%;
                left: 0;
                right: 0;
                background: rgba(5, 11, 38, 0.98);
                flex-direction: column;
                padding: 20px 40px;
                gap: 16px;
                border-top: 1px solid rgba(255, 255, 255, 0.1);
            }
        }
    `;
    document.head.appendChild(style);
}

// ============================================
// Date Picker - Set minimum date to today
// ============================================
function initDatePicker() {
    const dateInput = document.getElementById('date');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }
}

// ============================================
// Booking Form
// ============================================
function initBookingForm() {
    const bookingForm = document.getElementById('bookingForm');

    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Get form data
            const formData = {
                facility: document.getElementById('facility').value,
                date: document.getElementById('date').value,
                time: document.getElementById('time').value,
                name: document.getElementById('name').value,
                phone: document.getElementById('phone').value,
                email: document.getElementById('email').value,
                guests: document.getElementById('guests').value,
                notes: document.getElementById('notes').value
            };

            // Validate phone number
            if (!validatePhone(formData.phone)) {
                showNotification('Please enter a valid phone number', 'error');
                return;
            }

            // Validate email
            if (!validateEmail(formData.email)) {
                showNotification('Please enter a valid email address', 'error');
                return;
            }

            // Simulate booking submission
            const submitBtn = bookingForm.querySelector('.submit-btn');
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
            submitBtn.disabled = true;

            setTimeout(() => {
                showNotification('Booking Confirmed! You will receive a confirmation SMS shortly.', 'success');
                bookingForm.reset();
                submitBtn.innerHTML = '<span>Confirm Booking</span><i class="fas fa-arrow-right"></i>';
                submitBtn.disabled = false;

                // Show booking details modal
                showBookingConfirmation(formData);
            }, 2000);
        });
    }
}

// ============================================
// Contact Form
// ============================================
function initContactForm() {
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const formData = {
                name: document.getElementById('contactName').value,
                email: document.getElementById('contactEmail').value,
                subject: document.getElementById('contactSubject').value,
                message: document.getElementById('contactMessage').value
            };

            // Validate email
            if (!validateEmail(formData.email)) {
                showNotification('Please enter a valid email address', 'error');
                return;
            }

            const submitBtn = contactForm.querySelector('.submit-btn');
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;

            setTimeout(() => {
                showNotification('Message sent successfully! We will get back to you soon.', 'success');
                contactForm.reset();
                submitBtn.innerHTML = '<span>Send Message</span><i class="fas fa-paper-plane"></i>';
                submitBtn.disabled = false;
            }, 1500);
        });
    }
}

// ============================================
// Scroll Animations
// ============================================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all cards and sections
    document.querySelectorAll('.facility-card, .event-card, .testimonial-card, .gallery-item, .stat-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });

    // Add animate-in class styles
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
}

// ============================================
// Utility Functions
// ============================================
function validatePhone(phone) {
    const phoneRegex = /^[6-9]\d{9}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showNotification(message, type = 'success') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
        <span>${message}</span>
    `;

    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 16px 24px;
        background: ${type === 'success' ? '#10B981' : '#EF4444'};
        color: white;
        border-radius: 12px;
        display: flex;
        align-items: center;
        gap: 12px;
        font-size: 15px;
        font-weight: 500;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
        z-index: 9999;
        animation: slideIn 0.3s ease-out;
    `;

    document.body.appendChild(notification);

    // Add animation keyframes
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                opacity: 0;
                transform: translateX(100px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
    `;
    document.head.appendChild(style);

    // Remove after 4 seconds
    setTimeout(() => {
        notification.style.animation = 'slideIn 0.3s ease-out reverse';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

function showBookingConfirmation(data) {
    const facilityNames = {
        'pool': 'Swimming Pool',
        'banquet': 'Banquet Hall',
        'sports': 'Sports Courts',
        'restaurant': 'Restaurant',
        'spa': 'Spa & Wellness'
    };

    const modal = document.createElement('div');
    modal.className = 'booking-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <div class="success-icon">
                    <i class="fas fa-check"></i>
                </div>
                <h2>Booking Confirmed!</h2>
                <p>Your reservation has been successfully made</p>
            </div>
            <div class="modal-body">
                <div class="booking-detail">
                    <span class="label">Facility</span>
                    <span class="value">${facilityNames[data.facility]}</span>
                </div>
                <div class="booking-detail">
                    <span class="label">Date</span>
                    <span class="value">${formatDate(data.date)}</span>
                </div>
                <div class="booking-detail">
                    <span class="label">Time</span>
                    <span class="value">${data.time}</span>
                </div>
                <div class="booking-detail">
                    <span class="label">Guests</span>
                    <span class="value">${data.guests}</span>
                </div>
                <div class="booking-detail">
                    <span class="label">Name</span>
                    <span class="value">${data.name}</span>
                </div>
                <div class="booking-detail">
                    <span class="label">Contact</span>
                    <span class="value">${data.phone}</span>
                </div>
            </div>
            <div class="modal-footer">
                <p class="confirmation-text">
                    <i class="fas fa-sms"></i>
                    Confirmation SMS sent to ${data.phone}
                </p>
                <button class="close-modal-btn">Done</button>
            </div>
        </div>
    `;

    // Add modal styles
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease-out;
    `;

    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        .modal-content {
            background: #F1F5FF;
            border-radius: 24px;
            padding: 40px;
            max-width: 450px;
            width: 90%;
            text-align: center;
            animation: scaleIn 0.3s ease-out;
        }
        @keyframes scaleIn {
            from { transform: scale(0.9); opacity: 0; }
            to { transform: scale(1); opacity: 1; }
        }
        .modal-header .success-icon {
            width: 70px;
            height: 70px;
            background: linear-gradient(135deg, #10B981, #059669);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 20px;
            font-size: 32px;
            color: white;
        }
        .modal-header h2 {
            font-family: 'Bricolage Grotesque', sans-serif;
            font-size: 28px;
            color: #050B26;
            margin-bottom: 8px;
        }
        .modal-header p {
            color: #616161;
            font-size: 14px;
        }
        .modal-body {
            margin: 30px 0;
            text-align: left;
        }
        .booking-detail {
            display: flex;
            justify-content: space-between;
            padding: 12px 0;
            border-bottom: 1px solid #E0E7FF;
        }
        .booking-detail .label {
            color: #616161;
            font-size: 14px;
        }
        .booking-detail .value {
            color: #050B26;
            font-weight: 600;
            font-size: 14px;
        }
        .modal-footer .confirmation-text {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            color: #10B981;
            font-size: 14px;
            margin-bottom: 20px;
        }
        .close-modal-btn {
            width: 100%;
            padding: 16px;
            background: #0256DB;
            color: white;
            border: none;
            border-radius: 50px;
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
            transition: background 0.3s ease;
        }
        .close-modal-btn:hover {
            background: #183FBA;
        }
    `;
    document.head.appendChild(style);

    document.body.appendChild(modal);

    // Close modal
    modal.querySelector('.close-modal-btn').addEventListener('click', () => {
        modal.style.animation = 'fadeIn 0.3s ease-out reverse';
        setTimeout(() => modal.remove(), 300);
    });

    // Close on backdrop click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.animation = 'fadeIn 0.3s ease-out reverse';
            setTimeout(() => modal.remove(), 300);
        }
    });
}

function formatDate(dateString) {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-IN', options);
}

// ============================================
// Facility Cards - Dynamic Time Slots
// ============================================
document.getElementById('facility')?.addEventListener('change', function() {
    const timeSelect = document.getElementById('time');
    const guestsInput = document.getElementById('guests');

    // Reset time options based on facility
    const timeSlots = {
        'pool': ['06:00', '07:00', '08:00', '09:00', '10:00', '16:00', '17:00', '18:00', '19:00'],
        'banquet': ['10:00', '11:00', '12:00', '14:00', '15:00', '18:00', '19:00', '20:00'],
        'sports': ['06:00', '07:00', '08:00', '09:00', '16:00', '17:00', '18:00', '19:00', '20:00'],
        'restaurant': ['12:00', '13:00', '14:00', '19:00', '20:00', '21:00'],
        'spa': ['10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00']
    };

    const maxGuests = {
        'pool': 20,
        'banquet': 500,
        'sports': 10,
        'restaurant': 50,
        'spa': 4
    };

    const slots = timeSlots[this.value] || [];
    const max = maxGuests[this.value] || 100;

    // Update time slots
    timeSelect.innerHTML = '<option value="">Select time...</option>';
    slots.forEach(time => {
        const hour = parseInt(time.split(':')[0]);
        const period = hour >= 12 ? 'PM' : 'AM';
        const displayHour = hour > 12 ? hour - 12 : hour;
        timeSelect.innerHTML += `<option value="${time}">${displayHour}:00 ${period}</option>`;
    });

    // Update max guests
    guestsInput.max = max;
    guestsInput.placeholder = `Max ${max} guests`;
});

console.log('Maya Recreation Club Website Loaded Successfully!');
