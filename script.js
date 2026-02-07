// ===== NAV MENU TOGGLE =====
const menuBtn = document.getElementById('menu-btn');
const closeBtn = document.getElementById('close-btn');
const navMenu = document.querySelector('.nav-link');

menuBtn.onclick = () => {
    navMenu.style.right = "0";
    menuBtn.style.display = "none";
    closeBtn.style.display = "block";
};

closeBtn.onclick = () => {
    navMenu.style.right = "-100%";
    closeBtn.style.display = "none";
    menuBtn.style.display = "block";
};

// ===== CLOSE MOBILE MENU WHEN CLICKING OUTSIDE =====
document.addEventListener('click', (e) => {
    const isClickInside = navMenu.contains(e.target) || menuBtn.contains(e.target);
    if (!isClickInside && window.getComputedStyle(navMenu).right === "0px") {
        navMenu.style.right = "-100%";
        closeBtn.style.display = "none";
        menuBtn.style.display = "block";
    }
});

// ===== ABOUT ME TABS =====
const links = document.querySelectorAll('.about-nav a');
const tabs = document.querySelectorAll('.tab');

links.forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();

        // Remove active from all tabs
        tabs.forEach(tab => tab.classList.remove('active'));

        // Show target tab
        const target = document.getElementById(link.dataset.target);
        target.classList.add('active');

        // Highlight active link
        links.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
    });
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
});

// ===== SCROLL ANIMATIONS =====
const services = document.querySelectorAll('.service');
const fills = document.querySelectorAll('.fill');

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            // Animate services (cards)
            if(entry.target.classList.contains('service')){
                entry.target.classList.add('show');
            }

            // Animate soft skill bars
            if(entry.target.classList.contains('fill')){
                const width = entry.target.getAttribute('data-width');
                entry.target.style.width = width;
            }
        }
    });
}, {threshold: 0.3});

// Observe services and fills
services.forEach(service => observer.observe(service));
fills.forEach(fill => observer.observe(fill));

// ===== INITIALIZE BARS VISIBLE ON PAGE LOAD =====
fills.forEach(fill => {
    const rect = fill.getBoundingClientRect();
    if(rect.top < window.innerHeight){
        fill.style.width = fill.getAttribute('data-width');
    }
});

// =========================
// PROJECT SLIDER SCRIPT (FIXED SPEED)
// =========================

const projects = document.querySelectorAll(".project");
const next = document.getElementById("next");
const prev = document.getElementById("prev");
const slider = document.querySelector(".project-card");

let start = 0;
let visible = window.innerWidth <= 768 ? 1 : 3;

// timers
let interval = null;
let timeout = null;

// control timing
let delay = 2000;   // pause (2s)
let speed = 4000;   // slide (4s)

// =========================
// SHOW PROJECTS
// =========================
function showProjects() {

    projects.forEach((card, index) => {

        if (index >= start && index < start + visible) {

            card.style.display = "flex";
            card.classList.add("show");
            card.classList.remove("hide");

        } else {

            card.classList.remove("show");
            card.classList.add("hide");

            setTimeout(() => {
                card.style.display = "none";
            }, 400);

        }

    });
}

// =========================
// NEXT / PREV
// =========================
function nextSlide() {

    if (start + visible < projects.length) {
        start++;
    } else {
        start = 0;
    }

    showProjects();
}

function prevSlide() {

    if (start > 0) {
        start--;
    } else {
        start = projects.length - visible;
    }

    showProjects();
}

// =========================
// AUTO SLIDE (SAFE VERSION)
// =========================
function startAuto() {

    // clear old timers
    clearInterval(interval);
    clearTimeout(timeout);

    // wait first
    timeout = setTimeout(() => {

        interval = setInterval(() => {
            nextSlide();
        }, speed);

    }, delay);
}

function resetAuto() {
    startAuto(); // already clears
}

// =========================
// EVENTS
// =========================
next.addEventListener("click", () => {
    nextSlide();
    resetAuto();
});

prev.addEventListener("click", () => {
    prevSlide();
    resetAuto();
});

// =========================
// RESPONSIVE
// =========================
window.addEventListener("resize", () => {

    visible = window.innerWidth <= 768 ? 1 : 3;
    start = 0;

    showProjects();
    resetAuto();

});

// =========================
// HOVER PAUSE
// =========================
projects.forEach(card => {

    card.addEventListener("mouseenter", () => {
        clearInterval(interval);
        clearTimeout(timeout);
    });

    card.addEventListener("mouseleave", () => {
        startAuto();
    });

});

// =========================
// MOBILE SWIPE
// =========================
let startX = 0;
let endX = 0;

if (slider) {

    slider.addEventListener("touchstart", e => {
        startX = e.touches[0].clientX;
    });

    slider.addEventListener("touchmove", e => {
        endX = e.touches[0].clientX;
    });

    slider.addEventListener("touchend", () => {

        if (startX - endX > 50) {

            nextSlide();
            resetAuto();

        } else if (endX - startX > 50) {

            prevSlide();
            resetAuto();

        }

    });

}

// =========================
// INIT
// =========================
showProjects();
startAuto();



// SELECT NAV
const navbar = document.querySelector('nav');

function handleNavScroll() {
    const width = window.innerWidth;

    if(width > 700){ // Desktop scroll effect
        if(window.scrollY > 50){
            navbar.style.padding = "10px 6%";
            navbar.style.backgroundColor = "#00B4AB";
            navbar.style.boxShadow = "0 4px 20px rgba(0,0,0,0.2)";
        } else {
            navbar.style.padding = "15px 6%";
            navbar.style.backgroundColor = "transparent";
            navbar.style.boxShadow = "none";
        }
    } else { // Mobile nav static style
        navbar.style.padding = "15px 6%";
        navbar.style.backgroundColor = "#00B4AB";
        navbar.style.boxShadow = "none";
    }
}

// Run on scroll
window.addEventListener('scroll', handleNavScroll);

// Run on resize (desktop ↔ mobile switch)
window.addEventListener('resize', handleNavScroll);

// Initial call
handleNavScroll();



// ===== AUTHENTICATE STATS ANIMATION =====
const stats = document.querySelectorAll('.stat');

const statsObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            const el = entry.target;

            // Show fade-in + slide
            el.classList.add('show');

            // Count up animation
            const counter = el.querySelector('h3');
            const target = +counter.getAttribute('data-target');
            let count = 0;
            const increment = Math.ceil(target / 100);

            const updateCount = () => {
                count += increment;
                if(count > target) count = target;
                counter.textContent = count;
                if(count < target){
                    requestAnimationFrame(updateCount);
                }
            };
            updateCount();

            statsObserver.unobserve(el); // animate once
        }
    });
}, { threshold: 0.3 });

stats.forEach(stat => statsObserver.observe(stat));



// Select elements
const loginLink = document.getElementById('admin-link'); // link ya footer
const loginModal = document.getElementById('admin-login');
const closeLogin = document.getElementById('close-login');

// Show login modal
loginLink.addEventListener('click', e => {
    e.preventDefault();
    loginModal.style.display = 'flex';
    document.body.style.overflow = 'hidden'; // prevent scrolling
});

// Close login modal
closeLogin.addEventListener('click', () => {
    loginModal.style.display = 'none';
    document.body.style.overflow = ''; // restore scroll
});

// Close modal if click outside container
loginModal.addEventListener('click', e => {
    if(e.target === loginModal){
        loginModal.style.display = 'none';
        document.body.style.overflow = '';
    }
});

loginLink.addEventListener('click', e => {
    e.preventDefault();
    loginModal.classList.add('show');
    document.body.style.overflow = 'hidden';
});

closeLogin.addEventListener('click', () => {
    loginModal.classList.remove('show');
    document.body.style.overflow = '';
});

loginModal.addEventListener('click', e => {
    if(e.target === loginModal){
        loginModal.classList.remove('show');
        document.body.style.overflow = '';
    }
});
