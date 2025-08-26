// Smooth scroll reveal animation
const revealElements = document.querySelectorAll('.reveal');

const revealOnScroll = () => {
    revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight - 100) {
            element.style.animation = 'reveal 0.8s ease forwards';
        }
    });
};

// Timeline items staggered animation
const timelineItems = document.querySelectorAll('.timeline-item');

const animateTimeline = () => {
    timelineItems.forEach((item, index) => {
        const itemTop = item.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (itemTop < windowHeight - 50) {
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }, index * 100);
        }
    });
};

// Skill tags wave animation
const skillTags = document.querySelectorAll('.skill-tags span');

const animateSkills = () => {
    skillTags.forEach((tag, index) => {
        const tagTop = tag.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (tagTop < windowHeight - 50) {
            setTimeout(() => {
                tag.style.opacity = '1';
                tag.style.transform = 'translateY(0)';
            }, index * 100);
        }
    });
};

// Initialize animations
const initAnimations = () => {
    // Set initial states
    timelineItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = 'all 0.4s ease';
    });
    
    skillTags.forEach(tag => {
        tag.style.opacity = '0';
        tag.style.transform = 'translateY(20px)';
        tag.style.transition = 'all 0.4s ease';
    });
    
    // Run initial check
    revealOnScroll();
    animateTimeline();
    animateSkills();
};

// Event listeners
window.addEventListener('scroll', () => {
    revealOnScroll();
    animateTimeline();
    animateSkills();
});

window.addEventListener('load', initAnimations);

// Smooth scrolling for navigation links
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// Add loading animation to page
document.addEventListener('DOMContentLoaded', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    window.addEventListener('load', function() {
        document.body.style.opacity = '1';
    });
});
