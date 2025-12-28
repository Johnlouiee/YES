// Get DOM elements
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const questionSection = document.getElementById('questionSection');
const successSection = document.getElementById('successSection');
const celebrationImage = document.getElementById('celebrationImage');
const confettiContainer = document.getElementById('confettiContainer');
const tryAgainModal = document.getElementById('tryAgainModal');
const modalOkBtn = document.getElementById('modalOkBtn');
const tryAgainBtn = document.getElementById('tryAgainBtn');

// Track the number of times "No" is clicked
let noClickCount = 0;
let isMoving = false; // Prevent multiple simultaneous movements

// Initial button size for Yes button
let yesScale = 1;

// Get the buttons container to calculate movement boundaries
const buttonsContainer = document.querySelector('.buttons-container');
const container = document.querySelector('.container');

/**
 * Function to show "Try again" modal
 */
function showTryAgainModal() {
    // Show the modal
    tryAgainModal.style.display = 'flex';
    
    // Animate in after a tiny delay
    setTimeout(() => {
        tryAgainModal.classList.add('show');
    }, 10);
}

/**
 * Function to hide "Try again" modal
 */
function hideTryAgainModal() {
    tryAgainModal.classList.remove('show');
    
    // Remove from DOM after animation
    setTimeout(() => {
        tryAgainModal.style.display = 'none';
    }, 300);
}

// Close modal when OK button is clicked
modalOkBtn.addEventListener('click', function() {
    hideTryAgainModal();
    // Move the No button after closing modal
    moveNoButton();
});

// Close modal when clicking outside (on overlay)
tryAgainModal.addEventListener('click', function(e) {
    if (e.target === tryAgainModal) {
        hideTryAgainModal();
        moveNoButton();
    }
});

/**
 * Function to move the "No" button to a random position (much faster)
 */
function moveNoButton() {
    if (isMoving) return; // Prevent overlapping movements
    isMoving = true;
    
    // Get viewport dimensions
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    
    // Get button dimensions
    const buttonRect = noBtn.getBoundingClientRect();
    const buttonWidth = buttonRect.width;
    const buttonHeight = buttonRect.height;
    
    // Calculate safe boundaries (leave margin so button stays visible)
    const margin = 20;
    const maxX = viewportWidth - buttonWidth - margin;
    const maxY = viewportHeight - buttonHeight - margin;
    
    // Generate random position
    const randomX = Math.max(margin, Math.random() * maxX);
    const randomY = Math.max(margin, Math.random() * maxY);
    
    // Move the "No" button to random position with VERY fast transition
    noBtn.style.position = 'fixed';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
    noBtn.style.transition = 'all 0.15s ease-out'; // Much faster!
    noBtn.style.zIndex = '1000';
    
    // Reset moving flag after transition
    setTimeout(() => {
        isMoving = false;
    }, 200);
}

/**
 * Handle "No" button click
 * Shows "Try again" notification and moves the button
 */
noBtn.addEventListener('click', function(e) {
    e.preventDefault();
    e.stopPropagation();
    noClickCount++;
    
    // Show "Try again" modal
    showTryAgainModal();
    
    // Immediately move the button to a random position
    moveNoButton();
    
    // Grow the "Yes" button each time "No" is clicked
    yesScale = Math.min(1.5, yesScale + 0.1); // Maximum scale of 1.5
    yesBtn.style.transform = `scale(${yesScale})`;
    
    // Add a playful bounce effect
    noBtn.style.animation = 'buttonBounce 0.3s ease-in-out';
    
    // Reset animation after it completes
    setTimeout(() => {
        noBtn.style.animation = '';
    }, 300);
});

/**
 * Move button when mouse approaches (makes it nearly impossible to click!)
 */
noBtn.addEventListener('mouseenter', function() {
    // Move immediately when mouse enters
    moveNoButton();
});

// Also track mouse movement near the button for even more aggressive movement
let mouseMoveHandler = null;

// Start tracking mouse movement when page loads
document.addEventListener('mousemove', function(e) {
    if (noClickCount > 0) {
        // Get button position
        const buttonRect = noBtn.getBoundingClientRect();
        const buttonCenterX = buttonRect.left + buttonRect.width / 2;
        const buttonCenterY = buttonRect.top + buttonRect.height / 2;
        
        // Calculate distance from mouse to button
        const distanceX = e.clientX - buttonCenterX;
        const distanceY = e.clientY - buttonCenterY;
        const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);
        
        // If mouse is within 150px of button, move it away!
        if (distance < 150 && !isMoving) {
            moveNoButton();
        }
    }
});

/**
 * Handle "Yes" button click
 * Shows the success section with image and celebration effects
 */
yesBtn.addEventListener('click', function() {
    // Hide the question section
    questionSection.style.display = 'none';
    
    // Show the success section
    successSection.classList.add('show');
    
    // Trigger confetti/hearts animation
    createCelebrationEffect();
    
    // Fade in the image after a short delay
    setTimeout(() => {
        celebrationImage.classList.add('show');
    }, 300);
});

/**
 * Reset the page to initial state
 */
function resetPage() {
    // Reset all state variables
    noClickCount = 0;
    yesScale = 1;
    isMoving = false;
    
    // Hide success section
    successSection.classList.remove('show');
    successSection.style.display = 'none';
    
    // Show question section
    questionSection.style.display = 'block';
    
    // Reset button styles
    yesBtn.style.transform = 'scale(1)';
    noBtn.style.position = '';
    noBtn.style.left = '';
    noBtn.style.top = '';
    noBtn.style.transition = '';
    noBtn.style.zIndex = '';
    noBtn.style.opacity = '';
    
    // Remove celebration image class
    celebrationImage.classList.remove('show');
    
    // Clear confetti container
    confettiContainer.innerHTML = '';
}

/**
 * Handle "Try Again" button click in success section
 */
tryAgainBtn.addEventListener('click', function() {
    resetPage();
});

/**
 * Create celebration effect with confetti and floating hearts
 */
function createCelebrationEffect() {
    const colors = ['#ff6b9d', '#ff9ec5', '#c4a3ff', '#a78bfa', '#ffb3d9'];
    const hearts = ['💖', '💕', '💗', '💓', '💝', '💞'];
    
    // Create confetti particles
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            createConfetti(colors[Math.floor(Math.random() * colors.length)]);
        }, i * 50);
    }
    
    // Create floating hearts
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            createHeart(hearts[Math.floor(Math.random() * hearts.length)]);
        }, i * 100);
    }
}

/**
 * Create a single confetti particle
 */
function createConfetti(color) {
    const confetti = document.createElement('div');
    confetti.className = 'confetti';
    confetti.style.left = Math.random() * 100 + '%';
    confetti.style.backgroundColor = color;
    confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
    confetti.style.animationDelay = Math.random() * 0.5 + 's';
    
    confettiContainer.appendChild(confetti);
    
    // Remove confetti after animation
    setTimeout(() => {
        confetti.remove();
    }, 5000);
}

/**
 * Create a floating heart emoji
 */
function createHeart(heartEmoji) {
    const heart = document.createElement('div');
    heart.className = 'confetti heart';
    heart.textContent = heartEmoji;
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDuration = (Math.random() * 4 + 3) + 's';
    heart.style.animationDelay = Math.random() * 0.5 + 's';
    heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
    
    confettiContainer.appendChild(heart);
    
    // Remove heart after animation
    setTimeout(() => {
        heart.remove();
    }, 7000);
}

// Add bounce animation dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes buttonBounce {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.1); }
    }
`;
document.head.appendChild(style);

