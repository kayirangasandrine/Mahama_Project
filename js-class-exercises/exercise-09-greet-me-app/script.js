// Exercise 9: Putting It Together: Greet Me App
// Read what the user typed with .value.

let msg = document.getElementById("msg");
let nameBox = document.getElementById("nameBox");
let greetBtn = document.getElementById("greetBtn");

greetBtn.addEventListener("click", function() {
  let name = nameBox.value;
  msg.textContent = "Hi, " + name + "!";
  msg.style.color = "green";
});
