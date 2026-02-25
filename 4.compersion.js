/*
| Operator | Meaning                |
| -------- | ---------------------- |
| `==`     | equal (loose equality) |
| `===`    | strict equal           |
| `!=`     | not equal              |
| `!==`    | strict not equal       |
| `>`      | greater than           |
| `<`      | less than              |
| `>=`     | greater or equal       |
| `<=`     | less or equal          |

*/
//loose equality just check the value
//console.log(5 == "5"); // true
//Strict Equality value+type
//console.log(5 === "5"); // false
//console.log(false == 0);  // true because here just value is checked
//console.log(false === 0); // false.  here type is also checked

//not euqal operators
//console.log(5 != "5");   // false
//console.log(5 !== "5");  // true
//Greater / Less Comparison
/*
console.log(10 > 5);   // true
console.log(3 < 1);    // false
console.log(5 >= 5);   // true
console.log(4 <= 3);   // false
*/

//String Comparison
//console.log("apple" > "banana"); // false
//console.log("cat" > "bat");      // true C has more ASCII value then  B
//Null Compersion
//console.log(null == 0);  // false
//console.log(null > 0);   // false
//console.log(null >= 0);  // true
//Undefined comparsion
//console.log(undefined == 0); // false
//console.log(undefined > 0);  // false
//console.log(undefined == null); // true

//Boolean Comparison
//console.log(true == 1);  // true
//console.log(false == 0); // true

let password = 1234;

let userInput = "1234";

if (password === userInput) {
  console.log("Login Successful");
} else {
  console.log("Wrong Password");
}
