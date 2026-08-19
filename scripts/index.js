
function generateNumListener(item) {
    item.addEventListener("click", (e) => {
        lastOp = false
        const display = document.querySelector(".display")
        if (clearNext) {
            displayClear()
            display.textContent += e.target.textContent
            clearNext = false
        } else {
            display.textContent += e.target.textContent

        }
    })
}
function generateOperatorListener(item) {
    item.addEventListener("click", e => {
        const display = document.querySelector(".display")
        if (!lastOp) {
            switch (e.target.textContent) {

                case "×":
                    if (operand1 == "init") {
                        operand1 = Number(display.textContent)
                        operator = "*"
                        clearNext = true
                    } else {
                        displayNumber(operate(operand1, Number(display.textContent), operator))
                        operand1 = Number(display.textContent)
                        operator = "*"
                        clearNext = true
                    }
                    break
                case "÷":
                    if (operand1 == "init") {
                        operand1 = Number(display.textContent)
                        operator = "/"
                        displayClear()
                        clearNext = true
                    } else {
                        displayNumber(operate(operand1, Number(display.textContent), operator))
                        operand1 = Number(display.textContent)
                        operator = "/"
                        clearNext = true
                    }
                    break
                case "+":
                    if (operand1 == "init") {
                        operand1 = Number(display.textContent)
                        operator = "+"
                        displayClear()
                        clearNext = true
                    } else {
                        displayNumber(operate(operand1, Number(display.textContent), operator))
                        operand1 = Number(display.textContent)
                        operator = "+"
                        clearNext = true
                    }
                    break
                case "-":
                    if (operand1 == "init") {
                        operand1 = Number(display.textContent)
                        operator = "-"
                        displayClear()
                        clearNext = false
                    } else {
                        displayNumber(operate(operand1, Number(display.textContent), operator))
                        operand1 = Number(display.textContent)
                        operator = "-"
                        clearNext = true
                    }
                    break
                case ".":
                    if (!display.textContent.includes(".")) {
                        display.textContent += "."
                    }
                    break
                case "=":
                    display.textContent = operate(operand1, Number(display.textContent), operator)
                    clearNext = true
                    break
            }
        } else {
            switch (e.target.textContent) {
                case "×":
                    operator = "*"
                    break
                case "÷":
                    operator = "/"
                    break
                case "+":
                    operator = "+"
                    break
                case "-":
                    operator = "-"
                    break
            }
        }
        lastOp = true
    }
    )
}

function generateUtilityListener(item) {
    item.addEventListener("click", e => {
        switch (e.target.textContent) {
            case "AC":
                displayClear();
                operand1 = "init"
                result = "init"
                operator = "init"
                break
            case "DEL":
                displayDel();
                break
        }
    })
}
function displayClear() {
    const display = document.querySelector(".display")
    display.textContent = ""
}
function displayDel() {
    const display = document.querySelector(".display")
    const temp = (display.textContent).trim().split("")
    temp.pop()
    display.textContent = temp.join("")
}
function displayNumber(stringedNum) {
    const display = document.querySelector(".display")
    display.textContent = stringedNum
}
function add(num1, num2) {
    return Number(num1) + Number(num2)
}
function subtract(num1, num2) {
    return Number(num1) - Number(num2)
}
function multiply(num1, num2) {
    return Number(num1) * Number(num2)
}
function divide(num1, num2) {
    return Number(num1) / Number(num2)
}
function operate(num1, num2, operator) {
    const display = document.querySelector(".display")
    console.log(num1,num2,operator)
    switch (operator) {
        case "*":
            return multiply(num1, num2)
            break
        case "/":
            return divide(num1, num2)
            break
        case "+":
            return add(num1, num2)
            break
        case "-":
            return subtract(num1, num2)
            break

    }
}

let operand1 = "init"
let operator = "init"
let clearNext = false
let lastOp = false
/*generates listeners for numeric rows*/
const numRows = document.querySelectorAll(".numBox .row")
numRows.forEach(generateNumListener)
/*generates listeners for utlity buttons rows*/
const utRows = document.querySelectorAll(".utilityBtn")
utRows.forEach(generateUtilityListener)
/*generates listeners for operators rows*/
const opRows = document.querySelectorAll(".operatorsBtn")
opRows.forEach(generateOperatorListener)

