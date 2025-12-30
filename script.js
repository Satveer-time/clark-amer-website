// ===== Hamburger Menu =====
// Variables will be initialized after DOM loads
let hamburger, navMenu, navbar, navLinks;

// ===== Mobile-Specific Enhancements =====

// Detect if device is mobile
const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

// Mobile-specific optimizations
if (isMobile) {
    // Prevent double-tap zoom on buttons and interactive elements
    const interactiveElements = document.querySelectorAll('button, a, .btn-primary, .btn-secondary, .view-details-btn, .filter-btn, .hamburger');

    interactiveElements.forEach(element => {
        element.addEventListener('touchstart', function(e) {
            this.style.transform = 'scale(0.98)';
        });

        element.addEventListener('touchend', function(e) {
            this.style.transform = 'scale(1)';
        });
    });

    // Improve scrolling performance on mobile
    document.addEventListener('touchmove', function(e) {
        // Allow native scrolling
    }, { passive: true });

    // Handle orientation changes
    window.addEventListener('orientationchange', function() {
        // Small delay to ensure viewport has updated
        setTimeout(function() {
            // Close mobile menu if open during orientation change
            if (window.innerWidth > 768) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        }, 300);
    });

    // Improve form input experience on mobile
    const formInputs = document.querySelectorAll('input, textarea, select');
    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            // Scroll input into view on mobile keyboards
            setTimeout(() => {
                this.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 300);
        });
    });

    // Optimize video loading for mobile
    const heroVideo = document.querySelector('.hero-video');
    if (heroVideo) {
        // Reduce video quality/preload on slower mobile connections
        if ('connection' in navigator) {
            const connection = navigator.connection;
            if (connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g') {
                heroVideo.preload = 'none';
                heroVideo.setAttribute('poster', 'images/Facade_Clarks_Amer_Jaipur_-_5_Star_Hotel_in_Jaipur_.webp');
            }
        }
    }

    // Add pull-to-refresh prevention for better UX
    let startY = 0;
    document.addEventListener('touchstart', function(e) {
        startY = e.touches[0].pageY;
    });

    document.addEventListener('touchmove', function(e) {
        const currentY = e.touches[0].pageY;
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        // Prevent pull-to-refresh at top of page
        if (scrollTop === 0 && currentY > startY) {
            e.preventDefault();
        }
    }, { passive: false });
}

// ===== Performance Optimizations =====

// Lazy load images that are below the fold
const lazyImages = document.querySelectorAll('img[data-src]');
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.classList.remove('lazy');
            observer.unobserve(img);
        }
    });
});

lazyImages.forEach(img => imageObserver.observe(img));

// ===== Accessibility Improvements =====

// Add focus trap for modals
function trapFocus(element) {
    const focusableElements = element.querySelectorAll(
        'a[href], area[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), iframe, object, embed, [tabindex="0"], [contenteditable]'
    );
    const firstFocusable = focusableElements[0];
    const lastFocusable = focusableElements[focusableElements.length - 1];

    function handleTabKey(e) {
        if (e.key === 'Tab') {
            if (e.shiftKey) {
                if (document.activeElement === firstFocusable) {
                    lastFocusable.focus();
                    e.preventDefault();
                }
            } else {
                if (document.activeElement === lastFocusable) {
                    firstFocusable.focus();
                    e.preventDefault();
                }
            }
        }
    }

    element.addEventListener('keydown', handleTabKey);
    firstFocusable.focus();
}

// Apply focus trap to modals
document.addEventListener('DOMContentLoaded', () => {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.addEventListener('shown', () => trapFocus(modal));
    });
});

// ===== Enhanced Mobile Menu Functionality =====
// Initialize hamburger menu after DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    hamburger = document.getElementById('hamburger');
    navMenu = document.getElementById('navMenu');
    navbar = document.getElementById('navbar');
    navLinks = document.querySelectorAll('.nav-link');
    
    initializeHamburgerMenu();
    initializeNavbarScroll();
    initializeSmoothScrolling();
    initializeLogoClick();
});

// Logo click functionality - scroll to top
function initializeLogoClick() {
    const logo = document.querySelector('.logo');
    if (logo) {
        logo.addEventListener('click', (e) => {
            e.preventDefault();
            window.location.reload();
        });
    }
}

function initializeHamburgerMenu() {
    if (!hamburger || !navMenu || !navbar) {
        console.error('Navigation elements not found!');
        return;
    }
    
    // Improved hamburger menu with better mobile UX
    hamburger.addEventListener('click', (e) => {
        e.stopPropagation();
        const isActive = hamburger.classList.contains('active');

        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');

        // Update ARIA attributes for accessibility
        hamburger.setAttribute('aria-expanded', !isActive);
        navMenu.setAttribute('aria-hidden', isActive);

        // Manage body scroll
        document.body.style.overflow = isActive ? 'auto' : 'hidden';

        // Debug log
        console.log('Menu toggled:', !isActive ? 'opened' : 'closed');
        console.log('Menu classes:', navMenu.className);
        console.log('Menu computed style:', window.getComputedStyle(navMenu).display);

        // Add haptic feedback on mobile (if supported)
        if (navigator.vibrate) {
            navigator.vibrate(50);
        }
    });

    // Enhanced menu close functionality
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
            hamburger.setAttribute('aria-expanded', 'false');
            navMenu.setAttribute('aria-hidden', 'true');
        });
    });

    // Close menu on outside click with improved mobile handling
    document.addEventListener('click', (e) => {
        if (!navbar.contains(e.target) && navMenu.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
            hamburger.setAttribute('aria-expanded', 'false');
            navMenu.setAttribute('aria-hidden', 'true');
        }
    });

    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
            hamburger.setAttribute('aria-expanded', 'false');
            navMenu.setAttribute('aria-hidden', 'true');
        }
    });
}

// Navbar scroll effect
function initializeNavbarScroll() {
    if (!navbar) return;
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Update active nav link based on scroll position
        if (navLinks && navLinks.length > 0) {
            updateActiveNavLink();
        }
    });
}

// Smooth scrolling for navigation links - initialized in DOMContentLoaded
function initializeSmoothScrolling() {
    if (!navLinks || navLinks.length === 0) return;
    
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
        });
    });
}

// Generic smooth scroll helper for buttons (e.g., reservation, review)
function scrollToSection(sectionId) {
    const targetSection = document.getElementById(sectionId);
    if (!targetSection) return;

    const offsetTop = targetSection.offsetTop - 80;
    window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
    });
}

// Update active navigation link
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// ===== Booking Modal =====
function openBooking() {
    const modal = document.getElementById('bookingModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('checkin').setAttribute('min', today);
    document.getElementById('checkout').setAttribute('min', today);
}

function closeBooking() {
    const modal = document.getElementById('bookingModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Close modal on outside click
document.getElementById('bookingModal').addEventListener('click', (e) => {
    if (e.target.id === 'bookingModal') {
        closeBooking();
    }
});

// Booking form submission
document.getElementById('bookingForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const formData = {
        checkin: document.getElementById('checkin').value,
        checkout: document.getElementById('checkout').value,
        guests: document.getElementById('guests').value,
        roomType: document.getElementById('roomType').value,
        name: document.getElementById('guestName').value,
        email: document.getElementById('guestEmail').value,
        phone: document.getElementById('guestPhone').value
    };

    // In a real application, you would send this data to a server
    console.log('Booking Data:', formData);
    
    // Show success message
    alert('Thank you! Your booking request has been submitted. We will contact you shortly.');
    closeBooking();
    document.getElementById('bookingForm').reset();
});

// Prevent checkout date before checkin date
document.getElementById('checkin').addEventListener('change', function() {
    const checkinDate = new Date(this.value);
    const checkoutInput = document.getElementById('checkout');
    const minDate = new Date(checkinDate);
    minDate.setDate(minDate.getDate() + 1);
    checkoutInput.setAttribute('min', minDate.toISOString().split('T')[0]);
    
    if (checkoutInput.value && new Date(checkoutInput.value) <= checkinDate) {
        checkoutInput.value = '';
    }
});

// ===== Review Modal =====
function openReviewModal() {
    const modal = document.getElementById('reviewModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeReviewModal() {
    const modal = document.getElementById('reviewModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Close review modal on outside click
document.addEventListener('DOMContentLoaded', () => {
    const reviewModal = document.getElementById('reviewModal');
    if (reviewModal) {
        reviewModal.addEventListener('click', (e) => {
            if (e.target.id === 'reviewModal') {
                closeReviewModal();
            }
        });
    }
});

// Review form submission and star rating
document.addEventListener('DOMContentLoaded', () => {
    const reviewForm = document.getElementById('reviewForm');
    if (reviewForm) {
        // Star rating interaction
        const starInputs = reviewForm.querySelectorAll('input[name="rating"]');
        const starLabels = reviewForm.querySelectorAll('.star-label');
        
        starInputs.forEach((input, index) => {
            input.addEventListener('change', () => {
                const rating = parseInt(input.value);
                starLabels.forEach((label, labelIndex) => {
                    // Since labels are in reverse order (5 to 1), we need to reverse the logic
                    const actualIndex = 4 - labelIndex; // Convert 0-4 to 4-0
                    if (actualIndex < rating) {
                        label.style.color = 'var(--primary-gold)';
                    } else {
                        label.style.color = 'rgba(255, 255, 255, 0.2)';
                    }
                });
            });
        });

        // Hover effect for stars
        starLabels.forEach((label, index) => {
            label.addEventListener('mouseenter', () => {
                const hoverRating = 5 - index; // Reverse order
                starLabels.forEach((l, i) => {
                    const actualIndex = 4 - i;
                    if (actualIndex < hoverRating) {
                        l.style.color = 'var(--primary-gold)';
                    }
                });
            });
        });

        reviewForm.addEventListener('mouseleave', () => {
            const checkedInput = reviewForm.querySelector('input[name="rating"]:checked');
            if (checkedInput) {
                const rating = parseInt(checkedInput.value);
                starLabels.forEach((label, labelIndex) => {
                    const actualIndex = 4 - labelIndex;
                    if (actualIndex < rating) {
                        label.style.color = 'var(--primary-gold)';
                    } else {
                        label.style.color = 'rgba(255, 255, 255, 0.2)';
                    }
                });
            } else {
                starLabels.forEach(label => {
                    label.style.color = 'rgba(255, 255, 255, 0.2)';
                });
            }
        });

        reviewForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const checkedRating = reviewForm.querySelector('input[name="rating"]:checked');
            if (!checkedRating) {
                alert('Please select a rating');
                return;
            }
            
            // Get form values
            const formData = {
                name: document.getElementById('reviewerName').value,
                email: document.getElementById('reviewerEmail').value,
                rating: checkedRating.value,
                review: document.getElementById('reviewText').value
            };

            // In a real application, you would send this data to a server
            console.log('Review Data:', formData);
            
            // Show success message
            alert('Thank you for your review! Your feedback helps us improve our services.');
            closeReviewModal();
            reviewForm.reset();
            // Reset star colors
            starLabels.forEach(label => {
                label.style.color = 'rgba(255, 255, 255, 0.2)';
            });
        });
    }
});

// ===== Room Modal =====
const roomDetails = {
    deluxe: {
        title: 'Deluxe Room',
        price: '₹8,452',
        description: 'Spacious and elegantly designed deluxe rooms offer the perfect blend of comfort and style. Each room features modern amenities and thoughtful touches to ensure a memorable stay.',
        features: [
            'King-sized bed with premium linens',
            'Marble bathroom with bathtub',
            'High-speed WiFi',
            'LED TV with satellite channels',
            'Mini bar',
            '24/7 room service',
            'Air conditioning',
            'Work desk'
        ],
        size: '350 sq ft',
        image: 'images/Club_Room_2_urgodx.webp'
    },
    suite: {
        title: 'Executive Suite',
        price: '₹15,000',
        description: 'Our Executive Suites provide an elevated experience with separate living and sleeping areas, ideal for both business and leisure travelers.',
        features: [
            'Separate living room and bedroom',
            'King-sized bed with premium linens',
            'Marble bathroom with Jacuzzi',
            'High-speed WiFi',
            'LED TV with satellite channels',
            'Fully stocked mini bar',
            'Complimentary breakfast',
            'Private balcony',
            'Butler service available'
        ],
        size: '650 sq ft',
        image: 'images/Clarks_Suite10_szp7vt.webp'
    },
    presidential: {
        title: 'Presidential Suite',
        price: '₹35,000',
        description: 'The ultimate in luxury and sophistication. Our Presidential Suite offers panoramic views of Jaipur and world-class amenities for an unforgettable experience.',
        features: [
            'Spacious living, dining, and bedroom areas',
            'King-sized bed with premium linens',
            'Luxury marble bathroom with Jacuzzi and steam',
            'High-speed WiFi',
            'Multiple LED TVs with satellite channels',
            'Premium minibar with selection of spirits',
            'Private terrace with city views',
            'Dedicated butler service',
            'Complimentary airport transfers',
            'Access to executive lounge',
            'Champagne on arrival'
        ],
        size: '1,200 sq ft',
        image: 'images/presidential_Suite_2_xxjj50.webp'
    }
};

function openRoomModal(roomType) {
    const modal = document.getElementById('roomModal');
    const modalBody = document.getElementById('roomModalBody');
    const room = roomDetails[roomType];

    modalBody.innerHTML = `
        <div class="room-modal">
            <div class="room-modal-image">
                <img src="${room.image}" alt="${room.title}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800'">
            </div>
            <div class="room-modal-content">
                <h2>${room.title}</h2>
                <div class="room-modal-price">From ${room.price}/night</div>
                <p class="room-modal-description">${room.description}</p>
                <div class="room-modal-info">
                    <div class="info-item">
                        <strong>Room Size:</strong> ${room.size}
                    </div>
                </div>
                <h3>Features & Amenities</h3>
                <ul class="room-features-list">
                    ${room.features.map(feature => `<li>${feature}</li>`).join('')}
                </ul>
                <button class="btn-primary" onclick="openBooking(); closeRoomModal();">Book This Room</button>
            </div>
        </div>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeRoomModal() {
    const modal = document.getElementById('roomModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

document.getElementById('roomModal').addEventListener('click', (e) => {
    if (e.target.id === 'roomModal') {
        closeRoomModal();
    }
});

// ===== Gallery Filter =====
const filterButtons = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Update active button
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        // Filter gallery items
        const filter = button.getAttribute('data-filter');
        
        galleryItems.forEach(item => {
            if (filter === 'all' || item.getAttribute('data-category') === filter) {
                item.classList.remove('hidden');
                item.style.animation = 'fadeIn 0.5s ease-out';
            } else {
                item.classList.add('hidden');
            }
        });
    });
});

// ===== Gallery Lightbox =====
let currentImageIndex = 0;
const visibleGalleryItems = Array.from(galleryItems);

galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => {
        openLightbox(index);
    });
});

function openLightbox(index) {
    currentImageIndex = index;
    const lightbox = document.getElementById('galleryLightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const img = visibleGalleryItems[index].querySelector('img');
    
    lightboxImage.src = img.src;
    lightboxImage.alt = img.alt;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const lightbox = document.getElementById('galleryLightbox');
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

function changeLightboxImage(direction) {
    const visibleItems = visibleGalleryItems.filter(item => !item.classList.contains('hidden'));
    currentImageIndex += direction;

    if (currentImageIndex < 0) {
        currentImageIndex = visibleItems.length - 1;
    } else if (currentImageIndex >= visibleItems.length) {
        currentImageIndex = 0;
    }

    const actualIndex = visibleGalleryItems.indexOf(visibleItems[currentImageIndex]);
    openLightbox(actualIndex);
}

document.getElementById('galleryLightbox').addEventListener('click', (e) => {
    if (e.target.id === 'galleryLightbox') {
        closeLightbox();
    }
});

// Keyboard navigation for lightbox
document.addEventListener('keydown', (e) => {
    const lightbox = document.getElementById('galleryLightbox');
    if (lightbox.classList.contains('active')) {
        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowLeft') {
            changeLightboxImage(-1);
        } else if (e.key === 'ArrowRight') {
            changeLightboxImage(1);
        }
    }
});

// ===== AI Bot =====
let botOpen = false;
const botMessages = document.getElementById('botMessages');
const botInput = document.getElementById('botInput');
const botWindow = document.getElementById('botWindow');

// Bot responses
const botResponses = {
    greeting: [
        "Hello! Welcome to Clarks Amer Jaipur. How can I assist you today?",
        "Hi there! I'm here to help you with your stay. What would you like to know?",
        "Welcome! I'm your AI assistant. Feel free to ask me anything about our hotel."
    ],
    booking: [
        "To book a room, please click the 'Book a Stay' button in the navigation or use the booking form. Our rooms start from ₹8,452 per night.",
        "You can book directly through our website using the booking button. We offer Deluxe rooms, Executive Suites, and Presidential Suites.",
        "For bookings, please use our online booking system or contact us at +91-141-256 2691. We'd be happy to assist you!"
    ],
    rooms: [
        "We offer three types of accommodations: Deluxe Rooms (₹8,452/night), Executive Suites (₹15,000/night), and Presidential Suites (₹35,000/night).",
        "Our rooms feature modern amenities, premium linens, marble bathrooms, high-speed WiFi, and stunning views. Would you like to know more about a specific room type?",
        "All our rooms are designed with luxury and comfort in mind. The Presidential Suite offers the ultimate experience with panoramic city views and butler service."
    ],
    amenities: [
        "We offer a range of amenities including a swimming pool, spa, fine dining restaurants, fitness center, business center, and concierge services.",
        "Our facilities include a beautiful pool area, world-class dining options, spa services, and 24/7 room service. Is there something specific you're interested in?",
        "You'll enjoy our swimming pool, multiple dining venues, spa, gym, and excellent concierge services during your stay."
    ],
    location: [
        "Clarks Amer is located on JLN Marg, Malviya Nagar, Jaipur. We're conveniently located near Hawa Mahal, City Palace, and other major attractions.",
        "Our hotel is situated in the heart of Jaipur, close to iconic landmarks like Hawa Mahal and City Palace. The Pink City's charm is just steps away!",
        "We're in Malviya Nagar, Jaipur, with easy access to major tourist attractions including Hawa Mahal, Amber Fort, and City Palace."
    ],
    offers: [
        "We have special New Year 2026 offers! Celebrate togetherness with a 26% discount on luxury stays. Valid from 22nd Dec 2025 to 31st Jan 2026.",
        "Don't miss our New Year special - 26% off on all stays! Check out our offers section for more details and special packages.",
        "Our Celebrating Our Bond 2026 offer gives you 26% discount on luxury stays. Perfect for celebrating the New Year!"
    ],
    default: [
        "I'd be happy to help! Could you provide more details about what you're looking for?",
        "I'm here to assist you with bookings, room information, amenities, location, or any other questions about Clarks Amer Jaipur.",
        "Feel free to ask me about our rooms, amenities, location, offers, or how to book your stay. How can I help?"
    ]
};

function toggleBot() {
    botOpen = !botOpen;
    if (botOpen) {
        botWindow.classList.add('active');
    } else {
        botWindow.classList.remove('active');
    }
}

function sendBotMessage() {
    const message = botInput.value.trim();
    if (!message) return;

    // Add user message
    addMessage(message, 'user');
    botInput.value = '';

    // Process and respond
    setTimeout(() => {
        const response = getBotResponse(message);
        addMessage(response, 'bot');
    }, 500);
}

function handleBotInput(e) {
    if (e.key === 'Enter') {
        sendBotMessage();
    }
}

function addMessage(text, type) {
    const messageDiv = document.createElement('div');
    messageDiv.className = type === 'user' ? 'bot-message user-message' : 'bot-message';
    
    const p = document.createElement('p');
    p.textContent = text;
    messageDiv.appendChild(p);
    
    botMessages.appendChild(messageDiv);
    botMessages.scrollTop = botMessages.scrollHeight;
}

function getBotResponse(message) {
    const lowerMessage = message.toLowerCase();

    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
        return getRandomResponse(botResponses.greeting);
    } else if (lowerMessage.includes('book') || lowerMessage.includes('reservation') || lowerMessage.includes('stay')) {
        return getRandomResponse(botResponses.booking);
    } else if (lowerMessage.includes('room') || lowerMessage.includes('suite') || lowerMessage.includes('accommodation')) {
        return getRandomResponse(botResponses.rooms);
    } else if (lowerMessage.includes('amenit') || lowerMessage.includes('facility') || lowerMessage.includes('pool') || lowerMessage.includes('spa')) {
        return getRandomResponse(botResponses.amenities);
    } else if (lowerMessage.includes('location') || lowerMessage.includes('address') || lowerMessage.includes('where') || lowerMessage.includes('hawa mahal')) {
        return getRandomResponse(botResponses.location);
    } else if (lowerMessage.includes('offer') || lowerMessage.includes('discount') || lowerMessage.includes('deal') || lowerMessage.includes('special')) {
        return getRandomResponse(botResponses.offers);
    } else {
        return getRandomResponse(botResponses.default);
    }
}

function getRandomResponse(responses) {
    return responses[Math.floor(Math.random() * responses.length)];
}

// ===== Contact Form =====
document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        message: document.getElementById('message').value
    };

    // In a real application, you would send this data to a server
    console.log('Contact Form Data:', formData);
    
    alert('Thank you for your message! We will get back to you soon.');
    document.getElementById('contactForm').reset();
});

// ===== Scroll Animations =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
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
    const animateElements = document.querySelectorAll('.room-card, .offer-card, .gallery-item, .feature-item, .info-card');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
});

// ===== New Year 2026 Special Effects =====
function createConfetti() {
    const confettiCount = 50;
    // Use gold/neutral palette for confetti
    const colors = ['#d4af37', '#ffd700', '#ffffff', '#000000'];
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.cssText = `
            position: fixed;
            width: 10px;
            height: 10px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            left: ${Math.random() * 100}%;
            top: -10px;
            opacity: ${Math.random()};
            animation: confetti-fall ${3 + Math.random() * 5}s linear forwards;
            z-index: 9999;
            pointer-events: none;
        `;
        document.body.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 8000);
    }
}

// Add confetti animation CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes confetti-fall {
        to {
            transform: translateY(100vh) rotate(360deg);
        }
    }
`;
document.head.appendChild(style);

// Trigger confetti on page load (can be triggered on specific events)
window.addEventListener('load', () => {
    // Uncomment to enable confetti on load
    // createConfetti();
});

// ===== Video Autoplay Handling =====
document.addEventListener('DOMContentLoaded', () => {
    const heroVideo = document.querySelector('.hero-video');

    if (heroVideo) {
        console.log('Video element found:', heroVideo);
        console.log('Video source:', heroVideo.querySelector('source').src);

        // Handle autoplay failure
        const playVideo = () => {
            console.log('Attempting to play video...');
            heroVideo.play().then(() => {
                console.log('Video started playing successfully');
            }).catch(error => {
                console.log('Autoplay failed:', error);
                console.log('Error name:', error.name);
                console.log('Error message:', error.message);
                // Create play button overlay if autoplay fails
                createPlayButton();
            });
        };

        // Handle video load events
        heroVideo.addEventListener('loadstart', () => console.log('Video load started'));
        heroVideo.addEventListener('loadeddata', () => console.log('Video data loaded'));
        heroVideo.addEventListener('canplay', () => console.log('Video can play'));
        heroVideo.addEventListener('canplaythrough', () => console.log('Video can play through'));

        // Try to play video
        playVideo();

        // Handle video load errors
        heroVideo.addEventListener('error', (e) => {
            console.log('Video failed to load:', e);
            console.log('Video error code:', e.target.error ? e.target.error.code : 'No error code');
            console.log('Video error message:', e.target.error ? e.target.error.message : 'No error message');
            // Fallback to static image
            heroVideo.style.display = 'none';
            const fallbackImage = document.querySelector('.hero-bg-image');
            if (fallbackImage) {
                fallbackImage.style.display = 'block';
            }
        });

        // Handle successful play
        heroVideo.addEventListener('play', () => {
            console.log('Video is playing successfully');
            // Remove play button if it exists
            removePlayButton();
        });
    } else {
        console.log('Video element not found!');
    }
});

// Create play button overlay for manual video start
function createPlayButton() {
    // Check if play button already exists
    if (document.querySelector('.video-play-button')) return;

    const playButton = document.createElement('button');
    playButton.className = 'video-play-button';
    playButton.innerHTML = `
        <div class="play-icon">
            <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="30" cy="30" r="28" fill="rgba(255,255,255,0.9)" stroke="rgba(212,175,55,0.5)" stroke-width="4"/>
                <path d="M22 18L44 30L22 42V18Z" fill="rgba(212,175,55,0.9)"/>
            </svg>
        </div>
        <span class="play-text">Watch Hotel Video</span>
    `;
    
    playButton.addEventListener('click', () => {
        const video = document.querySelector('.hero-video');
        if (video) {
            video.play();
        }
    });

    // Add to hero section
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        heroSection.appendChild(playButton);
    }
}

// Remove play button when video starts playing
function removePlayButton() {
    const playButton = document.querySelector('.video-play-button');
    if (playButton) {
        playButton.remove();
    }
}

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
    // Set today's date as minimum for booking dates
    const today = new Date().toISOString().split('T')[0];
    const checkinInput = document.getElementById('checkin');
    if (checkinInput) {
        checkinInput.setAttribute('min', today);
    }
    
    // Ensure hamburger menu is initialized
    const hamburgerEl = document.getElementById('hamburger');
    const navMenuEl = document.getElementById('navMenu');
    
    if (hamburgerEl && navMenuEl) {
        console.log('Hamburger menu initialized');
        console.log('Hamburger element:', hamburgerEl);
        console.log('Nav menu element:', navMenuEl);
    } else {
        console.error('Hamburger or nav menu not found!');
    }
});

