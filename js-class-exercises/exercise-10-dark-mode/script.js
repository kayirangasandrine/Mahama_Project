// Exercise 10: Dark Mode on Your Portfolio
// A CSS class + classList.toggle. Works on your own portfolio!

let themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {
  document.body.classList.toggle("dark");
});
