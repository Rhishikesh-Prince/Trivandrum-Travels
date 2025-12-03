
// 1. Mobile Menu Toggle Logic
document.getElementById('menuBtn').addEventListener('click', function() {
    document.getElementById('mobileMenu').classList.toggle('menu-open');
});


document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Scroll Reveal Animation ---
    const revealElements = document.querySelectorAll('.reveal');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1 
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add the active class when element enters viewport
                entry.target.classList.add('active');
                
                // If the revealed element is a stat-item, start the counter
                if (entry.target.classList.contains('stat-item')) {
                    startCounter(entry.target.querySelector('.stat-number'));
                }
                
                // Stop observing once revealed
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => {
        // Apply initial CSS delay for staggered stat reveals
        const delay = el.dataset.delay || 0;
        el.style.transitionDelay = `${delay}ms`;
        observer.observe(el);
    });

    // --- 2. Animated Counter Feature ---
    function startCounter(statElement) {
        const target = parseInt(statElement.dataset.target);
        const duration = 1500; // 1.5 seconds
        let start = 0;
        const startTimestamp = performance.now();
        const initialText = statElement.textContent; // Capture any existing text (like '0')

        const step = (timestamp) => {
            const progress = timestamp - startTimestamp;
            const percentage = Math.min(progress / duration, 1);
            let value = Math.floor(percentage * target);

            // Handle the '%' case for the satisfaction stat
            if (initialText.includes('%') || statElement.parentNode.querySelector('h3').textContent.includes('Satisfaction')) {
                 statElement.textContent = value; // The '%' is hardcoded in the HTML structure
            } else {
                statElement.textContent = value;
            }

            if (percentage < 1) {
                window.requestAnimationFrame(step);
            } else {
                // Ensure the final value is exactly the target
                if (initialText.includes('%')) {
                    statElement.textContent = target; 
                } else {
                    statElement.textContent = target + (statElement.textContent.includes('+') ? '+' : '');
                }
            }
        };

        window.requestAnimationFrame(step);
    }
    
    // --- 3. Unique Team Carousel ---
    const carousel = document.querySelector('.team-carousel');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const memberWidth = 380; // Approximate card width (350px) + gap (30px)
    let currentIndex = 0;

    function updateCarousel() {
        const offset = -currentIndex * memberWidth;
        carousel.style.transform = `translateX(${offset}px)`;

        // Logic to disable buttons when at start/end
        prevBtn.disabled = currentIndex === 0;
        
        // Calculate the maximum number of moves possible
        // (Total items - visible items). Assuming 3 visible items.
        const totalItems = carousel.children.length;
        const maxIndex = totalItems > 3 ? totalItems - 3 : 0; 
        
        nextBtn.disabled = currentIndex >= maxIndex;
    }

    nextBtn.addEventListener('click', () => {
        currentIndex++;
        updateCarousel();
    });

    prevBtn.addEventListener('click', () => {
        currentIndex--;
        updateCarousel();
    });

    // Initial check on load
    updateCarousel(); 
});