//Types of Datatype
/*Premittive means simple value 
                 it has 7 types of datatype:
                number
                string
                boolean
                undefine
                null
                BigInt
                Symbol
                its use stack memory means just provide the copy of data 
                 */
//number
let age = 25; // integer
let price = 99.99; // decimal
console.log(typeof age); // number
//string
let name = "Umair";
let city = "Lahore";
console.log(typeof name); // string
//Boolean:
let isLogin = true;
console.log(typeof isLogin); // boolean
//Undefine:
let x;
console.log(x); // undefined
console.log(typeof x); // undefined
// Null
let data = null;
console.log(data); // null
console.log(typeof data); // object
//BigInt
let big = 12345678901234567890n;
console.log(typeof big); // bigint
//Symbol
let id = Symbol("id");
console.log(typeof id); // symbol

/*
                Non Premtive datatype:
                It will store complex data
                Object
                Array
                Function
                it use heap memory means  it will provide the or change in orignal data 
                */

//Object:
let person = {
  name: "Umair",
  age: 25,
};
console.log(typeof person); // object
//Array
let numbers = [1, 2, 3];
console.log(typeof numbers); // object
//Function
function umair() {
  console.log("Hello Umair");
}

console.log(typeof umair); // function
//Extra:::
//Premitive: stack example
let a = 10;
let b = a;
b = 20;
console.log(a); // 10
//Reference: heap example
let obj1 = { name: "Umair" };
let obj2 = obj1;
obj2.name = "Ali";
console.log(obj1.name); // Ali
//
console.log(typeof NaN); // number
console.log(typeof []); // object
console.log(typeof null); // object
