let number = 0
/*let btn1 = 1
let btn2 = 2
let btn3 = 3
let btn4 = 4
let btn5 = 5
let btn6 = 6
let btn7 = 7
let btn8 = 8
let btn9 = 9
let btn0 = 0 */
document.getElementById("input").textContent = number;

let input = '';






document.getElementById("btn1").onclick = function() {
    input += '1' //when i click the calculator buttons, this 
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
    input = ''
    document.getElementById("input").textContent = input
    document.getElementById("output").textContent = input
    console.log('you just cleared the calculator')
}
// i added Backspace/Delete functionality which skipped my mind in the first github issue of this project.
document.getElementById("backSpace").onclick = function() {
    input = input.slice(0, -1); // removes the very last character
    document.getElementById("input").textContent = input;
    console.log('you just clicked backspace'); // i used the console.log to check if my buttons and some code were working.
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
    input += 'sin '
    document.getElementById("input").textContent = input
    console.log('you just clicked sin operator')
}
document.getElementById("tan").onclick = function() {
    input += 'tan '
    document.getElementById("input").textContent = input
    console.log('you just clicked tan operator')
}
document.getElementById("cos").onclick = function() {
    input += 'cos '
    document.getElementById("input").textContent = input
    console.log('you just clicked cos operator')
}
document.getElementById("log").onclick = function() {
    input += 'log ';
    document.getElementById("input").textContent = input;
    console.log('you just clicked log operator');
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
    input += ' π '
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
        // Create a temporary string specifically for evaluation
        let evalString = input;

        // Replace math symbols with their JavaScript equivalents before using eval()
        // Replace π with Math.PI
        evalString = evalString.replaceAll('π', 'Math.PI');
        
        // Replace ^ with ** (JS standard for power/exponents)
        evalString = evalString.replaceAll('^', '**');
        
        // Replace % with / 100
        evalString = evalString.replaceAll('%', '/ 100');

        // Use Regex to find sin, cos, tan, log followed by a number/PI and wrap them in JS Math functions.
        // for example: "sin 5" safely transforms into "Math.sin(5)" behind the scenes.
        // i had to research this. in my initial commit of this project, my basic functions worked but couldn't figure out exactly this part (log, sin, tan, cos)
        evalString = evalString.replace(/sin\s*(\d+\.?\d*|Math\.PI)/g, 'Math.sin($1)');
        evalString = evalString.replace(/cos\s*(\d+\.?\d*|Math\.PI)/g, 'Math.cos($1)');
        evalString = evalString.replace(/tan\s*(\d+\.?\d*|Math\.PI)/g, 'Math.tan($1)');
        evalString = evalString.replace(/log\s*(\d+\.?\d*|Math\.PI)/g, 'Math.log10($1)'); 

        // Evaluate the newly formatted string instead of the raw input
        let answer = eval(evalString);

        // Standard JS fixes for weird decimals (like 0.1 + 0.2 = 0.30000000000000004)
        answer = Math.round(answer * 100000000) / 100000000;

        document.getElementById("output").textContent = answer;
        input = answer.toString(); // carry over answer to the input field continue calculating if user doesn't click the clear button.
    }
    catch(error){
        document.getElementById("output").textContent = 'Error';
    }
}

// i added these comments on the little complex codes for better understanding for whoever reads my code in github or anywhere else. 