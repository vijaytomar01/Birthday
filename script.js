let currentPage = 1;
const totalPages = 5;

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    createPage1Hearts();
    createFallingFlowers();
    createFireworks();
    createConfetti();
    createHearts();
    initMouseFlowerStars();

    // Add fade-in animation to initial content
    setTimeout(() => {
        document.querySelector('#page1 .content').classList.add('fade-in');
    }, 500);
});

// Navigation function with different transitions for each page
function nextPage() {
    if (currentPage < totalPages) {
        const currentPageEl = document.getElementById(`page${currentPage}`);
        const nextPageEl = document.getElementById(`page${currentPage + 1}`);

        // Get transition effect based on current page
        const transitionEffect = getTransitionEffect(currentPage);

        // Hide current page
        currentPageEl.classList.remove('active');
        currentPageEl.classList.add('slide-out-left');

        // Show next page with specific transition
        setTimeout(() => {
            // Completely hide current page
            currentPageEl.style.visibility = 'hidden';
            currentPageEl.style.zIndex = '1';

            // Show next page with unique transition
            nextPageEl.style.visibility = 'visible';
            nextPageEl.style.zIndex = '10';
            nextPageEl.classList.remove('slide-out-left');
            nextPageEl.classList.add('active', transitionEffect);

            // Quick content animation
            setTimeout(() => {
                const content = nextPageEl.querySelector('.content');
                if (content) {
                    content.classList.add('fade-in');
                }
            }, 100);
        }, 150);

        currentPage++;

        // Quick special effects
        if (currentPage === 3) {
            setTimeout(startFireworks, 300);
        }
        if (currentPage === 4) {
            setTimeout(startConfetti, 300);
        }
    }
}

// Get different transition effect for each page
function getTransitionEffect(fromPage) {
    switch(fromPage) {
        case 1: return 'zoom-in-bounce';  // Page 1 to 2: Bouncy zoom
        case 2: return 'slide-up-fast';   // Page 2 to 3: Fast slide up
        case 3: return 'flip-in';         // Page 3 to 4: 3D flip
        case 4: return 'spiral-in';       // Page 4 to 5: Spiral effect
        default: return 'slide-in-right';
    }
}

// Restart journey
function restartJourney() {
    // Reset all pages
    for (let i = 1; i <= totalPages; i++) {
        const page = document.getElementById(`page${i}`);
        if (page) {
            page.classList.remove('active', 'slide-out-left', 'slide-in-right');
            page.style.visibility = 'hidden';
            page.style.zIndex = '1';
            const content = page.querySelector('.content');
            if (content) {
                content.classList.remove('fade-in');
            }
        }
    }

    // Reset page 3 candle state
    const flame = document.getElementById('page3-candle-flame');
    if (flame) {
        flame.classList.remove('off');
    }

    // Show first page with heart-burst effect
    currentPage = 1;
    const firstPage = document.getElementById('page1');
    firstPage.style.visibility = 'visible';
    firstPage.style.zIndex = '10';
    firstPage.classList.add('active', 'heart-burst');

    setTimeout(() => {
        const content = document.querySelector('#page1 .content');
        if (content) {
            content.classList.add('fade-in');
        }
    }, 500);

    // Restart animations
    createPage1Hearts();
    createFallingFlowers();
}

// Create floating hearts for page 1
function createPage1Hearts() {
    const container = document.querySelector('.page1-hearts-container');
    const hearts = ['💖', '💕', '💗', '💝', '💘', '❤️', '🩷', '💜', '🤍', '💙'];
    const colors = ['#ff69b4', '#ff1493', '#da70d6', '#ba55d3', '#9370db', '#ff6347'];

    // Clear existing hearts
    if (container) {
        container.innerHTML = '';
    }

    setInterval(() => {
        if (document.getElementById('page1').classList.contains('active') && container) {
            const heart = document.createElement('div');
            heart.className = 'page1-heart';
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.color = colors[Math.floor(Math.random() * colors.length)];
            heart.style.animationDuration = (Math.random() * 4 + 6) + 's';
            heart.style.animationDelay = Math.random() * 2 + 's';

            container.appendChild(heart);

            // Remove heart after animation
            setTimeout(() => {
                if (heart.parentNode) {
                    heart.parentNode.removeChild(heart);
                }
            }, 10000);
        }
    }, 1200);
}

// Toggle candle function - ONLY for page 3
function togglePage3Candle() {
    // Only work if we're on page 3
    if (currentPage !== 3) return;

    const flame = document.getElementById('page3-candle-flame');
    if (flame) {
        flame.classList.toggle('off');

        // Add celebration effect when lighting the candle (only on page 3)
        if (!flame.classList.contains('off')) {
            createPage3CandleSparkles();
        }
    }
}

// Create sparkles when page 3 candle is lit - ONLY affects page 3
function createPage3CandleSparkles() {
    const candleContainer = document.querySelector('.page3-candle-section');
    const sparkles = ['✨', '⭐', '🌟'];

    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.textContent = sparkles[Math.floor(Math.random() * sparkles.length)];
            sparkle.style.position = 'absolute';
            sparkle.style.left = (Math.random() * 60 - 30) + 'px';
            sparkle.style.top = (Math.random() * 60 - 30) + 'px';
            sparkle.style.fontSize = '1rem';
            sparkle.style.pointerEvents = 'none';
            sparkle.style.animation = 'sparkle 1s ease-out forwards';
            sparkle.style.zIndex = '20';

            candleContainer.appendChild(sparkle);

            setTimeout(() => {
                if (sparkle.parentNode) {
                    sparkle.parentNode.removeChild(sparkle);
                }
            }, 1000);
        }, i * 100);
    }
}

// Create falling flowers animation
function createFallingFlowers() {
    const containers = document.querySelectorAll('.flowers-container');
    const flowers = ['🌸', '🌺', '🌻', '🌷', '🌹', '💐'];
    
    containers.forEach(container => {
        // Clear existing flowers
        container.innerHTML = '';
        
        setInterval(() => {
            if (container.closest('.page').classList.contains('active')) {
                const flower = document.createElement('div');
                flower.className = 'flower';
                flower.textContent = flowers[Math.floor(Math.random() * flowers.length)];
                flower.style.left = Math.random() * 100 + '%';
                flower.style.animationDuration = (Math.random() * 3 + 2) + 's';
                flower.style.animationDelay = Math.random() * 2 + 's';
                
                container.appendChild(flower);
                
                // Remove flower after animation
                setTimeout(() => {
                    if (flower.parentNode) {
                        flower.parentNode.removeChild(flower);
                    }
                }, 5000);
            }
        }, 800);
    });
}

// Create fireworks animation
function createFireworks() {
    const container = document.querySelector('#page3 .fireworks-container');
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3'];
    
    function createFirework() {
        if (document.getElementById('page3').classList.contains('active')) {
            const firework = document.createElement('div');
            firework.className = 'firework';
            firework.style.left = Math.random() * 100 + '%';
            firework.style.top = Math.random() * 100 + '%';
            firework.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            firework.style.boxShadow = `0 0 20px ${colors[Math.floor(Math.random() * colors.length)]}`;
            firework.style.animationDelay = Math.random() * 1 + 's';
            
            container.appendChild(firework);
            
            setTimeout(() => {
                if (firework.parentNode) {
                    firework.parentNode.removeChild(firework);
                }
            }, 1500);
        }
    }
    
    window.startFireworks = function() {
        const interval = setInterval(createFirework, 300);
        setTimeout(() => clearInterval(interval), 5000);
    };
}

// Create confetti animation
function createConfetti() {
    const container = document.querySelector('.confetti-container');
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3', '#fd79a8'];
    
    function createConfettiPiece() {
        if (document.getElementById('page4').classList.contains('active')) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
            confetti.style.animationDelay = Math.random() * 2 + 's';
            
            container.appendChild(confetti);
            
            setTimeout(() => {
                if (confetti.parentNode) {
                    confetti.parentNode.removeChild(confetti);
                }
            }, 4000);
        }
    }
    
    window.startConfetti = function() {
        const interval = setInterval(createConfettiPiece, 150);
        setTimeout(() => clearInterval(interval), 6000);
    };
}

// Create hearts animation
function createHearts() {
    const container = document.querySelector('#page3 .hearts-container');
    const hearts = ['💖', '💕', '💗', '💝', '💘'];
    
    setInterval(() => {
        if (document.getElementById('page3').classList.contains('active')) {
            const heart = document.createElement('div');
            heart.className = 'heart';
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.animationDuration = (Math.random() * 4 + 3) + 's';
            heart.style.animationDelay = Math.random() * 2 + 's';
            
            container.appendChild(heart);
            
            setTimeout(() => {
                if (heart.parentNode) {
                    heart.parentNode.removeChild(heart);
                }
            }, 7000);
        }
    }, 1200);
}

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'ArrowRight' || e.key === ' ') {
        if (currentPage < totalPages) {
            nextPage();
        } else {
            restartJourney();
        }
    }
    if (e.key === 'ArrowLeft' && currentPage === 1) {
        restartJourney();
    }
});

// Add some sparkle effects
function addSparkles() {
    const sparkles = ['✨', '⭐', '🌟', '💫'];
    
    setInterval(() => {
        const sparkle = document.createElement('div');
        sparkle.textContent = sparkles[Math.floor(Math.random() * sparkles.length)];
        sparkle.style.position = 'fixed';
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.fontSize = '1.5rem';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.zIndex = '5';
        sparkle.style.animation = 'sparkle 2s ease-out forwards';
        
        document.body.appendChild(sparkle);
        
        setTimeout(() => {
            if (sparkle.parentNode) {
                sparkle.parentNode.removeChild(sparkle);
            }
        }, 2000);
    }, 3000);
}

// Add sparkle animation to CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes sparkle {
        0% { transform: scale(0) rotate(0deg); opacity: 1; }
        50% { transform: scale(1) rotate(180deg); opacity: 0.8; }
        100% { transform: scale(0) rotate(360deg); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Start sparkles
setTimeout(addSparkles, 2000);

// Mouse Flower Stars Effect
function initMouseFlowerStars() {
    // Check if device supports hover (not a touch device)
    const supportsHover = window.matchMedia('(hover: hover)').matches;
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

    // Skip flower stars on touch devices for better performance
    if (isTouch || !supportsHover) {
        return;
    }

    const flowerStars = ['🌸', '🌺', '🌻', '🌷', '🌹', '💐', '🌼', '🏵️', '✨', '⭐', '🌟', '💫'];
    let mouseX = 0;
    let mouseY = 0;
    let isMoving = false;
    let moveTimeout;
    let throttleTimeout;

    // Track mouse position with throttling for better performance
    document.addEventListener('mousemove', function(e) {
        mouseX = e.clientX;
        mouseY = e.clientY;

        // Throttle flower creation for better performance
        if (throttleTimeout) return;

        throttleTimeout = setTimeout(() => {
            throttleTimeout = null;
        }, 50); // Limit to 20 flowers per second

        // Clear previous timeout
        clearTimeout(moveTimeout);
        isMoving = true;

        // Create flower star at mouse position
        createFlowerStar(mouseX, mouseY);

        // Set timeout to stop creating stars when mouse stops
        moveTimeout = setTimeout(() => {
            isMoving = false;
        }, 100);
    });

    function createFlowerStar(x, y) {
        if (!isMoving) return;

        // Limit number of flower stars on screen
        const existingStars = document.querySelectorAll('.flower-star');
        if (existingStars.length > 15) {
            return; // Don't create more if too many exist
        }

        const flowerStar = document.createElement('div');
        flowerStar.className = 'flower-star';
        flowerStar.textContent = flowerStars[Math.floor(Math.random() * flowerStars.length)];

        // Position at mouse location with slight random offset
        flowerStar.style.left = (x + (Math.random() - 0.5) * 30) + 'px';
        flowerStar.style.top = (y + (Math.random() - 0.5) * 30) + 'px';

        // Random color tint
        const colors = ['#ff6b9d', '#c44569', '#f8b500', '#6c5ce7', '#a29bfe', '#fd79a8', '#fdcb6e'];
        flowerStar.style.color = colors[Math.floor(Math.random() * colors.length)];
        flowerStar.style.filter = `drop-shadow(0 0 5px ${colors[Math.floor(Math.random() * colors.length)]})`;

        document.body.appendChild(flowerStar);

        // Remove after animation completes
        setTimeout(() => {
            if (flowerStar.parentNode) {
                flowerStar.parentNode.removeChild(flowerStar);
            }
        }, 2000);
    }
}

// Responsive helper functions
function isMobileDevice() {
    return window.innerWidth <= 768 || 'ontouchstart' in window || navigator.maxTouchPoints > 0;
}

function adjustAnimationsForDevice() {
    const isMobile = isMobileDevice();

    if (isMobile) {
        // Reduce animation frequency on mobile devices
        const style = document.createElement('style');
        style.textContent = `
            .page1-heart, .flower, .firework, .confetti, .heart {
                animation-duration: 4s !important;
            }
        `;
        document.head.appendChild(style);
    }
}

// Handle orientation changes
window.addEventListener('orientationchange', function() {
    setTimeout(() => {
        adjustAnimationsForDevice();
        // Trigger a resize event to recalculate positions
        window.dispatchEvent(new Event('resize'));
    }, 100);
});

// Handle window resize
window.addEventListener('resize', function() {
    adjustAnimationsForDevice();
});

// Initialize responsive adjustments
document.addEventListener('DOMContentLoaded', function() {
    adjustAnimationsForDevice();
});
