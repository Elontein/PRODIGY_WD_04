// Navbar scroll effect
window.addEventListener("scroll", () => {
  const header = document.querySelector(".header");
  header.classList.toggle("scrolled", window.scrollY > 50);
});

// Typing animation
const typingElement = document.querySelector(".typing");
const words = ["Frontend Developer", "Web Designer", "Problem Solver"];
let wordIndex = 0;
let charIndex = 0;
let currentWord = "";
let isDeleting = false;

function typeEffect() {
  currentWord = words[wordIndex];
  typingElement.textContent = isDeleting
    ? currentWord.substring(0, charIndex--)
    : currentWord.substring(0, charIndex++);

  if (!isDeleting && charIndex === currentWord.length) {
    isDeleting = true;
    setTimeout(typeEffect, 1200);
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    setTimeout(typeEffect, 300);
  } else {
    setTimeout(typeEffect, isDeleting ? 50 : 100);
  }
}

typeEffect();


// Animate circular progress on scroll
const circles = document.querySelectorAll(".circle");

function animateCircles() {
  circles.forEach(circle => {
    const percent = circle.getAttribute("data-percent");
    const angle = (percent / 100) * 360;
    circle.style.background = `conic-gradient(#ff4757 ${angle}deg, #444 ${angle}deg)`;
  });
}

window.addEventListener("scroll", () => {
  const skillsSection = document.querySelector(".skills");
  const sectionTop = skillsSection.offsetTop - 200;
  if (window.scrollY >= sectionTop) {
    animateCircles();
  }
});


// Initialize EmailJS
(function(){
  emailjs.init("YOUR_PUBLIC_KEY"); // Replace with your EmailJS public key
})();

// Handle form submit
document.getElementById("contact-form").addEventListener("submit", function(e){
  e.preventDefault();

  emailjs.sendForm("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", this)
    .then(() => {
      alert("Message sent successfully ✅");
      this.reset();
    }, (error) => {
      alert("Failed to send message ❌: " + JSON.stringify(error));
    });
});

