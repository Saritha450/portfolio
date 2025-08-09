// Typing Animation for the Home Section
const typingElement = document.getElementById("typing");
const textArray = ["Saritha S", "Web Developer", "UI/UX Designer", "Creative Coder"];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
  const currentText = textArray[textIndex];
  const displayedText = currentText.substring(0, charIndex);
  typingElement.textContent = displayedText;

  if (!isDeleting && charIndex < currentText.length) {
    charIndex++;
    setTimeout(type, 120);
  } else if (isDeleting && charIndex > 0) {
    charIndex--;
    setTimeout(type, 60);
  } else {
    isDeleting = !isDeleting;
    if (!isDeleting) {
      textIndex = (textIndex + 1) % textArray.length;
    }
    setTimeout(type, 1000);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  type();
});

// Scroll Animation: Adds fade/slide effect when sections enter view
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  {
    threshold: 0.1,
  }
);

sections.forEach(section => {
  section.classList.add("invisible");
  observer.observe(section);
});

// Contact Form Submission Handling
const contactForm = document.getElementById("contact-form");
const contactStatus = document.getElementById("contact-status");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
      alert("Please fill out all fields.");
      contactStatus.textContent = "Please fill out all fields.";
      contactStatus.style.color = "#e63946";
      return;
    }

    // Simulate sending form
    contactStatus.textContent = "Sending...";
    contactStatus.style.color = "#333";

    setTimeout(() => {
      contactStatus.textContent = "Thank you for reaching out! I'll get back to you soon.";
      contactStatus.style.color = "green";
      alert("Message sent successfully!");
      contactForm.reset();
    }, 1500);
  });
}
