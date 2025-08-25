// ------- Mobile menu (slide-in drawer) -------
const menuIcon = document.getElementById('menu-icon');  // <img> inside .menu-toggle
const navbar = document.getElementById('navbar');

let menuOpen = false;

// Create (once) a dim overlay for outside-click-to-close
let overlay = document.querySelector('.overlay');
if (!overlay) {
  overlay = document.createElement('div');
  overlay.className = 'overlay';
  document.body.appendChild(overlay);
}

function openMenu() {
  navbar.classList.add('active');                 // slides drawer in
  overlay.classList.add('show');                  // show dim background
  menuIcon.src = 'assets/shared/icon-close.svg';  // show close icon
  menuIcon.setAttribute('aria-expanded', 'true');
  menuOpen = true;
}

function closeMenu() {
  navbar.classList.remove('active');              // slides drawer out
  overlay.classList.remove('show');
  menuIcon.src = 'assets/shared/icon-hamburger.svg';
  menuIcon.setAttribute('aria-expanded', 'false');
  menuOpen = false;
}

// Toggle on icon click
menuIcon.addEventListener('click', (e) => {
  e.stopPropagation(); // make sure the click doesn't bubble weirdly
  if (menuOpen) closeMenu();
  else openMenu();
});

// Close when clicking outside the drawer
overlay.addEventListener('click', closeMenu);

// Close on ESC key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menuOpen) closeMenu();
});

// Close when a nav link is clicked (good mobile UX)
document.querySelectorAll('#navbar a').forEach(a => {
  a.addEventListener('click', closeMenu);
});

// Guard: if user resizes to desktop while open, reset
window.addEventListener('resize', () => {
  if (window.innerWidth > 768 && menuOpen) {
    closeMenu();
  }
});

// ------- Crew slider (unchanged) -------
const crewData = [
  {
    role: "Commander",
    name: "Douglas Hurley",
    bio: "Douglas Gerald Hurley is an American engineer, former Marine Corps pilot and former NASA astronaut. He launched into space for the third time as commander of Crew Dragon Demo-2.",
    img: "assets/crew/image-douglas-hurley.png"
  },
  {
    role: "Mission Specialist",
    name: "Mark Shuttleworth",
    bio: "Mark Richard Shuttleworth is the founder and CEO of Canonical, the company behind the Linux-based Ubuntu operating system. Shuttleworth became the first South African to travel to space as a space tourist.",
    img: "assets/crew/image-mark-shuttleworth.png"
  },
  {
    role: "Pilot",
    name: "Victor Glover",
    bio: "Pilot on the first operational flight of the SpaceX Crew Dragon to the International Space Station. Glover is a commander in the U.S. Navy where he pilots an F/A-18. He was a crew member of Expedition 64, and served as a station systems flight engineer.",
    img: "assets/crew/image-victor-glover.png"
  },
  {
    role: "Flight Engineer",
    name: "Anousheh Ansari",
    bio: "Anousheh Ansari is the co-founder of Prodea Systems. Ansari was the fourth self-funded space tourist, the first self-funded woman to fly to the ISS, and the first Iranian in space.",
    img: "assets/crew/image-anousheh-ansari.png"
  }
];

const roleEl = document.getElementById("role");
const nameEl = document.getElementById("name");
const bioEl = document.getElementById("bio");
const imgEl = document.getElementById("crew-img");
const dots = document.querySelectorAll(".dot");

dots.forEach(dot => {
  dot.addEventListener("click", () => {
    const index = Number(dot.getAttribute("data-index"));
    const crew = crewData[index];

    roleEl.textContent = crew.role;
    nameEl.textContent = crew.name;
    bioEl.textContent = crew.bio;
    imgEl.src = crew.img;

    dots.forEach(d => d.classList.remove("active"));
    dot.classList.add("active");
  });
});
