// Create three variables, one for each part of the operation
let firstNumber = null; // empty string
let secondNumber = null; // empty string
let operator = null;  // empty string

// create a variable that will hold a negative symbol for the firstNumber
let negativeSymbol = ""

// get the calculator result display
const displayEl = document.querySelector("div.result");
// get all the number buttons and the "." button
const numButtons = document.querySelectorAll("button.digit");
// get all the operator buttons
const operatorButtons = document.querySelectorAll("button.operator");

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
      // if second number is a zero
      if (number2 === 0) {
        return "can't divide by zero :p" // return a message
      }

      return calculate.divide(number1, number2); // number1 / number2
  }
};

// Create the function that populates the display when you click the digit buttons and '.' button
function results(input) {
  // if firstNumber already includes "." and the input is "." and the operator is empty change nothing
  if (firstNumber && `${firstNumber}`.includes(".") && input === "." && !operator) { return };

  // if secondNumber already includes "." and the input is "." and the operator is empty change nothing
  if (secondNumber && secondNumber.includes(".") && input === ".") { return };

  // if firstNumber is not a number, do nothing
  if(firstNumber === "can't divide by zero :p") {return};
  
  displayEl.append(input); // display the number that was clicked
  const inputAsString = `${input}`; // convert to a string

  // if operator is empty
  if (operator === null) { 
    // If operator is null, update firstNumber
    if (firstNumber === null) {
      firstNumber = inputAsString; // firstNumber will be the number that was clicked
    } else {
      firstNumber += inputAsString; // add the input to firstNumber
    }
    
  // else operator is not empty
  } else {
    // if secondNumber is empty
    if (secondNumber === null) {
      secondNumber = inputAsString; // secondNumber will be the input
    } else {
      secondNumber += inputAsString; // add the input to secondNumber
    }
  }
};

// call results() whenever a numButton is clicked 
numButtons.forEach(numBtn => {
  // when a number button is clicked, display the clicked number
  numBtn.addEventListener("click",() => results(numBtn.textContent));
});

// create a function that calculates the result
function calculateResult() {
  // if firstNumber or secondNumber is empty
  if (firstNumber === null || secondNumber === null) {
    return null;
  }

  firstNumber = negativeSymbol += firstNumber; // add negativeSymbol to firstNumber
  negativeSymbol = "" // reset negativeSymbol
  
  const num1 = Number(firstNumber); // convert firstNumber to a Number
  const num2 = Number(secondNumber); // convert secondNumber to a Number

  // if num1 or num2 is not a number
  if (isNaN(num1) || isNaN(num2)) {
    return null;
  }

  // else return operate(num1, num2, operator)
  return operate(num1, num2, operator);
}

// create a function that sets the value of operator
function setOperator(op) {

  // check if operator is "-" and both negativeSymbol and firstNumber is empty
  if (op === "-" && negativeSymbol === "" && firstNumber === null){
    displayEl.append(op); // show the display operator
    negativeSymbol = op; // update negativeSymbol to be "-"
  }

  // if firstNumber is not a number, do nothing
  if (isNaN(firstNumber)) { return };

  // if the firstNumber is NOT empty AND if operator IS empty
  if (firstNumber !== null && operator === null) {
    operator = op; // operator will be the clicked operator
    displayEl.append(op) // show the operator

  // if secondNumber is NOT empty AND operator is not empty
  } else if (secondNumber !== null && operator !== null) {

    const result = calculateResult(); // result will be the the calculated numbers

    // if result is not a number don't do anything
    if (result === "can't divide by zero :p") {
      displayEl.textContent = result; // show the result
      firstNumber = result; // set firstNumber to result
      return; // exit the function
    };
    
    // if result is not empty
    if (result !== null) {
      displayEl.innerHTML = result + op; // change the display to be result + the clicked operator
      firstNumber = result; // firstNumber is now the previous calculated result
      secondNumber = null; // make secondNumber empty
      operator = op; // set the operator to the clicked operator
    }
    
    // if firstNumber is NOT empty and there is already an operator
  } else if (firstNumber !== null && operator !== null && secondNumber === null) {
    operator = op; // change the operator to the clicked operator
    displayEl.textContent = firstNumber + op; // change the operator with the new one in the display
  }
}

// call setOperator() whenever an operator button is clicked
operatorButtons.forEach(opBtn => {
    opBtn.addEventListener("click", () => setOperator(`${opBtn.textContent}`));
})

// create a function that calculates the result and updates the display
function enterButton() {
  const result = calculateResult(); // calculate the result

  // if secondNumber is empty, do nothing
  if (secondNumber === null) return;

  // if result is not empty
  if (result !== null) {
    displayEl.innerHTML = result; // update the display to be the result
    firstNumber = `${result}`; // set firstNumber to the result and convert it to a string
  }

  // Reset secondNumber and operator
  secondNumber = null;
  operator = null;
}

// get the "=" button and make it call enterButton() when clicked
document.querySelector("button#equal").addEventListener("click", enterButton);

// create a function that clears the display and resets both of the numbers and operator
function clearResults() {
  displayEl.innerHTML = ""; // clear the display 
  // reset all numbers and the operator
  firstNumber = null;
  secondNumber = null;
  operator = null;
}

// get the "AC" button and call clearResults() when it is clicked
document.querySelector("button.clearBtn").addEventListener("click", () => clearResults());

// create a function that deletes the current character
function deleteChar() {
  displayEl.textContent = displayEl.textContent.slice(0, -1); // remove the last character

  // if negativeSymbol isn't empty and firstNumber, operator and secondNumber are empty
  if (negativeSymbol !== "" && !firstNumber && !operator && !secondNumber) {
    negativeSymbol = negativeSymbol.slice(0, -1); // remove the negativeSymbol
  }

  // if firstNumber isn't empty and both operator and secondNumber are empty
  if (firstNumber !== null && !operator && !secondNumber) {
    // if firstNumber is only one character long, set it to null. else just remove the last character
    if (firstNumber.slice(0, -1) === "") firstNumber = null;
    else firstNumber = firstNumber.slice(0, -1); // remove the last character in firstNumbe
  }

  // if firstNumber and operator isn't empty, and secondNumber is empty
  if (firstNumber !== null && operator !== null && !secondNumber) {
    operator = null; // set operator to null
  }

  // if firstNumber, operator and secondNumber are'nt empty
  if (firstNumber !== null & operator !== null && secondNumber !== null) {
    // if secondNumber is only one character long, set it to null. else just remove the last character
    if (secondNumber.slice(0, -1) === "") secondNumber = null;
    else secondNumber = secondNumber.slice(0, -1);
  }
}

// get the "DEL" button and make it call deleteChar() when clicked
document.querySelector("button.delete").addEventListener("click", deleteChar);