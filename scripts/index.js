const display = document.querySelector(".display")
const numRows = document.querySelectorAll(".numBox .row")
const utRows = document.querySelectorAll(".utilityBtn")
const opRows = document.querySelectorAll(".operatorsBtn")

let state = {
    operand: null,
    operator: null,
    clearNext: false,
    lastOp: false,
    lastDecimal: false,
}




function resetState() {
    state = {
        operand: null,
        operator: null,
        clearNext: false,
        lastOp: false,
        lastDecimal: false,
    }
}

function displayClear() {
    display.textContent = ""
}
function displayDel() {
    const temp = (display.textContent).trim().split("")
    temp.pop()
    display.textContent = temp.join("")
}
function displayNumber(stringedNum) {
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
    return (num2 != 0) ? Number(num1) / Number(num2) : "ERROR"
}
function operate(num1, num2, operator) {
    switch (state.operator) {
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
function handleOperator(operator) {
    if (display.textContent === "ERROR") 
        return;
    const opMap = {
        "×": "*",
        "÷": "/",
        "+": "+",
        "-": "-"
    }
    const mathOp = opMap[operator]
    if (mathOp) {
        if (!state.lastOp) {
            if (state.lastDecimal) {
                let text = display.textContent
                display.textContent = text.slice(0, -1)
                state.lastDecimal = false
            }
            if (state.operand == null) {
                state.operand = Number(display.textContent)
                state.operator = mathOp
                state.clearNext = true
            } else {
                displayNumber(operate(state.operand, Number(display.textContent), state.operator))
                state.operand = Number(display.textContent)
                state.operator = mathOp
                state.clearNext = true
            }
        }
        else {
            state.operator = mathOp
        }

    }
    else if (operator == "="&& state.operator !== null) {
        display.textContent = operate(state.operand, Number(display.textContent), state.operator)
        state.operand = null
        state.operator = null
        state.clearNext = true
    }

    if (operator !== "=") {
        state.lastOp = true
    }
}


numRows.forEach(item => {
    item.addEventListener("click", (e) => {
        state.lastOp = false
        state.lastDecimal = false
        if (state.clearNext) {
            displayClear()
            display.textContent += e.target.textContent
            state.clearNext = false
        } else {
            display.textContent += e.target.textContent
        }
    })
})
utRows.forEach(item => {
    item.addEventListener("click", e => {
        switch (e.target.textContent) {
            case "AC":
                displayClear();
                resetState()
                break
            case "DEL":
                displayDel();
                break
        }
    })
})
opRows.forEach(item => {
    item.addEventListener("click", e => {

        const btnText = e.target.textContent;
        if (display.textContent === "ERROR") return;
        if (btnText === ".") {
            if (!display.textContent.includes(".") && !state.clearNext) {
                display.textContent += "."
                state.lastDecimal = true
                state.lastOp = false
            }
            return;
        }
        handleOperator(e.target.textContent)
    }
    )
})
