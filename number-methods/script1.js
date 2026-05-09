// Converts anything (string, boolean, etc.) into a number.
let text = "200"
let result = Number(text)
console.log(result);

// parseInt():Converts a string into a whole number (removes decimals).
let price = "45.8";
let result1 = parseInt(price);
console.log(result1); // 45

// parseFloat():Converts a string into a number with decimals.
let rate = "33.50";
let result2 = parseFloat(rate);
console.log(result2); //

// toFixed():Rounds a number to a fixed number of decimal places and returns a string.
let price1 = 12.789;
console.log(price1.toFixed(1));

// toString():Converts a number into a string.
let n = 500;
console.log(n.toString());

// Number.isInteger():Checks if a value is a whole number (integer). Returns true/false.
console.log(Number.isInteger(12.5));

// Number.isNaN():Checks if the value is NaN (Not-a-Number). Returns true/false.
console.log(Number.isNaN(20));

// Math.round():Rounds a number to the nearest whole number.
console.log(Math.round(7.4));

// Math.ceil():Always rounds a number up to the next whole number.
console.log(Math.ceil(5.1));

// Math.floor():Always rounds a number down to the previous whole number.
console.log(Math.floor(9.7));


// combine Example
let price3 = "99.6";

let num = Number(price3);
let rounded = Math.round(num);

console.log(rounded);



// example 2
let prize = "45.3";
let num1 = Number(prize)
let round =  Math.floor(num1)
console.log(round);



let n1 = 25;
console.log(n.toString());  
// "25"


let n2 = 45.67;
console.log(n.toExponential(2));
// "4.57e+1"

let n3 = 12.3456;
console.log(n.toFixed(2));
// "12.35"


let n4 = 9.876;
console.log(n.toPrecision(3));
// "9.88"

let n5 = 50;
console.log(n.valueOf());
// 50