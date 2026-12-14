/* header */
const dropMenue = document.querySelector(".drop-down");
const clickElement = document.querySelector(".clickaple");
const nav = document.querySelector("header nav");
const burgerIcon = document.querySelector(".burger");

// Dropdown Menu Toggle
clickElement.onclick = function () {
  dropMenue.classList.toggle("show");
};

// Mobile Navigation Toggle
burgerIcon.onclick = function () {
  nav.classList.toggle("appear");
};
/* end header */

/* landing page */
const landingSection = document.querySelector(".landing");
const imgs = [
  "imgs/carousel-1.jpg",
  "imgs/carousel-2.jpg",
  "imgs/carousel-3.jpg",
];

setInterval((_) => {
  let img = Math.floor(Math.random() * imgs.length);
  landingSection.style.backgroundImage = `url(${imgs[img]})`;
}, 5000);
/* end landing page */

/* observers */
const sections = document.querySelectorAll(".obs-section");

const observers = new IntersectionObserver(
  (entires, obs) => {
    entires.forEach((el) => {
      if (!el.isIntersecting) return;
      el.target.classList.add("show");
      obs.unobserve(el.target);
    });
  },
  { threshold: 0.3 },
);

sections.forEach((sec) => observers.observe(sec));
/* end observers */
