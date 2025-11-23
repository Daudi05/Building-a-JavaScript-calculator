let calculationHistory = []
function addNumbers(firstNum, secondNum) {
    let result = 0
    result = firstNum + secondNum
    addingToHistory(firstNum, secondNum, "+", result)
    return result
}
function subtraction(firstNum, secondNum) {
    let result = 0
    result = firstNum - secondNum
    addingToHistory(firstNum, secondNum, "-", result)
    return result
}
function multiplication(firstNum, secondNum) {
    let result = 0
    result = firstNum * secondNum
    addingToHistory(firstNum, secondNum, "*", result)
    return firstNum * secondNum
}
function division(firstNum, secondNum) {
    if (secondNum == 0) {
        return "cannot divide by 0"
    }
    let result = 0
    result = firstNum/secondNum
    addingToHistory(firstNum, secondNum, "/", result)
    return firstNum/secondNum
}
function addingToHistory(firstNum, secondNum, operator, result) {
    const newObject = {num1: firstNum, num2: secondNum, operator:operator, result:result}
    calculationHistory.push(newObject)
}
function accessHistory(number) {
    if (number >= calculationHistory.length) {
        return "error"
    }
    result = calculationHistory[number]
    //console.log(calculationHistory)
    return calculationHistory[number].num1 + " " + result.operator + " " + result.num2 + " = " + result.result
}

addNumbers(4, 4)
subtraction (16, 9)
multiplication(98, 5)
division(9, 2)
console.log(calculationHistory)
accessHistory(0)
console.log(accessHistory(2))