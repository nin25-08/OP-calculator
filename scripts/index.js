
function generateNumListener(item) {
    item.addEventListener("click", (e) => {
        const display = document.querySelector(".display")
        if (display.textContent === "0") {
            display.textContent = e.target.textContent;

        }
        else {
            display.textContent += e.target.textContent
        }
    })
}
function generateOperatorListener(item) {
    item.addEventListener("click", e => {
        switch (e.target.textContent) {
            case "×": 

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
function displayDel(){
    const display = document.querySelector(".display")
    const temp=(display.textContent).trim().split("")
    temp.pop()
    display.textContent=temp.join("")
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

