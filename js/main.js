document.addEventListener('DOMContentLoaded', function() {
    
    // Mobile menu functionality
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset;
        if (scrollTop > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Get floating elements
    const floatingTopRight = document.getElementById('floatingTopRight');
    const floatingBottomLeft = document.getElementById('floatingBottomLeft');
    
    // Debug: Check if elements exist
    console.log('Top Right Element:', floatingTopRight);
    console.log('Bottom Left Element:', floatingBottomLeft);
    
    // Simple mouse follow effect
    document.addEventListener('mousemove', function(event) {
        const x = event.clientX;
        const y = event.clientY;
        
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        
        const moveX = (x - centerX) / 50; 
        const moveY = (y - centerY) / 50;
        
        // Top right element follows mouse
        if (floatingTopRight) {
            floatingTopRight.style.transform = `translate(${moveX}px, ${moveY}px)`;
        }
        
        // Bottom left element moves opposite
        if (floatingBottomLeft) {
            floatingBottomLeft.style.transform = `translate(${-moveX}px, ${-moveY}px)`;
        }
    });

    // Button handlers
    const startTrialBtns = document.querySelectorAll('.btn-primary');
    const exploreBtns = document.querySelectorAll('.btn-secondary');
    const freeTrialBtn = document.querySelector('.btn-free-trial');

    startTrialBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            console.log('Start Free Trial clicked');
        });
    });

    exploreBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            console.log('Explore Features clicked');
        });
    });

    if (freeTrialBtn) {
        freeTrialBtn.addEventListener('click', function() {
            console.log('Navigation Free Trial clicked');
        });
    }

    // Dashboard hover effect
    const dashboardContainer = document.querySelector('.dashboard-container');
    if (dashboardContainer) {
        dashboardContainer.addEventListener('mouseenter', function() {
            this.style.transform = 'perspective(1000px) rotateX(5deg) rotateY(-5deg) scale(1.02)';
        });
        
        dashboardContainer.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(10deg) rotateY(-10deg) scale(1)';
        });
    }
});
