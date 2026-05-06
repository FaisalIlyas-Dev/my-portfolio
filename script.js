// 1. "Hire Me" Button ka Message
function showMessage() {
  alert("Thanks For Visiting My Portfolio!");
}

// 2. Project Counter Logic (Jo hum ne pehle banaya tha)
let counter = document.getElementById("counter");
let count = 0;
let target = 5; // Aap ne 5 projects kahe thay
let speed = 50;

let updateCounter = () => {
  if (count < target) {
    count++;
    counter.innerText = count;
    setTimeout(updateCounter, speed);
  }
};

// 3. Scroll Reveal & Fly-In Animation (Naya Professional Code)
const observeElements = () => {
  const cards = document.querySelectorAll(".skill-card, .project-card");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Jab section screen par aaye toh 'show' class add ho jaye
          entry.target.classList.add("show");

          // Agar counter wala section nazar aaye toh counter start ho jaye
          if (entry.target.id === "counter-section") {
            updateCounter();
          }
        }
      });
    },
    { threshold: 0.2 },
  );

  cards.forEach((card) => observer.observe(card));
};

// Sab kuch tab start ho jab page load ho jaye
window.addEventListener("DOMContentLoaded", () => {
  observeElements();
});
