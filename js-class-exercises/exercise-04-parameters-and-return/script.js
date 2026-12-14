// Exercise 4: Parameters & Return Values
// Inputs go in (parameters), answers come out (return).

function greet(name) {
  console.log("Hello, " + name + "!");
}
greet("Amina");

function add(num1, num2) {
  return num1 + num2;
}
console.log(add(5, 3));

function isAdult(age) {
  return age >= 18;
}
console.log(isAdult(12));
console.log(isAdult(20));
