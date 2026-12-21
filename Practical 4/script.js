function calculate(operator) {

    let a = parseFloat(document.getElementById("num1").value);
    let b = parseFloat(document.getElementById("num2").value);

    let result;

    if (isNaN(a) || isNaN(b)) {
        result = "Please enter both numbers";
    }
    else if (operator == '+') {
        result = a + b;
    }
    else if (operator == '-') {
        result = a - b;
    }
    else if (operator == '*') {
        result = a * b;
    }
    else if (operator == '/') {
        if (b == 0) {
            result = "Cannot divide by zero";
        }
        else {
            result = a / b;
        }
    }

    document.getElementById("result").innerHTML =
        "Result: " + result;
}