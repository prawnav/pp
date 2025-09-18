// DOM Elements
const disposalDateInput = document.getElementById('disposal-date');
const calculateBtn = document.getElementById('calculate-btn');
const resultsContainer = document.getElementById('results-container');
const errorMessage = document.getElementById('error-message');
const decompositionDateElement = document.getElementById('decomposition-date');
const countdownDisplay = document.getElementById('countdown-display');
const pledgeBtn = document.getElementById('pledge-btn');
const learnMoreBtn = document.getElementById('learn-more');
const popupModal = document.getElementById('popup-modal');
const closePopup = document.querySelector('.close-popup');
const toast = document.getElementById('toast');
const confettiCanvas = document.getElementById('confetti-canvas');

// Global variables
let countdownInterval;
let decompositionDate;

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    setupEventListeners();
    setupScrollArrow();
});

// Event Listeners
function setupEventListeners() {
    calculateBtn.addEventListener('click', handleCalculateDecomposition);
    pledgeBtn.addEventListener('click', handlePledge);
    learnMoreBtn.addEventListener('click', showLearnMoreModal);
    closePopup.addEventListener('click', hideLearnMoreModal);
    
    // Close modal when clicking outside
    popupModal.addEventListener('click', function(e) {
        if (e.target === popupModal) {
            hideLearnMoreModal();
        }
    });
    
    // Enter key support for date input
    disposalDateInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            handleCalculateDecomposition();
        }
    });
}

// Scroll arrow functionality
function setupScrollArrow() {
    const scrollArrow = document.querySelector('.scroll-arrow');
    scrollArrow.addEventListener('click', function() {
        document.querySelector('.reuse-section').scrollIntoView({
            behavior: 'smooth'
        });
    });
}

// Handle decomposition calculation
function handleCalculateDecomposition() {
    const selectedDate = disposalDateInput.value;
    
    if (!selectedDate) {
        showError();
        return;
    }
    
    hideError();
    calculateDecompositionDate(selectedDate);
    showResults();
    startCountdown();
}

// Calculate decomposition date (add 28 days)
function calculateDecompositionDate(disposalDate) {
    const disposal = new Date(disposalDate);
    decompositionDate = new Date(disposal);
    decompositionDate.setDate(decompositionDate.getDate() + 28);
    
    // Format the date for display
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    decompositionDateElement.textContent = decompositionDate.toLocaleDateString('en-US', options);
}

// Start countdown timer
function startCountdown() {
    // Clear any existing interval
    if (countdownInterval) {
        clearInterval(countdownInterval);
    }
    
    countdownInterval = setInterval(updateCountdown, 1000);
    updateCountdown(); // Update immediately
}

// Update countdown display
function updateCountdown() {
    const now = new Date().getTime();
    const target = decompositionDate.getTime();
    const difference = target - now;
    
    if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);
        
        countdownDisplay.innerHTML = `
            <div style="display: flex; justify-content: center; gap: 20px; flex-wrap: wrap;">
                <div style="text-align: center;">
                    <div style="font-size: 2rem; font-weight: bold; color: #4caf50;">${days}</div>
                    <div style="font-size: 0.9rem; opacity: 0.8;">days</div>
                </div>
                <div style="text-align: center;">
                    <div style="font-size: 2rem; font-weight: bold; color: #4caf50;">${hours}</div>
                    <div style="font-size: 0.9rem; opacity: 0.8;">hours</div>
                </div>
                <div style="text-align: center;">
                    <div style="font-size: 2rem; font-weight: bold; color: #4caf50;">${minutes}</div>
                    <div style="font-size: 0.9rem; opacity: 0.8;">minutes</div>
                </div>
                <div style="text-align: center;">
                    <div style="font-size: 2rem; font-weight: bold; color: #4caf50;">${seconds}</div>
                    <div style="font-size: 0.9rem; opacity: 0.8;">seconds</div>
                </div>
            </div>
        `;
    } else {
        countdownDisplay.innerHTML = '<div style="font-size: 1.5rem; color: #4caf50; font-weight: bold;">🎉 Your packaging has decomposed! 🎉</div>';
        clearInterval(countdownInterval);
    }
}

// Show/hide functions
function showResults() {
    resultsContainer.style.display = 'block';
    resultsContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function showError() {
    errorMessage.style.display = 'block';
    setTimeout(() => {
        errorMessage.style.display = 'none';
    }, 3000);
}

function hideError() {
    errorMessage.style.display = 'none';
}

// Handle pledge button
function handlePledge() {
    showToast('Thank you for making a difference! 🌱');
    createConfettiAnimation();
}

// Show toast notification
function showToast(message) {
    const toastMessage = document.getElementById('toast-message');
    toastMessage.textContent = message;
    toast.style.display = 'block';
    
    setTimeout(() => {
        toast.style.display = 'none';
    }, 3000);
}

// Learn more modal functions
function showLearnMoreModal() {
    popupModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function hideLearnMoreModal() {
    popupModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Confetti Animation
function createConfettiAnimation() {
    const canvas = confettiCanvas;
    const ctx = canvas.getContext('2d');
    
    // Set canvas size
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    // Confetti particles
    const particles = [];
    const colors = ['#4caf50', '#8bc34a', '#cddc39', '#ffeb3b', '#ffc107'];
    
    // Create particles
    for (let i = 0; i < 100; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: -10,
            vx: (Math.random() - 0.5) * 4,
            vy: Math.random() * 3 + 2,
            color: colors[Math.floor(Math.random() * colors.length)],
            size: Math.random() * 5 + 2,
            life: 0,
            maxLife: Math.random() * 100 + 100
        });
    }
    
    // Animation function
    function animateConfetti() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            
            // Update particle
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.1; // gravity
            p.life++;
            
            // Calculate opacity
            const opacity = Math.max(0, 1 - (p.life / p.maxLife));
            
            // Draw particle
            ctx.save();
            ctx.globalAlpha = opacity;
            ctx.fillStyle = p.color;
            ctx.fillRect(p.x, p.y, p.size, p.size);
            ctx.restore();
            
            // Remove dead particles
            if (p.life >= p.maxLife || p.y > canvas.height) {
                particles.splice(i, 1);
            }
        }
        
        // Continue animation if particles exist
        if (particles.length > 0) {
            requestAnimationFrame(animateConfetti);
        } else {
            // Clear canvas when done
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    }
    
    // Start animation
    animateConfetti();
}

// Handle window resize for confetti canvas
window.addEventListener('resize', function() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
});

// Add smooth scrolling for all internal links
document.addEventListener('click', function(e) {
    if (e.target.matches('a[href^="#"]')) {
        e.preventDefault();
        const target = document.querySelector(e.target.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    }
});

// Add intersection observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.reuse-card, .why-content, .timer-section .container');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
});

// Add hover effects for reuse cards
document.addEventListener('DOMContentLoaded', function() {
    const reuseCards = document.querySelectorAll('.reuse-card');
    
    reuseCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Handle touch interactions for mobile
let touchStartX = 0;
let touchStartY = 0;

document.addEventListener('touchstart', function(e) {
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
});

document.addEventListener('touchmove', function(e) {
    if (!touchStartX || !touchStartY) {
        return;
    }
    
    const touchEndX = e.touches[0].clientX;
    const touchEndY = e.touches[0].clientY;
    
    const diffX = touchStartX - touchEndX;
    const diffY = touchStartY - touchEndY;
    
    // Handle horizontal swipe on reuse cards section
    const reuseCards = document.querySelector('.reuse-cards');
    if (reuseCards && reuseCards.contains(e.target)) {
        if (Math.abs(diffX) > Math.abs(diffY)) {
            e.preventDefault(); // Prevent vertical scroll
        }
    }
});

// Keyboard navigation support
document.addEventListener('keydown', function(e) {
    // Escape key closes modal
    if (e.key === 'Escape' && popupModal.style.display === 'flex') {
        hideLearnMoreModal();
    }
    
    // Space bar or Enter on pledge button
    if ((e.key === ' ' || e.key === 'Enter') && e.target === pledgeBtn) {
        e.preventDefault();
        handlePledge();
    }
});

// Performance optimization: Debounce resize events
let resizeTimeout;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(function() {
        confettiCanvas.width = window.innerWidth;
        confettiCanvas.height = window.innerHeight;
    }, 100);
});
