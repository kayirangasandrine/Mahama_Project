// Exercise 12: Hamburger Menu
// Same toggle trick: show the menu when it has the open class.

let menuBtn = document.getElementById("menuBtn");
let menu = document.getElementById("menu");

menuBtn.addEventListener("click", function() {
  menu.classList.toggle("open");
});
