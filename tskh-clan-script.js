// TSKH Clan Website - Interactive JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Remove loading screen
    setTimeout(() => {
        const loadingScreen = document.querySelector('.loading-screen');
        if (loadingScreen) {
            loadingScreen.style.opacity = '0';
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 500);
        }
    }, 1500);

    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    hamburger?.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Smooth Scrolling for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                // Close mobile menu if open
                navMenu.classList.remove('active');
            }
        });
    });

    // Modal Functionality
    const modal = document.getElementById('testModal');
    const testMeBtns = document.querySelectorAll('#testMeBtn, #testMeBtn2, #joinBtn');
    const closeModal = document.querySelector('.close-modal');

    // Open modal when test me buttons are clicked
    testMeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            if (modal) {
                modal.style.display = 'block';
                document.body.style.overflow = 'hidden';
            }
        });
    });

    // Close modal functionality
    closeModal?.addEventListener('click', function() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });

    // Close modal when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Form Submission - Modal Form
    const modalTestForm = document.getElementById('modalTestForm');
    modalTestForm?.addEventListener('submit', function(e) {
        e.preventDefault();
        handleTestFormSubmission(this);
    });

    // Form Submission - Contact Form
    const contactTestForm = document.getElementById('testForm');
    contactTestForm?.addEventListener('submit', function(e) {
        e.preventDefault();
        handleTestFormSubmission(this);
    });

    // Handle Test Form Submission
    function handleTestFormSubmission(form) {
        const formData = new FormData(form);
        const gameName = formData.get('gameName') || form.querySelector('input[type="text"]').value;
        const email = formData.get('email') || form.querySelector('input[type="email"]').value;
        const playerId = formData.get('playerId') || form.querySelectorAll('input[type="text"]')[1]?.value;
        const message = formData.get('message') || form.querySelector('textarea').value;

        // Create email content
        const emailSubject = encodeURIComponent('TSKH Clan Test Request - ' + gameName);
        const emailBody = encodeURIComponent(
            `TSKH CLAN TEST REQUEST\n\n` +
            `========================\n\n` +
            `Game Name: ${gameName}\n` +
            `Email: ${email}\n` +
            `Standoff 2 Player ID: ${playerId}\n` +
            `Message: ${message}\n\n` +
            `========================\n` +
            `This is a test request to join TSKH - The Standoff 2 Khans\n` +
            `Only pro players and old players have chance to join TSKH.\n` +
            `UNDEFEATED • ELITE • LEGENDARY`
        );

        // Open email client
        window.location.href = `mailto:nikolozisartania5@gmail.com?subject=${emailSubject}&body=${emailBody}`;

        // Show success message
        showNotification('Test request sent! Check your email to send the message to TSKH leadership.', 'success');

        // Reset form and close modal
        form.reset();
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    }

    // Claim Spot Buttons
    const claimSpotBtns = document.querySelectorAll('.claim-spot-btn');
    claimSpotBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Open modal with pre-filled context
            if (modal) {
                modal.style.display = 'block';
                document.body.style.overflow = 'hidden';
                
                // Pre-fill the message
                const textarea = modal.querySelector('textarea');
                if (textarea) {
                    textarea.value = 'I want to claim a spot in TSKH as an elite member. I am a pro player with exceptional skills and I believe I deserve to join the undefeated clan.';
                }
            }
        });
    });

    // Notification System
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}"></i>
                <span>${message}</span>
            </div>
        `;
        
        // Add notification styles if not already added
        if (!document.querySelector('#notification-styles')) {
            const style = document.createElement('style');
            style.id = 'notification-styles';
            style.textContent = `
                .notification {
                    position: fixed;
                    top: 100px;
                    right: 20px;
                    background: linear-gradient(45deg, #FFD700, #FFA500);
                    color: #000;
                    padding: 1rem 1.5rem;
                    border-radius: 10px;
                    box-shadow: 0 10px 30px rgba(255, 215, 0, 0.3);
                    z-index: 3000;
                    animation: slideInRight 0.5s ease-out;
                    max-width: 350px;
                    font-weight: 600;
                }
                
                .notification-content {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                }
                
                @keyframes slideInRight {
                    from {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
                
                .notification-success {
                    background: linear-gradient(45deg, #4CAF50, #45a049);
                    color: white;
                }
            `;
            document.head.appendChild(style);
        }
        
        document.body.appendChild(notification);
        
        // Remove notification after 5 seconds
        setTimeout(() => {
            notification.style.animation = 'slideInRight 0.5s ease-out reverse';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 500);
        }, 5000);
    }

    // Scroll Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.8s ease-out forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements for scroll animations
    document.querySelectorAll('.member-card, .value-item, .requirement-item, .contact-item').forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });

    // Add CSS animation
    const animationStyle = document.createElement('style');
    animationStyle.textContent = `
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(animationStyle);

    // Parallax Effect for Hero Section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const heroBg = document.querySelector('.hero-bg');
        if (heroBg) {
            heroBg.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });

    // Active Navigation Highlighting
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 100)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });

    // Add active link styling
    const activeLinkStyle = document.createElement('style');
    activeLinkStyle.textContent = `
        .nav-link.active {
            color: #FFD700 !important;
            text-shadow: 0 0 10px rgba(255, 215, 0, 0.5);
        }
        .nav-link.active::after {
            width: 100%;
        }
    `;
    document.head.appendChild(activeLinkStyle);

    // Typing Effect for Hero Title
    const tskhMain = document.querySelector('.tskh-main');
    if (tskhMain) {
        const text = tskhMain.textContent;
        tskhMain.textContent = '';
        let index = 0;

        function typeWriter() {
            if (index < text.length) {
                tskhMain.textContent += text.charAt(index);
                index++;
                setTimeout(typeWriter, 150);
            }
        }

        setTimeout(typeWriter, 2000);
    }

    // Stats Counter Animation
    function animateCounter(element, target, suffix = '') {
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current) + suffix;
        }, 30);
    }

    // Trigger counter animation when stats are visible
    const statsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumbers = entry.target.querySelectorAll('.stat-number');
                statNumbers.forEach(stat => {
                    const text = stat.textContent;
                    if (text === '∞') {
                        // Special handling for infinity symbol
                        stat.style.animation = 'pulse 2s infinite';
                    } else if (text === '100%') {
                        animateCounter(stat, 100, '%');
                    }
                });
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) {
        statsObserver.observe(heroStats);
    }

    // Add hover sound effects (optional - requires audio files)
    function addHoverSound() {
        const interactiveElements = document.querySelectorAll('button, .nav-link, .member-card, .value-item');
        
        interactiveElements.forEach(element => {
            element.addEventListener('mouseenter', function() {
                // Create a subtle hover sound using Web Audio API
                const audioContext = new (window.AudioContext || window.webkitAudioContext)();
                const oscillator = audioContext.createOscillator();
                const gainNode = audioContext.createGain();
                
                oscillator.connect(gainNode);
                gainNode.connect(audioContext.destination);
                
                oscillator.frequency.value = 800;
                oscillator.type = 'sine';
                gainNode.gain.value = 0.1;
                
                oscillator.start();
                oscillator.stop(audioContext.currentTime + 0.05);
            });
        });
    }

    // Initialize hover sounds on user interaction (to avoid autoplay restrictions)
    document.addEventListener('click', function initAudio() {
        addHoverSound();
        document.removeEventListener('click', initAudio);
    }, { once: true });

    // Easter Egg: Konami Code for special effect
    let konamiCode = [];
    const konamiPattern = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    
    document.addEventListener('keydown', function(e) {
        konamiCode.push(e.key);
        konamiCode = konamiCode.slice(-10);
        
        if (konamiCode.join(',') === konamiPattern.join(',')) {
            activateEasterEgg();
        }
    });

    function activateEasterEgg() {
        showNotification('🏆 TSKH SECRET MODE ACTIVATED! You are truly worthy! 🏆', 'success');
        document.body.style.animation = 'pulse 0.5s ease-in-out 3';
        
        // Add special styling temporarily
        const easterEggStyle = document.createElement('style');
        easterEggStyle.textContent = `
            @keyframes pulse {
                0%, 100% { transform: scale(1); }
                50% { transform: scale(1.02); }
            }
        `;
        document.head.appendChild(easterEggStyle);
        
        setTimeout(() => {
            document.body.style.animation = '';
        }, 1500);
    }

    console.log('🏆 TSKH Clan Website Loaded Successfully! 🏆');
    console.log('UNDEFEATED • ELITE • LEGENDARY');
});
