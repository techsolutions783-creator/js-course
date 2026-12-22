// primitive data types & Non-primitive data types

// 7 primitive data types in JavaScript are:

 // {ye jetne bhi types hote he ye call by value hote he}

// 1. Number
// 2. String
// 3. Boolean
// 4. Null
// 5. Undefined
// 6. Symbol ******* kesi bhi value ko unique banane ke liye use hota he******
// 7. BigInt


// const score = 100;
// const scorevalue = 200.3;
// const inlogged = true;
// const outsidetemp = null;
// let userName = undefined;

// const id = Symbol("123");
// const anoutherId = Symbol("123");

// console.log(id === anoutherId) // false


// const bigNumber = 123456789012345678890n;

// // refrence data types or Non-primitive data types are:

// // 1. Object
// // 2. Array
// // 3. Function


// //array

// const myArray = ["apple", "banana", "cherry"];

// //object

// const myObject = {
//     name: "wisam",
//     age: 25,
//     city: "New York"
// }

// //function

// function myFunction() {
//     console.log("Hello, World!");
// }

// console.log(typeof score) // number
// console.log(typeof scorevalue) // number
// console.log(typeof inlogged) // boolean

// console.log(typeof outsidetemp) // object
// console.log(typeof userName) // undefined
// console.log(typeof id) // symbol
// console.log(typeof bigNumber) // bigint

// //non-primitive data types 
// console.log(typeof myArray) // object
// console.log(typeof myObject) // object
// console.log(typeof myFunction) // function



//types of memroy allocation in js

// 1. Stack memory allocation => primitive data types
 

let name = "wisam"; // stack memory allocation

let anthourName = muhammad
anthourName = "muhammad"; // stack memory allocation

console.log("anthourName");


//heap memory allocation => non-primitive data types
let user = {
    name: "wisam",
    age: 25,
    city: "New York"
} // heap memory allocation

console.log(user.name); // accessing the name property of the user object

let us02 = user; // creating a new reference to the same object in heap memory

us02 = "muhammad wisam"; // changing the reference of us02 to a new string value

console.log(user.name);
console.log(us02); // accessing the name property of the user object



