'use strict';

// ================= PRELOADER =================

const preloader = document.querySelector("[data-preloader]");

window.addEventListener("DOMContentLoaded", function () {
  setTimeout(() => {
    if (preloader) {
      preloader.classList.add("loaded");
    }
    document.body.classList.add("loaded");
  }, 1000); // 1 second delay
});

// ================= HELPER FUNCTION =================

// FIX: you named it addEventListener but used addEventOnElements later
const addEventOnElements = function (elements, eventType, callback) {
  for (let i = 0, len = elements.length; i < len; i++) {
    elements[i].addEventListener(eventType, callback);
  }
};

// ================= NAVBAR TOGGLE =================

const navbar = document.querySelector("[data-navbar]");
const navTogglers = document.querySelectorAll("[data-nav-toggler]");
const navLinks = document.querySelectorAll("[data-nav-link]");
const overlay = document.querySelector("[data-overlay]");

// open / close navbar (menu button + overlay)
addEventOnElements(navTogglers, "click", function () {
  navbar.classList.toggle("active");
  overlay.classList.toggle("active");
  document.body.classList.toggle("nav-active");
});

// close navbar when clicking any nav link
addEventOnElements(navLinks, "click", function () {
  navbar.classList.remove("active");
  overlay.classList.remove("active");
  document.body.classList.remove("nav-active");
});

// ================= HEADER SCROLL EFFECT =================

const header = document.querySelector("[data-header]");

window.addEventListener("scroll", function () {
  if (window.scrollY > 100) {
    header.classList.add("active");
  } else {
    header.classList.remove("active");
  }
});
// ================= TILT EFFECT =================

const tiltElements = document.querySelectorAll("[data-tilt]");

const initTilt = function (event) {
  const centerX = this.offsetWidth / 2;
  const centerY = this.offsetHeight / 2;

  const posX = event.offsetX - centerX;
  const posY = event.offsetY - centerY;

  const tiltPosX = (posY / centerY) * 10;
  const tiltPosY = (posX / centerX) * 10;

  // FIX: template string was broken before
  this.style.transform = `perspective(1000px) rotateX(${tiltPosX}deg) rotateY(${tiltPosY}deg)`;
};

addEventOnElements(tiltElements, "mousemove", initTilt);

addEventOnElements(tiltElements, "mouseout", function () {
  this.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
});

// ================= TABS (ABOUT SECTION) =================

const tabBtns = document.querySelectorAll("[data-tab-btn]");
const tabContents = document.querySelectorAll("[data-tab-content]");

let lastActiveTabBtn = tabBtns[0];
let lastActiveTabContent = tabContents[0];

const filterContent = function () {
  if (this !== lastActiveTabBtn) {
    // remove active from previous
    lastActiveTabBtn.classList.remove("active");
    lastActiveTabContent.classList.remove("active");

    // add active to current
    this.classList.add("active");
    lastActiveTabBtn = this;

    // FIX: broken selector string in your code
    const currentTabContent = document.querySelector(
      `[data-tab-content="${this.dataset.tabBtn}"]`
    );

    if (currentTabContent) {
      currentTabContent.classList.add("active");
      lastActiveTabContent = currentTabContent;
    }
  }
};

addEventOnElements(tabBtns, "click", filterContent);
// ================= CUSTOM CURSOR =================

const cursors = document.querySelectorAll("[data-cursor]");
const hoveredElements = [
  ...document.querySelectorAll("button"),
  ...document.querySelectorAll("a")
];

window.addEventListener("mousemove", function (event) {
  const posX = event.clientX;
  const posY = event.clientY;

  // small delay for smooth trailing effect
  setTimeout(function () {
    if (cursors[0]) {
      cursors[0].style.left = `${posX}px`;
      cursors[0].style.top = `${posY}px`;
    }
    if (cursors[1]) {
      cursors[1].style.left = `${posX}px`;
      cursors[1].style.top = `${posY}px`;
    }
  }, 80);
});

// hover effect on buttons & links
addEventOnElements(hoveredElements, "mouseover", function () {
  for (let i = 0, len = cursors.length; i < len; i++) {
    cursors[i].classList.add("hovered");
  }
});

addEventOnElements(hoveredElements, "mouseout", function () {
  for (let i = 0, len = cursors.length; i < len; i++) {
    cursors[i].classList.remove("hovered");
  }
});
