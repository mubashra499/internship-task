// GSAP Timeline Animation
let tl = gsap.timeline();

tl.from("h1", {
    opacity: 0,
    y: 50,
    stagger: 0.3,
    color: "#a78bfa",
    duration: 1.5,
    ease: "power2.out"
});

// Button Animation and Alert
let btn = document.getElementById("myBtn");

gsap.from("#myBtn", {
    opacity: 0,
    scale: 0.8,
    delay: 0.8,
    duration: 0.6,
    ease: "back.out(1.2)"
});

btn.addEventListener("click", function() {
    alert("Welcome to NexAgent Team! 🚀 Let's innovate together.");
});

// Counter Function with Intersection Observer
const counters = document.querySelectorAll(".count");

const startCounters = () => {
    counters.forEach(counter => {
        const updateCounter = () => {
            const target = +counter.getAttribute("data-target");
            const current = +counter.innerText;
            const increment = target / 100;

            if (current < target) {
                counter.innerText = Math.ceil(current + increment);
                setTimeout(updateCounter, 30);
            } else {
                counter.innerText = target;
            }
        };
        updateCounter();
    });
};

// Intersection Observer for Counter
const counterSection = document.querySelector(".counter");
let counted = false;

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !counted) {
            startCounters();
            counted = true;
            observer.unobserve(counterSection);
        }
    });
}, { threshold: 0.4 });

if (counterSection) {
    observer.observe(counterSection);
}

// Newsletter Subscription
const newsBtn = document.getElementById("newsbtn");
if (newsBtn) {
    newsBtn.addEventListener("click", function() {
        const emailInput = document.getElementById("newsEmail");
        if (emailInput && emailInput.value.includes("@") && emailInput.value.includes(".")) {
            alert("Thanks for subscribing! You'll receive insights from NexAgent.");
            emailInput.value = "";
        } else if (emailInput) {
            alert("Please enter a valid email address.");
        }
    });
}

// Smooth Scroll for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();
        const targetId = this.getAttribute("href");
        if (targetId === "#") return;
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({ 
                behavior: "smooth", 
                block: "start" 
            });
        }
    });
});

// Service Cards Hover Animation (optional)
const serviceCards = document.querySelectorAll(".service-card");
serviceCards.forEach(card => {
    card.addEventListener("mouseenter", () => {
        gsap.to(card, {
            scale: 1.02,
            duration: 0.3,
            ease: "power2.out"
        });
    });
    card.addEventListener("mouseleave", () => {
        gsap.to(card, {
            scale: 1,
            duration: 0.3,
            ease: "power2.out"
        });
    });
});

// Testimonial Cards Animation on Scroll
const testimonialCards = document.querySelectorAll(".testimonial-card");
const testimonialObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            gsap.from(entry.target, {
                opacity: 0,
                y: 30,
                duration: 0.8,
                ease: "power2.out"
            });
            testimonialObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

testimonialCards.forEach(card => {
    testimonialObserver.observe(card);
});

// Service Cards Animation on Scroll
const serviceCardsObserve = document.querySelectorAll(".service-card");
const serviceObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            gsap.from(entry.target, {
                opacity: 0,
                y: 40,
                duration: 0.6,
                stagger: 0.2,
                ease: "back.out(0.8)"
            });
            serviceObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

serviceCardsObserve.forEach(card => {
    serviceObserver.observe(card);
});

console.log("NexAgent Website Loaded Successfully! 🎉");