let score = 17;
//console.log(typeof score)
let a = "5";
let b = 2;
let result = a + b;
//console.log(result); // "52"
//console.log(typeof a)//string
//console.log(typeof b)//number
//console.log(typeof result) //string beacue + just see the sting
        //String - Number
let c = "5";
let d = 2;
let resultcd = a - b;
//console.log(typeof c)//string
//console.log(typeof d)//number
//console.log(resultcd ); // 3 beacuse - only see the number not string
let value = "123";
let num = Number(value);
//console.log(num);      // 123
//console.log(typeof num); // number
        // Mixed number
let value1 = "123abc";
let num1 = Number(value1);
//console.log(num1); // NaN it will said its not a number
//Number to string
let num2 = 100;
let str = String(num2);
//console.log(str); // "100"
//console.log(typeof str); // string

////////////Boolean Conversion//////////////////////////

        //boolean to number
let value3 = true;
let num3 = Number(value3);
//console.log(num3); // 1
        //for false it will returen 0
let value4 = false;
let num4 = Number(value);
//console.log(num4); // 0
        //Number → Boolean
//console.log(Boolean(1));  // true
//console.log(Boolean(0));  // false
        //String → Boolean
//console.log(Boolean("hello")); // true
//console.log(Boolean(""));      // false
        //REmaining
//console.log(Number("abc"));  // NaN
//console.log(typeof NaN);     // number
console.log(Number(null)); // 0
console.log(Number(undefined)); // NaN
