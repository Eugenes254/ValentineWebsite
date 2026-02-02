// script.js - Interactive Valentine Features
document.addEventListener('DOMContentLoaded', () => {
    // Section 1: Love Slides
    const slides = document.querySelectorAll('.love-slide');
    const prevBtn = document.querySelector('.prev-slide');
    const nextBtn = document.querySelector('.next-slide');
    const indicator = document.querySelector('.slide-indicator');
    let currentSlide = 0;

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === index);
        });
        indicator.textContent = `${index + 1}/4`;
    }

    nextBtn.addEventListener('click', () => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    });

    prevBtn.addEventListener('click', () => {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
    });

    // Auto-slide every 5 seconds
    setInterval(() => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }, 5000);

    // Section 2: Contact Form
    const loveForm = document.getElementById('loveForm');
    const formResponse = document.getElementById('formResponse');

    loveForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(loveForm);
        const message = `
            💕 LOVE MESSAGE DELIVERED 💕
            From: ${formData.get('senderName')} 
            To: ${formData.get('recipientName')}
            
            "${formData.get('loveMessage')}"
            
            💖 Delivered across galaxies! 💖
        `;
        
        formResponse.innerHTML = message;
        formResponse.style.display = 'block';
        formResponse.style.background = 'linear-gradient(45deg, #ff9a9e, #fecfef)';
        formResponse.style.color = '#333';
        loveForm.reset();
        
        // Confetti celebration
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
        });
    });

    // Section 3: Moments Upload
    const uploadZone = document.getElementById('uploadZone');
    const fileInput = document.getElementById('momentUpload');
    const gallery = document.getElementById('momentsGallery');

    uploadZone.addEventListener('click', () => fileInput.click());
    uploadZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadZone.style.borderColor = '#e91e63';
    });
    uploadZone.addEventListener('dragleave', () => {
        uploadZone.style.borderColor = '#ff6b6b';
    });
    uploadZone.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadZone.style.borderColor = '#ff6b6b';
        const files = e.dataTransfer.files;
        handleFiles(files);
    });

    fileInput.addEventListener('change', (e) => handleFiles(e.target.files));

    function handleFiles(files) {
        Array.from(files).forEach(file => {
            if (file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = (e) => createMomentCard(file.name, e.target.result);
                reader.readAsDataURL(file);
            }
        });
    }

    function createMomentCard(filename, imageData) {
        const date = new Date().toLocaleDateString();
        const card = document.createElement('div');
        card.className = 'moment-card';
        card.innerHTML = `
            <img src="${imageData}" alt="Love Moment" class="moment-img">
            <div class="moment-info">
                <div class="moment-date">${date}</div>
                <h4>${filename.split('.')[0]}</h4>
                <p>💕 Shared with love 💕</p>
            </div>
        `;
        gallery.prepend(card);

        // Heart animation on new moment
        const heart = document.createElement('div');
        heart.innerHTML = '💖';
        heart.style.cssText = `
            position: fixed; left: 50%; top: 50%; 
            font-size: 3rem; pointer-events: none;
            animation: celebrateMoment 2s ease-out forwards;
            z-index: 10000;
        `;
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 2000);
    }

    // Floating hearts on scroll
    window.addEventListener('scroll', () => {
        if (Math.random() < 0.1) {
            createFloatingHeart();
        }
    });

    function createFloatingHeart() {
        const heart = document.createElement('div');
        heart.innerHTML = ['💖', '💕', '💗', '💝'][Math.floor(Math.random() * 4)];
        heart.style.cssText = `
            position: fixed; right: ${Math.random() * 20}%;
            top: 100vh; font-size: ${20 + Math.random() * 20}px;
            pointer-events: none; z-index: 999;
            animation: floatUp 6s linear forwards;
        `;
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 6000);
    }
});

// Add animations
const style = document.createElement('style');
style.textContent = `
    @keyframes celebrateMoment {
        0% { transform: scale(0) rotate(0deg); opacity: 1; }
        50% { transform: scale(1.3) rotate(180deg); opacity: 1; }
        100% { transform: scale(0) rotate(360deg); opacity: 0; }
    }
    @keyframes floatUp {
        to { transform: translateY(-100vh) rotate(360deg); opacity: 0; }
    }
`;
document.head.appendChild(style);