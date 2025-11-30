// Create three variables, one for each part of the operation
let firstNumber = null; // empty string
let secondNumber = null; // empty string
let operator = null;  // empty string

// create functions for adding, subtracting, multiplying and dividing
const calculate = {
  add: function(number1, number2) {return number1 + number2}, // adds num1 and num2
  subtract: function(number1, number2) {return number1 - number2}, // subtracts num2 from num1
  multiply: function(number1, number2) {return number1 * number2}, // multiplies nnum1 and num2
  divide: function(number1, number2) {return number1 / number2} // divides num1 by num2
};

// Create a new function that takes an operator and two numbers and then calls one of the above functions on the numbers
function operate(number1, number2, op) {
  switch (op) { // if operator ...
    // is "+":
    case "+":
      return calculate.add(number1, number2); // number1 + number2
    
    // is "-"
    case "-":
      return calculate.subtract(number1, number2) // number1 - number2
    
    // is "*"
    case "*":
      return calculate.multiply(number1, number2); // number1 * number2

    // is "/"
    case "/":
      return calculate.divide(number1, number2); // number1 / number2
  }
};