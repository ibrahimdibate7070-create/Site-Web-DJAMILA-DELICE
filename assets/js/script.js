/**
 * DJAMILA DÉLICE - Main JavaScript
 * Author: Expert Web Dev
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- GESTION DU MENU MOBILE ---
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            // Animation simple d'icône (optionnel)
            const icon = menuBtn.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        });
    }

    // --- FERMETURE DU MENU MOBILE LORS D'UN CLIC SUR UN LIEN ---
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            const icon = menuBtn.querySelector('i');
            icon.classList.add('fa-bars');
            icon.classList.remove('fa-times');
        });
    });

    // --- GESTION DU HERO SLIDER ---
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.getElementById('prev-slide');
    const nextBtn = document.getElementById('next-slide');
    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
        // Reset slides
        slides.forEach(slide => {
            slide.classList.add('opacity-0');
            slide.classList.remove('opacity-100');
            const content = slide.querySelector('.slide-content');
            content.classList.add('translate-y-10', 'opacity-0');
            content.classList.remove('translate-y-0', 'opacity-100');
        });
        
        // Reset dots
        dots.forEach(dot => {
            dot.classList.remove('active-dot', 'scale-125', 'bg-white');
            dot.classList.add('bg-white/50');
        });

        // Show target slide
        slides[index].classList.remove('opacity-0');
        slides[index].classList.add('opacity-100');
        
        // Animate content
        setTimeout(() => {
            const content = slides[index].querySelector('.slide-content');
            content.classList.remove('translate-y-10', 'opacity-0');
            content.classList.add('translate-y-0', 'opacity-100');
        }, 100);

        // Update dot
        dots[index].classList.add('active-dot', 'scale-125', 'bg-white');
        dots[index].classList.remove('bg-white/50');
        
        currentSlide = index;
    }

    function nextSlide() {
        let next = (currentSlide + 1) % slides.length;
        showSlide(next);
    }

    function prevSlide() {
        let prev = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(prev);
    }

    if (nextBtn && prevBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            resetInterval();
        });
        prevBtn.addEventListener('click', () => {
            prevSlide();
            resetInterval();
        });
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
            resetInterval();
        });
    });

    function startInterval() {
        slideInterval = setInterval(nextSlide, 5000); // Change toutes les 5 secondes
    }

    function resetInterval() {
        clearInterval(slideInterval);
        startInterval();
    }

    // Démarrer le slider
    startInterval();

    // --- EFFET DE SCROLL SUR LE HEADER ---
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('shadow-md', 'py-2');
            header.classList.remove('py-4');
        } else {
            header.classList.remove('shadow-md', 'py-2');
            header.classList.add('py-4');
        }
    });

    // --- VALIDATION SIMPLE DU FORMULAIRE DE CONTACT ---
    const contactForm = document.querySelector('form:not(#reservation-form)');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Merci pour votre message ! Djamila Délice vous recontactera bientôt.');
            contactForm.reset();
        });
    }

    // --- GESTION DU FORMULAIRE DE RÉSERVATION ---
    const reservationForm = document.getElementById('reservation-form');
    if (reservationForm) {
        reservationForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const date = reservationForm.querySelector('input[type="date"]').value;
            const time = reservationForm.querySelector('select').value;
            const people = reservationForm.querySelector('input[type="number"]').value;

            alert(`Réservation confirmée pour ${people} personne(s) le ${date} à ${time}. Nous avons hâte de vous recevoir !`);
            reservationForm.reset();
        });
    }

});
