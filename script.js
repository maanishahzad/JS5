h//Data Types:
// string
// number
// boolean
// array
// object
// function
// undefined
// null




function inputValue(value) {
    document.getElementById("input").innerText = value;
}

function showOutput(value) {
    document.getElementById("output").innerHTML = value;
}

// Round a Number
function round() {
    let inputText = document.getElementById("input").value.trim();
    if (!inputText || isNaN(inputText)) { 
        alert("Please enter a valid Number");
        return;}
    let roundNumber = Math.round(inputText);
    showOutput(roundNumber);}

    // Ceil a Number
function ceil() {
    let inputText = document.getElementById("input").value.trim();

    if (!inputText || isNaN(inputText)) { 
        alert("Please enter a valid Number");
        return;}

    let roundNumber = Math.ceil(inputText);
    showOutput(roundNumber);}
 
    // Floor a Number
function floor() {
    let inputText = document.getElementById("input").value.trim();

    if (!inputText || isNaN(inputText)) { 
        alert("Please enter a valid Number");
        return;}

    let roundNumber = Math.floor(inputText);
    showOutput(roundNumber);}

    // Generate Random Number
function random() {
    let roundNumber = Math.random();
    showOutput(roundNumber);}
   
    // Generate Strong Password
function password() {
    let inputText = document.getElementById("input").value.trim();
    let length = document.getElementById("input").value
    let upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    let lower = "abcdefghijklmnopqrstuvwxyz"
    let nums = "0123456789"
    let symbols = "~!@#$%^&*-_=+/?"

    let checkUpper = document.getElementById("upper");
    let checkLower = document.getElementById("lower");
    let checkNums = document.getElementById("nums");
    let checkSymbols = document.getElementById("symbols");
    let label = document.getElementById("upperLabel");
    let possibleString = ""
    if (checkUpper.checked) { 
       possibleString += upper; 
       }
    if (checkLower.checked) {
       possibleString += lower }
    if (checkNums.checked) {
       possibleString += nums }
    if (checkSymbols.checked) {
       possibleString += symbols}
    
    if (!possibleString) {
        alert("Please select at least one opton") 
        return}
    let randomString = "";
    if (!inputText || isNaN(inputText) || inputText < 4) { 
        alert("Password minimum 4 Characters");
        return;} 
    
       
        for (let i = 0; i < length; i++) {
        let randomNum = Math.random();
        let randomStringDetail = Math.random();

        randomString += possibleString.charAt(Math.floor(randomNum*possibleString.length))
        
        // randomStringDetail += randomNum + " x " + possibleString.length + " = " + "(" + Math.floor(randomNum * possibleString.length) +")"+ " Index = " + possibleString.charAt(Math.floor(randomNum*possibleString.length)) + "<br>" 
    
        // let displayOutput = randomNum + " x " + possibleString.length + " = " + randomNum*possibleString.length + "<br>" + Math.floor(randomNum * possibleString.length) + "<br>" + possibleString.charAt(Math.floor(randomNum * possibleString.length)) + "<br>" + randomString;
        let displayOutput = "Password is " + "<span style='color: red'>" + randomString + "</span>" + "<br>"  
        showOutput(displayOutput)
    }}

    // Converting String
    function convert() {
        let num = Math.random();
        num = Number (num*7)
        num = num.toFixed (8)
        num = Number (num)
       showOutput(typeof (num) + "<br>"  + num)    
    }

    

    // Throw Dice
function dice() {
    let roundNumber = Math.floor(Math.random()*6)+1;
    showOutput(roundNumber);}


// Upper Case Added
    // function upperCase() {
    // let checkbox = document.getElementById("upper");
    // let label = document.getElementById("upperLabel");

    // if (checkbox.checked) {
    //     label.innerText = "Upper Case Added";
    // } else {
    //     label.innerText = "Upper Case";
    // }}





// Clear Input / Output
function clearInput() {
    document.getElementById("input").value = ""
}

function clearOutput() {
    showOutput("")
}