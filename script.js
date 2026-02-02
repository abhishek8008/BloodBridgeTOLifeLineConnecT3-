// ===== DOM Elements =====
const navbar = document.querySelector('.navbar');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const donorForm = document.getElementById('donorForm');
const searchForm = document.getElementById('searchForm');
const contactForm = document.getElementById('contactForm');
const modal = document.getElementById('successModal');
const modalMessage = document.getElementById('modalMessage');

// ===== Mobile Navigation =====
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ===== Navbar Scroll Effect =====
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// ===== Active Navigation Link =====
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 150;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        
        if (navLink) {
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLink.classList.add('active');
            } else {
                navLink.classList.remove('active');
            }
        }
    });
});

// ===== Animated Counter =====
const statNumbers = document.querySelectorAll('.stat-number');

const animateCounter = (element) => {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    
    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current).toLocaleString();
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target.toLocaleString() + '+';
        }
    };
    
    updateCounter();
};

// Intersection Observer for counter animation
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

statNumbers.forEach(stat => counterObserver.observe(stat));

// ===== Form Submissions =====
// Donor Registration Form
donorForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(donorForm);
    const data = Object.fromEntries(formData);
    
    // Validate age
    const dob = new Date(data.dob);
    const today = new Date();
    const age = Math.floor((today - dob) / (365.25 * 24 * 60 * 60 * 1000));
    
    if (age < 17) {
        showModal('Age Requirement', 'You must be at least 17 years old to donate blood.');
        return;
    }
    
    // Simulate form submission
    console.log('Donor Registration:', data);
    
    // Show success modal
    showModal('Registration Successful!', `Thank you, ${data.firstName}! Your donor registration has been submitted. We'll contact you at ${data.email} with appointment details.`);
    
    // Reset form
    donorForm.reset();
});

// Blood Search Form
searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(searchForm);
    const data = Object.fromEntries(formData);
    
    // Simulate search results
    displaySearchResults(data.searchBloodType, data.location);
});

// Contact Form
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);
    
    console.log('Contact Form:', data);
    
    showModal('Message Sent!', 'Thank you for reaching out. Our team will get back to you within 24 hours.');
    
    contactForm.reset();
});

// ===== Display Search Results =====
function displaySearchResults(bloodType, location) {
    const resultsContainer = document.getElementById('searchResults');
    
    // Simulated blood bank data
    const bloodBanks = [
        {
            name: 'City Central Blood Bank',
            address: '456 Medical Center Dr, ' + location,
            phone: '(555) 234-5678',
            distance: '2.3 miles',
            availability: 'available',
            units: 15
        },
        {
            name: 'Regional Hospital Blood Center',
            address: '789 Healthcare Blvd, ' + location,
            phone: '(555) 345-6789',
            distance: '4.1 miles',
            availability: 'available',
            units: 8
        },
        {
            name: 'Community Blood Services',
            address: '321 Donor Lane, ' + location,
            phone: '(555) 456-7890',
            distance: '5.7 miles',
            availability: 'limited',
            units: 3
        }
    ];
    
    resultsContainer.innerHTML = `
        <h3 style="grid-column: 1/-1; margin-bottom: 10px; color: #2c3e50;">
            Search Results for ${bloodType} in ${location}
        </h3>
        ${bloodBanks.map(bank => `
            <div class="result-card">
                <h4><i class="fas fa-hospital"></i> ${bank.name}</h4>
                <p><i class="fas fa-map-marker-alt"></i> ${bank.address}</p>
                <p><i class="fas fa-phone"></i> ${bank.phone}</p>
                <p><i class="fas fa-route"></i> ${bank.distance} away</p>
                <p><i class="fas fa-tint"></i> ${bank.units} units of ${bloodType} available</p>
                <span class="availability ${bank.availability}">
                    ${bank.availability === 'available' ? 'Available' : 'Limited Supply'}
                </span>
            </div>
        `).join('')}
    `;
    
    // Scroll to results
    resultsContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ===== Modal Functions =====
function showModal(title, message) {
    const modalContent = modal.querySelector('.modal-content');
    modalContent.querySelector('h3').textContent = title;
    modalMessage.textContent = message;
    modal.classList.add('active');
}

function closeModal() {
    modal.classList.remove('active');
}

// Close modal when clicking outside
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// Close modal with close button
const closeBtn = modal.querySelector('.close-modal');
if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
}

// ===== Smooth Scroll for Anchor Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const navHeight = navbar.offsetHeight;
            const targetPosition = target.offsetTop - navHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===== Blood Card Hover Effects =====
const bloodCards = document.querySelectorAll('.blood-card');
bloodCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateX(10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateX(0) scale(1)';
    });
});

// ===== Newsletter Form =====
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input[type="email"]').value;
        
        console.log('Newsletter subscription:', email);
        showModal('Subscribed!', 'Thank you for subscribing to our newsletter. You\'ll receive updates about blood donation drives and health tips.');
        
        newsletterForm.reset();
    });
}

// ===== Scroll Reveal Animation =====
const revealElements = document.querySelectorAll('.about-card, .blood-card, .process-step, .contact-item');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    revealObserver.observe(el);
});

// ===== Hamburger Animation =====
hamburger.addEventListener('click', function() {
    const spans = this.querySelectorAll('span');
    
    if (this.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// ===== Page Load Animation =====
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// ===== Console Welcome Message =====
console.log('%c🩸 LifeBlood - Save Lives, Donate Blood', 'color: #dc3545; font-size: 20px; font-weight: bold;');
console.log('%cThank you for visiting our blood donation platform!', 'color: #2c3e50; font-size: 14px;');
