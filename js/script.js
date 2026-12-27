const navbarNav = document.querySelector(".navbar-nav");
document.querySelector("#dessert-menu").onclick = () => {
  navbarNav.classList.toggle("active");
};

const dessert = document.querySelector("#dessert-menu");

document.addEventListener("click", function (e) {
  if (!dessert.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove("active");
  }
});
