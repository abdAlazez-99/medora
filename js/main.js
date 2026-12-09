// DOM Elements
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
// end header

