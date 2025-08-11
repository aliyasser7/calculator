let display = document.getElementById("display");
let currentInput = "";
let operator = "";
let previousInput = "";
let errorState = false; 

function appendNumber(number) {
    if (errorState) return; 
    currentInput += number;
    display.value = currentInput;
}

function appendOperator(op) {
    if (errorState) return;
    if (currentInput === "") return;
    if (previousInput !== "") {
        calculate();
    }
    operator = op;
    previousInput = currentInput;
    currentInput = "";
}

function calculate() {
    if (errorState) return;
    if (currentInput === "" || previousInput === "" || operator === "") return;
    let result;
    let prev = parseFloat(previousInput);
    let curr = parseFloat(currentInput);

    switch (operator) {
        case "+": result = prev + curr; break;
        case "-": result = prev - curr; break;
        case "*": result = prev * curr; break;
        case "/":
            if (curr === 0) {
                result = "Error";
                errorState = true;
            } else {
                result = prev / curr;
            }
            break;
        default: return;
    
    }

    display.value = result;
    currentInput = result.toString();
    operator = "";
    previousInput = "";
}

function clearDisplay() {
    currentInput = "";
    operator = "";
    previousInput = "";
    errorState = false;
    display.value = "";
}

function deleteLast() {
    if (errorState) return; 
    currentInput = currentInput.slice(0, -1);
    display.value = currentInput;
}

function toggleSign() {
    if (errorState) return;
    if (currentInput) {
        currentInput = (parseFloat(currentInput) * -1).toString();
        display.value = currentInput;
    }
}

function percentage() {
    if (errorState) return;
    if (currentInput) {
        currentInput = (parseFloat(currentInput) / 100).toString();
        display.value = currentInput;
    }
}
