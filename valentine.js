// script.js
document.addEventListener('DOMContentLoaded', () => {
    const bigHeart = document.getElementById('bigHeart');
    const heartText = document.getElementById('heartText');
    const yesBtn = document.getElementById('yesBtn');
    const noBtn = document.getElementById('noBtn');
    const meterBar = document.getElementById('meterBar');
    const loveLevel = document.getElementById('loveLevel');
    const constellationLine = document.querySelector('.constellation-line path');
    const constellationText = document.querySelector('.constellation-text');

    let loveScore = 0;
    let heartsCollected = 0;

    // Big Heart Click
    bigHeart.addEventListener('click', () => {
        bigHeart.classList.toggle('clicked');
        heartText.classList.toggle('show');
        if (bigHeart.classList.contains('clicked')) {
            heartText.textContent = 'You Light My Universe! 🌌💖';
            createHeartConfetti();
        } else {
            heartText.textContent = 'Click for Love 💖';
        }
    });

    // Mouse Trail Hearts
    document.addEventListener('mousemove', (e) => {
        if (Math.random() < 0.1) {  // 10% chance
            const heart = document.createElement('div');
            heart.innerHTML = '💖';
            heart.style.position = 'fixed';
            heart.style.left = e.clientX + 'px';
            heart.style.top = e.clientY + 'px';
            heart.style.pointerEvents = 'none';
            heart.style.fontSize = '20px';
            heart.style.zIndex = '1000';
            heart.style.animation = 'floatUp 3s ease-out forwards';
            document.body.appendChild(heart);
            heartsCollected++;
            updateLoveMeter();
            setTimeout(() => heart.remove(), 3000);
        }
    });

    // Yes/No Buttons
    yesBtn.addEventListener('click', () => {
        loveScore = Math.min(100, loveScore + 20);
        createHeartConfetti();
        updateLoveMeter();
        alert('Yay! Stars Align! 🌟💕');
    });

    noBtn.addEventListener('click', () => {
        noBtn.style.transform = 'translateX(100vw)';
        setTimeout(() => {
            noBtn.textContent = 'Try Again? 💔';
            noBtn.style.transform = '';
        }, 500);
    });

    // Scroll Animations
    window.addEventListener('scroll', () => {
        const scroll = window.scrollY / window.innerHeight;
        if (scroll > 0.5) {
            constellationLine.style.opacity = Math.min(1, scroll);
            constellationLine.style.strokeDashoffset = 200 - (scroll * 200);
            constellationText.style.opacity = Math.min(1, (scroll - 0.5) * 2);
            constellationText.style.transform = `translateY(${100 - scroll * 100}px)`;
        }
    });

    function updateLoveMeter() {
        loveScore = Math.min(100, heartsCollected);
        const percent = Math.min(100, loveScore);
        meterBar.style.width = percent + '%';
        loveLevel.textContent = percent + '%';
    }

    function createHeartConfetti() {
        const heartShape = confetti.shapeFromText({ text: '💖', width: 12, height: 12 });
        confetti({
            particleCount: 50,
            scalar: 1.2,
            shapes: [heartShape],
            origin: { x: 0.5, y: 0.5 },
            gravity: 0.3
        });
    }
});

// Add floatUp animation
const style = document.createElement('style');
style.textContent = `
    @keyframes floatUp {
        to {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);