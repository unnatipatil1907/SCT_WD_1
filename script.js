// Mobile menu toggle
const navToggle = document.getElementById('nav-toggle');
const nav = document.getElementById('nav');
if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    nav.classList.toggle('open');
    navToggle.classList.toggle('open');
  });
}

// Header scroll behavior
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) header.classList.add('scrolled');
  else header.classList.remove('scrolled');
});

// Active nav links
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if(window.scrollY >= sectionTop) current = section.getAttribute('id');
  });
  navLinks.forEach(link => { 
    link.classList.remove('active'); 
    if(link.getAttribute('href') === `#${current}`) link.classList.add('active'); 
  });
});

// Close nav on link click
navLinks.forEach(link => link.addEventListener('click', () => {
  if(nav.classList.contains('open')) { 
    nav.classList.remove('open'); 
    navToggle.classList.remove('open'); 
  }
}));

// Typing effect
const typingText = document.querySelector('.typing-text');
if (typingText) {
  const words = ["We create awesome web experiences.", "Digital solutions for your business.", "Branding, Design & Development."];
  let wordIndex = 0, letterIndex = 0, isDeleting = false;

  function type() {
    const currentWord = words[wordIndex];
    typingText.textContent = isDeleting ? currentWord.substring(0, letterIndex--) : currentWord.substring(0, letterIndex++);
    
    if(!isDeleting && letterIndex === currentWord.length) { 
      isDeleting = true; 
      setTimeout(type, 1500); 
    } else if(isDeleting && letterIndex === 0) { 
      isDeleting = false; 
      wordIndex = (wordIndex + 1) % words.length; 
      setTimeout(type, 500); 
    } else { 
      setTimeout(type, isDeleting ? 50 : 100); 
    }
  }
  type();
}

// Scroll-down arrow
const scrollDown = document.querySelector('.scroll-down');
scrollDown?.addEventListener('click', () => {
  const aboutSection = document.getElementById('about');
  if (aboutSection) {
    aboutSection.scrollIntoView({behavior:'smooth'});
  } else {
    window.location.href = 'about.html';
  }
});

// Scroll animations
const animatedElements = document.querySelectorAll('.animate, .service-card');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => { 
    if(entry.isIntersecting) { 
      entry.target.classList.add('visible'); 
      observer.unobserve(entry.target); 
    } 
  });
}, {threshold:0.2});
animatedElements.forEach(el => observer.observe(el));

// Testimonial slider
const testimonials = document.querySelectorAll('.testimonial');
const dots = document.querySelectorAll('.nav-dot');
let currentTestimonial = 0;

function showTestimonial(index) {
  if (testimonials.length > 0) {
    testimonials.forEach(testimonial => testimonial.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    testimonials[index].classList.add('active');
    dots[index].classList.add('active');
    currentTestimonial = index;
  }
}

if (dots.length > 0) {
  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => showTestimonial(index));
  });

  // Auto-rotate testimonials
  setInterval(() => {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(currentTestimonial);
  }, 5000);
}

// Portfolio filtering
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

if (filterButtons.length > 0) {
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Remove active class from all buttons
      filterButtons.forEach(btn => btn.classList.remove('active'));
      // Add active class to clicked button
      button.classList.add('active');
      
      const filterValue = button.getAttribute('data-filter');
      
      portfolioItems.forEach(item => {
        if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
}