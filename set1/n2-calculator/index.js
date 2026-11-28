// Name: Mariel Viray
// Section: IV-BSIT B
// Activity: N2 - Modular Calculator
// Date: November 28, 2026

const operations = require("./operations");
const formatter = require("./formatter");
const os = require("os");

const operation = process.argv[2];
const num1 = Number(process.argv[3]);
const num2 = Number(process.argv[4]);

console.log("User:", os.userInfo().username);

let result;

switch (operation) {
  case "add":
    result = operations.add(num1, num2);
    console.log(formatter.formatResult(num1, "+", num2, result));
    break;
  case "subtract":
    result = operations.subtract(num1, num2);
    console.log(formatter.formatResult(num1, "-", num2, result));
    break;
  case "multiply":
    result = operations.multiply(num1, num2);
    console.log(formatter.formatResult(num1, "*", num2, result));
    break;
  case "divide":
    if (num2 === 0) {
      console.log("Error: cannot divide by zero.");
    } else {
      result = operations.divide(num1, num2);
      console.log(formatter.formatResult(num1, "/", num2, result));
    }
    break;
  case "average":
    result = operations.average(num1, num2);
    console.log("Average of " + num1 + " and " + num2 + " = " + result);
    break;
  default:
    console.log("Error: unknown operation '" + operation + "'.");
}