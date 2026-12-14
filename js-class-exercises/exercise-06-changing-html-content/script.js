// Exercise 6: Changing HTML Content
// Find the element, then change it.

let title = document.getElementById("title");
let msg = document.getElementById("msg");
let btn = document.getElementById("btn");

btn.addEventListener("click", function() {
  title.textContent = "JS is awesome!";
  msg.innerHTML = "Now <strong>bold</strong>!";
});
