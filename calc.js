/*
add subs divide func
when number is clicked if screen is 0 need replace 0 with number if its first number
backspace no number left make it zero
when clicking clear set blacksreen to 0
when operators clicked get the first number as blackscreen number, then get second number when other operator or equal is clicked, show to blackscreen
*/


let num1;
let num2;
let currentNumber;
let result;
let whichOperator;
let isEqualClicked = false;
const blackscreen = document.querySelector(".blackscreen");
const numbers = document.querySelectorAll(".number");
const clearButton = document.querySelector(".clear");
const backspaceButton = document.querySelector(".backspace");
const operatorButtons = document.querySelectorAll(".operator");
const equal = document.querySelector(".equals");


numbers.forEach(number => {
    number.addEventListener("click", () => {  
        console.log(blackscreen.textContent)
        if (blackscreen.textContent === "0" || blackscreen.textContent === "NaN" || isEqualClicked == true) {
            console.log(blackscreen)
            blackscreen.textContent = "";
        }
        blackscreen.textContent += number.textContent;;
        currentNumber = blackscreen.textContent;
        isEqualClicked=false;
    });
});

clearButton.addEventListener("click", () => {
    blackscreen.textContent = "0";
    currentNumber = blackscreen.textContent;
});

backspaceButton.addEventListener("click", () => {
    blackscreen.textContent = blackscreen.textContent.slice(0, -1);
    if (blackscreen.textContent === "") {
        blackscreen.textContent = "0";
    }
    currentNumber = blackscreen.textContent;
});

operatorButtons.forEach(operatorButton => {
    operatorButton.addEventListener("click", () => {
        if(operatorButton.className != "equals operator"){
        num1 = Number(currentNumber);
        currentNumber=""
        if(operatorButton.className == "add operator"){
            whichOperator = "add";
            blackscreen.textContent += operatorButton.textContent
        }else if(operatorButton.className == "divide operator" ){
            whichOperator = "divide"
            blackscreen.textContent += operatorButton.textContent
        }else if(operatorButton.className == "multiply operator"){
            whichOperator = "multiply"
            blackscreen.textContent += operatorButton.textContent
        }else if(operatorButton.className == "subtract operator"){
            whichOperator = "subtract"
            blackscreen.textContent += operatorButton.textContent
        }
        isEqualClicked=false;
    }
})
})

function getLastNumber(expression) {
  let parts = expression.split(/[\+\-x/]/);
  return parts[parts.length - 1]; // the last number
}

equal.addEventListener("click", () => {
    num2 = getLastNumber(currentNumber);
    console.log(num1)
    console.log(num2)
    calcAll(num1,num2,whichOperator);
    blackscreen.textContent = result;
    currentNumber=result;
    isEqualClicked=true;
})

function calcAll(number1,number2,whichOperator) {
    number1 = Number(number1)
    number2 = Number(number2)
    console.log(number1, number2);
    switch(whichOperator){
        case "add":
            result = number1+number2;
            break;
        case "divide":
            result = number1/number2;
            break;
        case "multiply":
            result = number1*number2;
            break;
        case "subtract":
            result = number1 - number2;
            break;
        default:
            result = result;
    }
    return result;
}








