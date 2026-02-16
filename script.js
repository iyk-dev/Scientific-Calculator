let number = 0
let btn1 = 1
let btn2 = 2
let btn3 = 3
let btn4 = 4
let btn5 = 5
let btn6 = 6
let btn7 = 7
let btn8 = 8
let btn9 = 9
let btn0 = 0
document.getElementById("input").textContent = number;

let input = '';






document.getElementById("btn1").onclick = function() {
    input += '1'
    document.getElementById("input").textContent = input
    console.log('you just clicked btn1')
}
document.getElementById("btn2").onclick = function() {
    input += '2'
    document.getElementById("input").textContent = input
    console.log('you just clicked btn2')
}
document.getElementById("btn3").onclick = function() {
    input += '3'
    document.getElementById("input").textContent = input
    console.log('you just clicked btn3')
}
document.getElementById("btn4").onclick = function() {
    input += '4'
    document.getElementById("input").textContent = input
    console.log('you just clicked btn4')
}
document.getElementById("btn5").onclick = function() {
    input += '5'
    document.getElementById("input").textContent = input
    console.log('you just clicked btn5')
}
document.getElementById("btn6").onclick = function() {
    input += '6'
    document.getElementById("input").textContent = input
    console.log('you just clicked btn6')
}
document.getElementById("btn7").onclick = function() {
    input += '7'
    document.getElementById("input").textContent = input
    console.log('you just clicked btn7')
}
document.getElementById("btn8").onclick = function() {
    input += '8'
    document.getElementById("input").textContent = input;
    console.log('you just clicked btn8')
}
document.getElementById("btn9").onclick = function() {
    input += '9'
    document.getElementById("input").textContent = input;
    console.log('you just clicked btn9')
}
document.getElementById("btn0").onclick = function() {
    input += '0';
    document.getElementById("input").textContent = input;
    console.log('you just clicked btn0')

}
document.getElementById("clear").onclick = function() {
    input = 0
    document.getElementById("input").textContent = input
    console.log('you just cleared the calculator')
}
document.getElementById("add").onclick = function() {
    input += ' + '
    document.getElementById("input").textContent = input
    console.log('you just clicked addition operator')
}
document.getElementById("subtract").onclick = function() {
    input += ' - '
    document.getElementById("input").textContent = input
    console.log('you just clicked subtraction operator')
}
document.getElementById("multiply").onclick = function() {
    input += ' * '
    document.getElementById("input").textContent = input
    console.log('you just clicked multiplication operator')
}
document.getElementById("divide").onclick = function() {
    input += ' / '
    document.getElementById("input").textContent = input
    console.log('you just clicked division operator')
}
document.getElementById("sin").onclick = function() {
    input += 'sin'
    document.getElementById("input").textContent = input
    console.log('you just clicked sin operator')
}
document.getElementById("tan").onclick = function() {
    input += 'tan '
    document.getElementById("input").textContent = input
    console.log('you just clicked tan operator')
}
document.getElementById("cos").onclick = function() {
    input += 'cos'
    document.getElementById("input").textContent = input
    console.log('you just clicked cos operator')
}
document.getElementById("square").onclick = function() {
    input += ' ^ 2 '
    document.getElementById("input").textContent = input
    console.log('you just clicked square operator')
}
document.getElementById("cube").onclick = function() {
    input += ' ^ 3 '
    document.getElementById("input").textContent = input
    console.log('you just clicked cube operator')
}
document.getElementById("raiseToPowerOf").onclick = function() {
    input += ' ^ '
    document.getElementById("input").textContent = input
    console.log('you just clicked addition operator')
}
document.getElementById("pi").onclick = function() {
    input += ' PI '
    document.getElementById("input").textContent = input
    console.log('you just clicked PI operator')
}
document.getElementById("percent").onclick = function() {
    input += ' % '
    document.getElementById("input").textContent = input
    console.log('you just clicked percentage operator')
}
document.getElementById("equalsOperator").onclick = function() {
    try {
    let answer = eval(input)
    document.getElementById("output").textContent = answer
    }
    catch(error){
    NaN
    }
    
}

