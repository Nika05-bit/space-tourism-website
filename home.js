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
