
// 1. Mobile Menu Toggle Logic
document.getElementById('menuBtn').addEventListener('click', function() {
    document.getElementById('mobileMenu').classList.toggle('menu-open');
});

$(document).ready(function(){

    // 2. Car Carousel (your existing config)
    const owlCars = $('.car-carousel').owlCarousel({
        loop: true,
        margin: 30,
        nav: false, // We use custom arrows
        dots: true, // Use built-in dots
        responsive:{
            0:{ items:1 },
            600:{ items:2 },
            1000:{ items:4 }
        }
    });

    // Custom navigation for car carousel
    $('#owl-next').click(function() {
        owlCars.trigger('next.owl.carousel');
    });
    $('#owl-prev').click(function() {
        owlCars.trigger('prev.owl.carousel');
    });


    // 3. Testimonial Carousel (NEW - important)
    // We use center:true so one card is centered — that will be our green "active" card.
    const owlTest = $('.testimonial-carousel').owlCarousel({
        loop: false,           // set true if you want looping
        margin: 30,
        nav: false,
        dots: false,           // we use custom nav
        center: true,          // center the active card
        responsive:{
            0:{ items:1 },
            600:{ items:2 },
            1000:{ items:3 }
        }
    });

    // Hook prev/next buttons (they exist in your HTML: .prev and .next)
    $('.next').on('click', function(e){
        e.preventDefault();
        owlTest.trigger('next.owl.carousel');
    });
    $('.prev').on('click', function(e){
        e.preventDefault();
        owlTest.trigger('prev.owl.carousel');
    });

    // Function that finds the centered .owl-item and toggles .active on corresponding testimonial-card
    function setActiveTestimonial() {
        // remove old active
        $('.testimonial-card').removeClass('active');

        // find the owl-item that has the 'center' class (Owl adds this when center:true)
        const $centerOwlItem = $('.testimonial-carousel .owl-item.center');

        // inside that .owl-item is the original testimonial-card element
        const $centerCard = $centerOwlItem.find('.testimonial-card');

        if ($centerCard.length) {
            $centerCard.addClass('active');
        } else {
            // fallback: if no center (e.g., very small slides) pick first visible
            const $firstVisible = $('.testimonial-carousel .owl-item.active').first().find('.testimonial-card');
            if ($firstVisible.length) $firstVisible.addClass('active');
        }
    }

    // Bind to owl events so the active class updates on init and on change
    owlTest.on('initialized.owl.carousel refreshed.owl.carousel changed.owl.carousel', function(event) {
        // small timeout to allow DOM classes to settle in some browsers
        setTimeout(setActiveTestimonial, 20);
    });

    // Safety: run once now
    setTimeout(setActiveTestimonial, 50);

}); // end document ready


// 4. Arching Carousel Logic (forth-sec) — keep as-is
const carouselTrack = document.getElementById('carousel-track');
const dotContainer = document.getElementById('dot-container');

let currentSlideIndex = 0;
let slideInterval;
const intervalTime = 3000;

const slides = [
    { name: "Dubai", image: "images/places-1.png" },
    { name: "Miami", image: "images/places-2.png" },
    { name: "Paris", image: "images/places-3.png" },
    { name: "Tokyo", image: "images/places-4.png" },
    { name: "London", image: "images/places-5.png" },
    { name: "Sydney", image: "images/places-1.png" },
    { name: "Rome", image: "images/places-4.png" },
    { name: "Cairo", image: "images/places-2.png" }
];

function initializeSlides() {
    if (!carouselTrack || !dotContainer) return;
    slides.forEach((slide, index) => {
        const slideItem = document.createElement('div');
        slideItem.classList.add('slide-item');
        slideItem.setAttribute('data-index', index);

        const imageTag = document.createElement('img');
        imageTag.src = slide.image; 
        imageTag.alt = `Image of ${slide.name}`;

        const nameTag = document.createElement('div');
        nameTag.classList.add('destination-name');
        nameTag.textContent = slide.name;

        slideItem.appendChild(imageTag);
        slideItem.appendChild(nameTag);
        carouselTrack.appendChild(slideItem);

        const dot = document.createElement('div');
        dot.classList.add('dot', 'mx-1');
        dot.setAttribute('data-index', index);
        dot.addEventListener('click', () => {
            clearInterval(slideInterval);
            currentSlideIndex = index;
            updateCarousel();
            startAutoSlide();
        });
        dotContainer.appendChild(dot);
    });

    updateCarousel();
    startAutoSlide();
}

function updateCarousel() {
    const slideItems = document.querySelectorAll('#carousel-track .slide-item');
    const dots = document.querySelectorAll('#dot-container .dot');
    const N = slides.length;

    slideItems.forEach(item => {
        item.className = 'slide-item';
        item.style.pointerEvents = 'none';
    });

    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlideIndex);
    });

    slideItems.forEach((item, index) => {
        const diff = (index - currentSlideIndex + N) % N;
        let positionClass = 'hidden';

        if (diff === 0) {
            positionClass = 'is-active';
            item.style.pointerEvents = 'auto';
        } else if (diff === 1) {
            positionClass = 'next1';
        } else if (diff === 2) {
            positionClass = 'next2';
        } else if (diff === N - 1) {
            positionClass = 'prev1';
        } else if (diff === N - 2) {
            positionClass = 'prev2';
        }

        item.classList.add(positionClass);
    });
}

function nextSlide() {
    currentSlideIndex = (currentSlideIndex + 1) % slides.length;
    updateCarousel();
}

function startAutoSlide() {
    if (slideInterval) clearInterval(slideInterval);
    slideInterval = setInterval(nextSlide, intervalTime);
}

document.addEventListener('DOMContentLoaded', initializeSlides);

if (carouselTrack) {
    carouselTrack.addEventListener('mouseenter', () => clearInterval(slideInterval));
    carouselTrack.addEventListener('mouseleave', startAutoSlide);
}
