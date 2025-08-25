// Mobile menu toggle (same as home.js)
const menuIcon = document.getElementById("menu-icon");
const navbar = document.getElementById("navbar");

let isOpen = false;

menuIcon.addEventListener("click", () => {
  isOpen = !isOpen;
  navbar.classList.toggle("active");

  // Swap icons dynamically
  if (isOpen) {
    menuIcon.src = "assets/shared/icon-close.svg";
  } else {
    menuIcon.src = "assets/shared/icon-hamburger.svg";
  }
});


// Planet data
const planets = {
  moon: {
    img: "assets/destination/image-moon.png",
    name: "Moon",
    description:
      "See our planet as you’ve never seen it before. A perfect relaxing trip away to help regain perspective and come back refreshed. While you’re there, take in some history by visiting the Luna 2 and Apollo 11 landing sites.",
    distance: "384,400 km",
    travel: "3 days",
  },
  mars: {
    img: "assets/destination/image-mars.png",
    name: "Mars",
    description:
      "Don’t forget to pack your hiking boots. You’ll need them to tackle Olympus Mons, the tallest planetary mountain in our solar system. It’s two and a half times the size of Everest!",
    distance: "225 mil. km",
    travel: "9 months",
  },
  europa: {
    img: "assets/destination/image-europa.png",
    name: "Europa",
    description:
      "The smallest of the four Galilean moons orbiting Jupiter, Europa is a winter lover’s dream. With an icy surface, it’s perfect for a bit of ice skating, curling, hockey, or simple relaxation in your snug wintery cabin.",
    distance: "628 mil. km",
    travel: "3 years",
  },
  titan: {
    img: "assets/destination/image-titan.png",
    name: "Titan",
    description:
      "The only moon known to have a dense atmosphere other than Earth, Titan is a home away from home (just a few hundred degrees colder!). As a bonus, you get striking views of Saturn’s rings.",
    distance: "1.6 bil. km",
    travel: "7 years",
  },
};

// DOM elements
const planetImg = document.getElementById("planet-img");
const planetName = document.getElementById("planet-name");
const planetDescription = document.getElementById("planet-description");
const planetDistance = document.getElementById("planet-distance");
const planetTravel = document.getElementById("planet-travel");
const tabs = document.querySelectorAll(".tab");

// Tab switching
tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    // Remove active from all
    tabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");

    // Update planet
    const planet = planets[tab.dataset.planet];
    planetImg.src = planet.img;
    planetName.textContent = planet.name;
    planetDescription.textContent = planet.description;
    planetDistance.textContent = planet.distance;
    planetTravel.textContent = planet.travel;
  });
});
