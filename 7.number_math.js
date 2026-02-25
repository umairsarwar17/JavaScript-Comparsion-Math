//Number in JavaScript There are 2 types : integer and decimal
let scoreValue = 100;
let priceAmount = 99.75;
console.log(scoreValue);
console.log(priceAmount);
//typeof Number
let totalMarksValue = 450;
console.log(typeof totalMarksValue);
//convert string to number:
let stringDigitData = "250";
let convertedDigitData = Number(stringDigitData);
console.log(convertedDigitData);
console.log(typeof convertedDigitData);
//parseInt()
let decimalTextData = "45.89";
let integerResultValue = parseInt(decimalTextData);
console.log(integerResultValue);
console.log(typeof integerResultValue);
//parseFloat()
let floatTextData = "78.66";
let floatResultValue = parseFloat(floatTextData);
console.log(floatResultValue);
console.log(typeof floatResultValue);
//NaN (Not a Number)
let wrongInputData = "Hello123";
let nanCheckValue = Number(wrongInputData);
console.log(nanCheckValue);
//Methods.....................
//toFixed() it will control decimals:
let piNumberValue = 3.141592;
let roundedPiResult = piNumberValue.toFixed(2);
console.log(roundedPiResult);
//convert into string
let numericCodeValue = 500;
let stringCodeResult = numericCodeValue.toString();
console.log(stringCodeResult);
console.log(typeof stringCodeResult);
//Basic Math Operators
let additionResultValue = 15 + 5;
let subtractionResultValue = 30 - 10;
let multiplicationResultValue = 6 * 4;
let divisionResultValue = 40 / 8;
let modulusResultValue = 17 % 3;
let powerResultValue = 2 ** 4;
console.table([
  additionResultValue,
  subtractionResultValue,
  multiplicationResultValue,
  divisionResultValue,
  modulusResultValue,
  powerResultValue,
]);

//Increment & Decrement
let counterNumberValue = 10;
counterNumberValue++;
console.log(counterNumberValue);
let reduceNumberValue = 20;
reduceNumberValue--;
console.log(reduceNumberValue);
//Math Object()

//Math.round() if more then 5 then it will add a number otherwise the same number
let roundInputValue = 4.6;
let roundedOutputValue = Math.round(roundInputValue);
console.log(roundedOutputValue);
//Math.floor() will ignore the value after .
let floorInputValue = 9.8;
let floorOutputValue = Math.floor(floorInputValue);
console.log(floorOutputValue);

//Math.ceil() even 0.1 more then number then return next number
let ceilInputValue = 5.1;
let ceilOutputValue = Math.ceil(ceilInputValue);
console.log(ceilOutputValue);
//Math.abs() it will convert negative to positive
let negativeNumberValue = -25;
let absoluteResultValue = Math.abs(negativeNumberValue);
console.log(absoluteResultValue);
//Math.max() ,Math.min() tell maximum and minimum number
let maximumValueResult = Math.max(10, 50, 30, 80);
let minimumValueResult = Math.min(5, 15, 25, 35);
console.log(maximumValueResult);
console.log(minimumValueResult);
//Math.random() provide a ramdom number  b/w 0 and 1
let randomGeneratedValue = Math.random();
console.log(randomGeneratedValue);
//if want to take b/w 1 and 10
let randomTenRangeValue = Math.floor(Math.random() * 10) + 1;
console.log(randomTenRangeValue);
//Math.sqrt() provide perfect squreroot of number
let squareRootResultValue = Math.sqrt(66);
console.log(squareRootResultValue);
//Math.pow()
let powerCalculationResult = Math.pow(3, 3);
console.log(powerCalculationResult);
//Math.pi
let piConstantValue = Math.PI;
console.log(piConstantValue);
