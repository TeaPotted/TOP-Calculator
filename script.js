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