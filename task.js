// 1) Variables & Output
let firstName = "Sama";
let lastName = "Nada";
console.log(firstName + " " + lastName);

// 2) Data Types
let str = "Hello";
let num = 25;
let bool = true;
let undef;
let nul = null;
let obj = { name: "Hana", age: 21 };

console.log(typeof str);
console.log(typeof num);
console.log(typeof bool);
console.log(typeof undef);
console.log(typeof nul);
console.log(typeof obj);

// 3) Operators
let a = 15;
let b = 4;

console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
console.log(a % b);
console.log(a > b);

// 4) Swap Two Variables
let x = 5;
let y = 9;

let temp = x;
x = y;
y = temp;

console.log("x = " + x);
console.log("y = " + y);

// 5) Even or Odd
let num2Check = 7;

if (num2Check % 2 === 0) {
  console.log("Even");
} else {
  console.log("Odd");
}

// 6) Largest Number
let n1 = 12;
let n2 = 45;
let n3 = 30;

console.log(Math.max(n1, n2, n3));

// 7) Number Sign
let value = -8;

if (value > 0) {
  console.log("Positive");
} else if (value < 0) {
  console.log("Negative");
} else {
  console.log("Zero");
}

// 8) Grade System
let score = 85;

if (score >= 90 && score <= 100) {
  console.log("A");
} else if (score >= 80 && score <= 89) {
  console.log("B");
} else if (score >= 70 && score <= 79) {
  console.log("C");
} else if (score >= 60 && score <= 69) {
  console.log("D");
} else if (score >= 0 && score <= 59) {
  console.log("F");
}

// 9) Simple Login
let username = "admin";

if (username === "admin") {
  console.log("Welcome Admin");
} else {
  console.log("User Not Found");
}

// 10) Calculator
let num1 = 10;
let numB = 2;
let op = "+";

if (op === "+") {
  console.log(num1 + numB);
} else if (op === "-") {
  console.log(num1 - numB);
} else if (op === "*") {
  console.log(num1 * numB);
} else if (op === "/") {
  console.log(num1 / numB);
}