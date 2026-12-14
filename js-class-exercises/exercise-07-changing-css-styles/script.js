// Exercise 7: Changing CSS Styles
// element.style.property = "value"  (camelCase!)

let msg = document.getElementById("msg");
let btn = document.getElementById("btn");

btn.addEventListener("click", function() {
  msg.style.color = "red";
  msg.style.backgroundColor = "yellow";
  msg.style.fontSize = "28px";
  msg.style.border = "2px solid blue";
});
