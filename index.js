document.addEventListener('DOMContentLoaded', () => {
    // 1. Kamehameha Attack Logic
    const attackBtn = document.getElementById('attackBtn');
    const kameSection = document.getElementById('attack');
    const chargeBall = document.getElementById('chargeBall');
    const kameBeam = document.getElementById('kameBeam');
    const flash = document.getElementById('flash');
    const gokuKame = document.getElementById('gokuKame');

    let isAttacking = false;

    attackBtn.addEventListener('click', () => {
        if (isAttacking) return;
        isAttacking = true;

        // Phase 1: Charge (1s)
        kameSection.classList.add('charging');
        attackBtn.style.opacity = '0.5';
        attackBtn.style.pointerEvents = 'none';

        setTimeout(() => {
            // Phase 2: Beam Release (0.8s)
            kameSection.classList.remove('charging');
            kameSection.classList.add('attacking');
            
            // Phase 3: Impact Flash
            setTimeout(() => {
                flash.style.opacity = '1';
                setTimeout(() => {
                    flash.style.opacity = '0';
                    // Reset
                    kameSection.classList.remove('attacking');
                    attackBtn.style.opacity = '1';
                    attackBtn.style.pointerEvents = 'all';
                    isAttacking = false;
                }, 500);
            }, 800);

        }, 1200); // Charging duration
    });

    // 2. 3D Tilt Effect for Hero Goku
    const hero = document.getElementById('hero');
    const gokuWrapper = document.querySelector('.goku-wrapper');
    
    hero.addEventListener('mousemove', (e) => {
        const { width, height } = hero.getBoundingClientRect();
        const centerX = width / 2;
        const centerY = height / 2;
        
        // Calculate tilt based on mouse position
        const mouseX = e.clientX - centerX;
        const mouseY = e.clientY - centerY;
        
        // Intensity of the tilt (adjust as needed)
        const rotateX = (mouseY / height) * -20; // Up/Down tilt
        const rotateY = (mouseX / width) * 20;  // Left/Right tilt
        
        gokuWrapper.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    hero.addEventListener('mouseleave', () => {
        // Reset tilt when mouse leaves
        gokuWrapper.style.transform = `rotateX(0deg) rotateY(0deg)`;
    });

    // 3. Scroll Animations (Intersection Observer)
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealOnScroll = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => revealOnScroll.observe(el));

    // 4. Dynamic Energy Particles in Hero
    const particlesContainer = document.getElementById('particles');
    const createParticle = () => {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const size = Math.random() * 4 + 1;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        
        const duration = Math.random() * 3 + 2;
        particle.style.animation = `floatParticle ${duration}s linear infinite`;
        
        particlesContainer.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, duration * 1000);
    };

    // Only create particles on hover (controlled via CSS mostly, but JS adds randomization)
    setInterval(() => {
        if (document.querySelector('.hero:hover')) {
            createParticle();
        }
    }, 200); // Optimized for video
});

// Particle CSS dynamically added or in index.css
const style = document.createElement('style');
style.textContent = `
    .particle {
        position: absolute;
        background: var(--saiyan-gold);
        border-radius: 50%;
        filter: blur(1px);
        pointer-events: none;
        z-index: 5;
    }
    @keyframes floatParticle {
        0% { transform: translateY(0) scale(1); opacity: 0; }
        50% { opacity: 0.8; }
        100% { transform: translateY(-100px) scale(0); opacity: 0; }
    }
`;
document.head.appendChild(style);
