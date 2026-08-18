
function generateNumListener(item) {
    item.addEventListener("click", (e) => {
        const display = document.querySelector(".display")
        if (result == 0) {
            display.textContent += e.target.textContent
        } else {
            displayClear();
            display.textContent += e.target.textContent
            
        }
    })
}
function generateOperatorListener(item) {
    item.addEventListener("click", e => {
        const display = document.querySelector(".display")


        switch (e.target.textContent) {
            case "×":

                if (operand1 == 0 && operand2 == 0) {
                    operand1 = parseInt(display.textContent)
                    displayClear()
                }
                else if (operand1 != 0 && operand2 == 0) {
                    operand2 = parseInt(display.textContent)
                    displayClear()
                    result = multiply(operand1, operand2)
                    display.textContent = result
                } else if (result != 0) {
                    operand1 = result
                    operand2 = parseInt(display.textContent)
                    result = multiply(operand1, operand2)
                    display.textContent = result
                }
                console.log("STATUS: "+operand1+" "+operand2+" "+result)


                break
            case "÷":

                break
            case "+":

                break
            case "-":

                break
            case ".":

                break
            case "=":

                break
        }
    })
}
function generateUtilityListener(item) {
    item.addEventListener("click", e => {
        switch (e.target.textContent) {
            case "AC":
                displayClear();
                operand1 = 0
                operand2 = 0
                result = 0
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
    return num1 + num2
}
function subtract(num1, num2) {
    return num1 - num2
}
function multiply(num1, num2) {
    return num1 * num2
}
function divide(num1, num2) {
    return num1 / num2
}


let operand1 = 0
let operand2 = 0

let result = 0

/*generates listeners for numeric rows*/
const numRows = document.querySelectorAll(".numBox .row")
numRows.forEach(generateNumListener)
/*generates listeners for utlity buttons rows*/
const utRows = document.querySelectorAll(".utilityBtn")
utRows.forEach(generateUtilityListener)
/*generates listeners for operators rows*/
const opRows = document.querySelectorAll(".operatorsBtn")
opRows.forEach(generateOperatorListener)

