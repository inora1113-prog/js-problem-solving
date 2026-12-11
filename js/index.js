//Q1/**************************************************************/
/*var name = window.prompt("enter your name")
var age = +window.prompt("enter your age")
var birthYear = 2026 - age
console.log("Hello" + name + "!you are" + age + "old and you were born around" + birthYear)*/

//Q2/************************************************************************************* */
/*var EGP = +window.prompt("enter the number")
var EUR = 47.22 * EGP
var GBP = 54.35 * EGP
var USD = 61.95 * EGP
console.log(EGP + " EGP = $" + USD + " USD, €" + EUR + " EUR, £" + GBP + " GBP");*/

//Q3/******************************************************************************** */
/*var number = +window.prompt("Enter the number");

if (number % 2 === 0) {
    console.log(number + " is an even number");
} else {
    console.log(number + " is an odd number");
}*/


//Q4/******************************************************************************************** */
/*var hour = +window.prompt("Enter the hour");

if (hour >= 0 && hour <= 11) {
    console.log("Good morning!");
} else if (hour >= 12 && hour <= 17) {
    console.log("Good afternoon!");
} else if (hour >= 18 && hour <= 23) {
    console.log("Good evening!");
} else {
    console.log("Invalid");
}*/


//Q5/*************************************************************************************** */
/*var subjectOne = +window.prompt("Enter Score of Subject one");
var subjectTwo = +window.prompt("Enter Score of Subject two");
var subjectThree = +window.prompt("Enter Score of Subject three");

var average = (subjectOne + subjectTwo + subjectThree) / 3;
console.log("Average: " + average);

if (average >= 50) {
    console.log("Status: Pass");
} else {
    console.log("Status: Fail");
}*/


//Q6/********************************************************************************************** */
/*var numberOne = +window.prompt("Enter number one");
var numberTwo = +window.prompt("Enter number two");
var operator = window.prompt("Enter operator (+, -, *, /)");

var add = numberOne + numberTwo;
var sub = numberOne - numberTwo;
var mul = numberOne * numberTwo;
var divi = numberOne / numberTwo;

switch (operator) {
    case "+":
        console.log(numberOne + " + " + numberTwo + " = " + add);
        break;
    case "-":
        console.log(numberOne + " - " + numberTwo + " = " + sub);
        break;
    case "*":
        console.log(numberOne + " * " + numberTwo + " = " + mul);
        break;
    case "/":
        console.log(numberOne + " / " + numberTwo + " = " + divi);
        break;
    default:
        console.log("Invalid operator");
}*/


//Q7/******************************************************************************************************** */
/*var number = +window.prompt("Enter Number");

for (var i = 1; i <= 10; i++) {
  console.log(number + " x " + i + " = " + number * i);
}*/

//Q8/************************************************************************************************************ */
/*var evenNumbers = "";

for (var i = 2; i <= 10; i++) {
  if (i % 2 === 0) {
    evenNumbers = evenNumbers + i;
  }
}

console.log(evenNumbers);*/

//Q9/*********************************************************************************************************************** */
/*var factorial = 1;

for (var i = 1; i <= 5; i++) {
  factorial = factorial * i;
}

console.log(factorial);*/


//Q10 /******************************************************************************************************************* */
/*var n = 1;

while (n * n <= 50) {
  n++;
}

console.log(n);*/

//Q11 /**********************************************************************************************************************/
/*var num1 = +window.prompt("Enter first number");
var num2 = +window.prompt("Enter second number");

num1 = num1 + num2;
num2 = num1 - num2;
num1 = num1 - num2;

console.log("After Swapping: num1=" + num1 + ", num2=" + num2);*/

//Q12 /**********************************************************************************************************************/
/*var age = +window.prompt("Enter your age");
var hasTicket = window.prompt("Do you have a ticket? (yes/no)");

var accessGranted = age >= 18 || hasTicket === "yes";

console.log("Access granted: " + accessGranted);*/

//Q13 /**********************************************************************************************************************/
/*var a = +window.prompt("Enter first number");
var b = +window.prompt("Enter second number");
var c = +window.prompt("Enter third number");

var largest;

if (a >= b) {
  if (a >= c) {
    largest = a;
  } else {
    largest = c;
  }
} else {
  if (b >= c) {
    largest = b;
  } else {
    largest = c;
  }
}

console.log("Largest number is: " + largest);*/

//Q14 /*********************************************************************************************************************/
/*var hours = +window.prompt("Enter hours worked");
var rate = +window.prompt("Enter hourly rate");

var regular = 0;
var overtime = 0;

if (hours > 40) {
  regular = 40 * rate;
  overtime = (hours - 40) * rate * 1.5;
} else {
  regular = hours * rate;
  overtime = 0;
}

var total = regular + overtime;

console.log("Regular: $" + regular + ", Overtime: $" + overtime + ", Total: $" + total);*/

//Q15 /******************************************************************************************************************/
/*var weight = +window.prompt("Enter weight in kg");
var height = +window.prompt("Enter height in m");

var bmi = weight / (height * height);
var bmiRounded = Math.round(bmi * 100) / 100;
var category = "";

if (bmi < 18.5) {
  category = "Underweight";
} else if (bmi < 25) {
  category = "Normal weight";
} else if (bmi < 30) {
  category = "Overweight";
} else {
  category = "Obese";
}

console.log("BMI: " + bmiRounded + " - " + category);*/

//Q16 /***************************************************************************************************************/
/*var amount = +window.prompt("Enter purchase amount");

var tax = amount * 0.1;
var discount = 0;

if (amount > 100) {
  discount = amount * 0.05;
}

var finalPrice = amount + tax - discount;

console.log("Subtotal: $" + amount + ", Tax: $" + tax + ", Discount: $" + discount + ", Final: $" + finalPrice);*/

//Q17 /*****************************************************************************************************************/
/*var operation = window.prompt("Enter operation (1: Balance, 2: Withdraw, 3: Deposit)");
var currentBalance = +window.prompt("Enter current balance");
var amount = 0;

if (operation === "2" || operation === "3") {
  amount = +window.prompt("Enter amount");
}

switch (operation) {
  case "1":
    console.log("Your balance is: $" + currentBalance);
    break;
  case "2":
    currentBalance = currentBalance - amount;
    console.log("Withdrew $" + amount + ". New balance: $" + currentBalance);
    break;
  case "3":
    currentBalance = currentBalance + amount;
    console.log("Deposited $" + amount + ". New balance: $" + currentBalance);
    break;
  default:
    console.log("Invalid operation");
}*/

//Q18 /************************************************************************************************************************/
/*for (var i = 1; i <= 100; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}*/

//Q19 /************************************************************************************************************************/
/*var rows = +window.prompt("Enter number of rows");

for (var i = 1; i <= rows; i++) {
  var line = "";
  for (var j = 1; j <= i; j++) {
    line = line + "*";
  }
  console.log(line);
}*/


//Q20 /**********************************************************************************************************************/
/*var num = window.prompt("Enter a number");
var sum = 0;

for (var i = 0; i < num.length; i++) {
  sum = sum + +num[i];
}

console.log("Sum of digits: " + sum);*/