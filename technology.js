const menuIcon = document.getElementById("menu-icon");
const navbar = document.getElementById("navbar");

let isOpen = false;
menuIcon.addEventListener("click", () => {
  isOpen = !isOpen;
  navbar.classList.toggle("active");
  menuIcon.src = isOpen
    ? "assets/shared/icon-close.svg"
    : "assets/shared/icon-hamburger.svg";
});

// Technology data
const technologies = [
  {
    name: "Launch vehicle",
    desc: `A launch vehicle or carrier rocket is a rocket-propelled vehicle used to carry a payload 
    from Earth’s surface to space, usually to Earth orbit or beyond. Our WEB-X carrier rocket 
    is the most powerful in operation. Standing 150 metres tall, it’s quite an awe-inspiring sight.`,
    imgLandscape: "assets/technology/image-launch-vehicle-landscape.jpg",
    imgPortrait: "assets/technology/image-launch-vehicle-portrait.jpg"
  },
  {
    name: "Spaceport",
    desc: `A spaceport or cosmodrome is a site for launching (or receiving) spacecraft, 
    by analogy to the seaport for ships or airport for aircraft. Based in the famous Cape Canaveral, 
    our spaceport is ideally situated to take advantage of the Earth’s rotation for launch.`,
    imgLandscape: "assets/technology/image-spaceport-landscape.jpg",
    imgPortrait: "assets/technology/image-spaceport-portrait.jpg"
  },
  {
    name: "Space capsule",
    desc: `A space capsule is an often-crewed spacecraft that uses a blunt-body reentry 
    capsule to reenter the Earth's atmosphere without wings. Our capsule is where you'll 
    spend your time during the flight. It includes a space gym, cinema, and plenty of 
    other activities to keep you entertained.`,
    imgLandscape: "assets/technology/image-space-capsule-landscape.jpg",
    imgPortrait: "assets/technology/image-space-capsule-portrait.jpg"
  }
];

// Elements
const buttons = document.querySelectorAll(".tech-btn");
const techName = document.getElementById("tech-name");
const techDesc = document.getElementById("tech-desc");
const techImg = document.getElementById("tech-img");

// Switch content
buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    // Remove active state
    buttons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const index = btn.dataset.tech;
    const tech = technologies[index];

    techName.textContent = tech.name;
    techDesc.textContent = tech.desc;

    // Switch image based on screen size
    if (window.innerWidth <= 600) {
      techImg.src = tech.imgPortrait;
    } else {
      techImg.src = tech.imgLandscape;
    }
  });
});

// Update image on resize
window.addEventListener("resize", () => {
  const activeBtn = document.querySelector(".tech-btn.active");
  if (activeBtn) {
    const tech = technologies[activeBtn.dataset.tech];
    techImg.src = window.innerWidth <= 600 ? tech.imgPortrait : tech.imgLandscape;
  }
});
