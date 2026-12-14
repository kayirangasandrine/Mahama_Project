// Exercise 5: Events (Clicks and More)
// When the click happens, run the function.

function sayHello() {
  alert("Hello!");
}

let btn = document.getElementById("btn");
btn.addEventListener("click", function() {
  alert("Muraho!");
});
