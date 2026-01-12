// ===== SMOOTH SCROLLING =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 85;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });

            // Close mobile menu if open
            const navMenu = document.getElementById('nav-menu');
            navMenu.classList.remove('active');
        }
    });
});

// ===== STICKY HEADER WITH SHADOW ON SCROLL =====
const header = document.getElementById('header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// ===== MOBILE MENU TOGGLE =====
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    const icon = navToggle.querySelector('i');
    if (navMenu.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// ===== ACTIVE NAVIGATION LINK =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveLink() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 150;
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

window.addEventListener('scroll', updateActiveLink);

// ===== ANIMATED COUNTER FOR IMPACT STATISTICS =====
const counters = document.querySelectorAll('.stat-number');
let counterAnimated = false;

function animateCounters() {
    if (counterAnimated) return;
    
    const impactSection = document.getElementById('impact');
    const impactPosition = impactSection.getBoundingClientRect().top;
    const screenPosition = window.innerHeight;
    
    if (impactPosition < screenPosition) {
        counterAnimated = true;
        
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            const increment = target / 100;
            let current = 0;
            
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    counter.textContent = Math.ceil(current);
                    setTimeout(updateCounter, 20);
                } else {
                    counter.textContent = target;
                }
            };
            
            updateCounter();
        });
    }
}

window.addEventListener('scroll', animateCounters);

// ===== SCROLL-TRIGGERED FADE-IN ANIMATIONS =====
const fadeElements = document.querySelectorAll('.fade-in, .program-card, .stat-card, .testimonial-card, .value-item');

function checkFadeIn() {
    fadeElements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight - 100;
        
        if (elementPosition < screenPosition) {
            element.classList.add('visible');
        }
    });
}

window.addEventListener('scroll', checkFadeIn);
window.addEventListener('load', checkFadeIn);

// ===== CONTACT FORM VALIDATION & SUBMISSION =====
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value.trim();
    
    // Basic validation
    if (!name || !email || !subject || !message) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        return;
    }
    
    // Success message (in production, this would send to a server)
    alert('Thank you for reaching out! We will get back to you within 24-48 hours.');
    contactForm.reset();
});

// ===== MODAL FUNCTIONS =====
const modal = document.getElementById('form-modal');
const modalBody = document.getElementById('modal-body');

function openDonationForm() {
    const donationFormHTML = `
        <h2 style="font-family: 'Poppins', sans-serif; color: #FF6B9D; margin-bottom: 20px;">Make a Donation</h2>
        <p style="color: #7F8C8D; margin-bottom: 30px;">Your contribution will directly support girl children's education and empowerment.</p>
        <form id="donation-form" style="display: flex; flex-direction: column; gap: 20px;">
            <div class="form-group">
                <label for="donor-name">Full Name *</label>
                <input type="text" id="donor-name" required>
            </div>
            <div class="form-group">
                <label for="donor-email">Email Address *</label>
                <input type="email" id="donor-email" required>
            </div>
            <div class="form-group">
                <label for="donor-phone">Phone Number *</label>
                <input type="tel" id="donor-phone" required>
            </div>
            <div class="form-group">
                <label for="donation-amount">Donation Amount (₹) *</label>
                <select id="donation-amount" required>
                    <option value="">Select amount</option>
                    <option value="500">₹500 - Books for one girl</option>
                    <option value="2000">₹2,000 - One month education</option>
                    <option value="5000">₹5,000 - Digital literacy program</option>
                    <option value="24000">₹24,000 - Full year scholarship</option>
                    <option value="custom">Custom Amount</option>
                </select>
            </div>
            <div class="form-group" id="custom-amount-group" style="display: none;">
                <label for="custom-amount">Enter Custom Amount (₹)</label>
                <input type="number" id="custom-amount" min="100">
            </div>
            <div class="form-group">
                <label for="donation-message">Message (Optional)</label>
                <textarea id="donation-message" rows="3"></textarea>
            </div>
            <button type="submit" class="btn btn-primary btn-block">Proceed to Payment</button>
        </form>
    `;
    
    modalBody.innerHTML = donationFormHTML;
    modal.classList.add('active');
    
    // Handle custom amount visibility
    document.getElementById('donation-amount').addEventListener('change', function() {
        const customGroup = document.getElementById('custom-amount-group');
        if (this.value === 'custom') {
            customGroup.style.display = 'flex';
        } else {
            customGroup.style.display = 'none';
        }
    });
    
    // Handle form submission
    document.getElementById('donation-form').addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Thank you for your generous donation! You will be redirected to the payment gateway.');
        closeModal();
    });
}

function openVolunteerForm() {
    const volunteerFormHTML = `
        <h2 style="font-family: 'Poppins', sans-serif; color: #FF6B9D; margin-bottom: 20px;">Become a Volunteer</h2>
        <p style="color: #7F8C8D; margin-bottom: 30px;">Join our team and make a direct impact in the lives of girl children.</p>
        <form id="volunteer-form" style="display: flex; flex-direction: column; gap: 20px;">
            <div class="form-group">
                <label for="volunteer-name">Full Name *</label>
                <input type="text" id="volunteer-name" required>
            </div>
            <div class="form-group">
                <label for="volunteer-email">Email Address *</label>
                <input type="email" id="volunteer-email" required>
            </div>
            <div class="form-group">
                <label for="volunteer-phone">Phone Number *</label>
                <input type="tel" id="volunteer-phone" required>
            </div>
            <div class="form-group">
                <label for="volunteer-location">City/Location *</label>
                <input type="text" id="volunteer-location" required>
            </div>
            <div class="form-group">
                <label for="volunteer-role">Interested In *</label>
                <select id="volunteer-role" required>
                    <option value="">Select role</option>
                    <option value="teaching">Teaching & Tutoring</option>
                    <option value="mentorship">Mentorship Programs</option>
                    <option value="digital">Digital Literacy Training</option>
                    <option value="counseling">Counseling & Support</option>
                    <option value="events">Event Organization</option>
                    <option value="other">Other</option>
                </select>
            </div>
            <div class="form-group">
                <label for="volunteer-experience">Relevant Experience/Skills</label>
                <textarea id="volunteer-experience" rows="3"></textarea>
            </div>
            <div class="form-group">
                <label for="volunteer-availability">Availability *</label>
                <select id="volunteer-availability" required>
                    <option value="">Select availability</option>
                    <option value="weekdays">Weekdays</option>
                    <option value="weekends">Weekends</option>
                    <option value="flexible">Flexible</option>
                </select>
            </div>
            <button type="submit" class="btn btn-primary btn-block">Submit Application</button>
        </form>
    `;
    
    modalBody.innerHTML = volunteerFormHTML;
    modal.classList.add('active');
    
    // Handle form submission
    document.getElementById('volunteer-form').addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Thank you for your interest in volunteering! We will contact you within 3-5 business days.');
        closeModal();
    });
}

function openPartnerForm() {
    const partnerFormHTML = `
        <h2 style="font-family: 'Poppins', sans-serif; color: #FF6B9D; margin-bottom: 20px;">Partnership Inquiry</h2>
        <p style="color: #7F8C8D; margin-bottom: 30px;">Let's collaborate to create greater impact together.</p>
        <form id="partner-form" style="display: flex; flex-direction: column; gap: 20px;">
            <div class="form-group">
                <label for="partner-org">Organization Name *</label>
                <input type="text" id="partner-org" required>
            </div>
            <div class="form-group">
                <label for="partner-name">Contact Person *</label>
                <input type="text" id="partner-name" required>
            </div>
            <div class="form-group">
                <label for="partner-email">Email Address *</label>
                <input type="email" id="partner-email" required>
            </div>
            <div class="form-group">
                <label for="partner-phone">Phone Number *</label>
                <input type="tel" id="partner-phone" required>
            </div>
            <div class="form-group">
                <label for="partner-type">Partnership Type *</label>
                <select id="partner-type" required>
                    <option value="">Select type</option>
                    <option value="corporate">Corporate CSR</option>
                    <option value="education">Educational Institution</option>
                    <option value="government">Government Body</option>
                    <option value="ngo">NGO Collaboration</option>
                    <option value="international">International Organization</option>
                    <option value="other">Other</option>
                </select>
            </div>
            <div class="form-group">
                <label for="partner-proposal">Partnership Proposal *</label>
                <textarea id="partner-proposal" rows="5" required placeholder="Please describe your partnership idea and how we can collaborate..."></textarea>
            </div>
            <button type="submit" class="btn btn-primary btn-block">Submit Inquiry</button>
        </form>
    `;
    
    modalBody.innerHTML = partnerFormHTML;
    modal.classList.add('active');
    
    // Handle form submission
    document.getElementById('partner-form').addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Thank you for your partnership inquiry! Our team will review your proposal and contact you within 5-7 business days.');
        closeModal();
    });
}

function closeModal() {
    modal.classList.remove('active');
}

// Close modal when clicking outside
modal.addEventListener('click', function(e) {
    if (e.target === modal) {
        closeModal();
    }
});

// ===== INITIALIZE ON PAGE LOAD =====
window.addEventListener('load', () => {
    checkFadeIn();
    updateActiveLink();
});

// ===== PREVENT FORM RESUBMISSION ON PAGE REFRESH =====
if (window.history.replaceState) {
    window.history.replaceState(null, null, window.location.href);
}