
// Initialize Lucide Icons
lucide.createIcons();

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');

if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');

    // Simple toggle style for now - you might want to add CSS for .active
    if (navLinks.classList.contains('active')) {
      navLinks.style.display = 'flex';
      navLinks.style.flexDirection = 'column';
      navLinks.style.position = 'absolute';
      navLinks.style.top = '70px';
      navLinks.style.right = '0';
      navLinks.style.background = '#0a0a0a';
      navLinks.style.width = '200px';
      navLinks.style.padding = '20px';
      navLinks.style.border = '1px solid #333';
    } else {
      navLinks.style.display = '';
    }
  });
}

// Typewriter Effect
const texts = ["Penetration Tester", "Cyber Security Officer", "Video Editor", "Developer"];
let count = 0;
let index = 0;
let currentText = "";
let letter = "";
let isDeleting = false;

(function type() {
  if (count === texts.length) {
    count = 0;
  }
  currentText = texts[count];

  if (isDeleting) {
    letter = currentText.slice(0, --index);
  } else {
    letter = currentText.slice(0, ++index);
  }

  const typewriterElement = document.getElementById('typewriter');
  if (typewriterElement) {
    typewriterElement.textContent = letter;
  }

  let typeSpeed = 100;

  if (isDeleting) {
    typeSpeed /= 2;
  }

  if (!isDeleting && letter.length === currentText.length) {
    typeSpeed = 2000; // Pause at end
    isDeleting = true;
  } else if (isDeleting && letter.length === 0) {
    isDeleting = false;
    count++;
    typeSpeed = 500; // Pause before new word
  }

  setTimeout(type, typeSpeed);
})();

// Glitch effect randomization (Optional enhancement)
const glitchText = document.querySelector('.glitch');
if (glitchText) {
  setInterval(() => {
    glitchText.classList.toggle('active');
    setTimeout(() => {
      glitchText.classList.remove('active');
    }, 200);
  }, 3000);
}

// Contact Form Handler
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('button');
    const originalText = btn.textContent;

    // Simulate sending
    btn.textContent = 'Sending...';
    btn.style.opacity = '0.7';

    setTimeout(() => {
      btn.textContent = 'Message Sent!';
      btn.style.backgroundColor = 'var(--accent-color)';
      btn.style.color = '#000';
      btn.style.opacity = '1';
      contactForm.reset();

      setTimeout(() => {
        btn.textContent = originalText;
        btn.style.backgroundColor = '';
        btn.style.color = '';
      }, 3000);
    }, 1500);
  });
}
