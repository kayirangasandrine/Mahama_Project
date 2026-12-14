// Exercise 8: Toggle a Class
// classList.toggle switches a CSS class on and off.

let msg = document.getElementById("msg");
let btn = document.getElementById("btn");

btn.addEventListener("click", function() {
  msg.classList.toggle("highlight");
});
