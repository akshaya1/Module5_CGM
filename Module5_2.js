// --------------------
// 1. let keyword
// --------------------

// let allows changing (reassigning) values
let age = 20;
console.log("Initial age:", age);

age = 25;  // reassignment allowed
console.log("Updated age:", age);

// let does NOT allow redeclaring in the same scope
// let age = 30; // ❌ ERROR if uncommented


// Block scope example with let
{
    let city = "Mumbai";
    console.log("Inside block (let):", city);
}
// console.log(city); // ❌ ERROR (city not accessible outside block)


// --------------------
// 2. const keyword
// --------------------

// const means constant — value cannot be reassigned
const PI = 3.14;
console.log("Constant PI:", PI);

// PI = 3.99; // ❌ ERROR: reassignment NOT allowed

// const requires a value at declaration
// const x; // ❌ ERROR (must initialize)


// Block scope example with const
{
    const country = "India";
    console.log("Inside block (const):", country);
}
// console.log(country); // ❌ ERROR (country not accessible outside block)


// --------------------
// 3. const with objects and arrays
// --------------------

// You cannot change the variable reference,
// but you CAN change the values inside an object or array.

const student = {
    name: "Neha",
    age: 15
};
console.log("Student (initial):", student);

// Allowed: modifying object properties
student.age = 16;
console.log("Student (modified):", student);

// Not allowed: reassigning whole object
// student = {}; // ❌ ERROR


const colors = ["red", "blue"];
console.log("Colors (initial):", colors);

// Allowed: push new values
colors.push("green");
console.log("Colors (modified):", colors);

// Not allowed: reassign whole array
// colors = ["black"]; // ❌ ERROR
