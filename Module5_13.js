// ------------------------------
// 1. IMPLICIT TYPE CONVERSION
// ------------------------------

console.log("Implicit Type Conversion:");
console.log("5" + 10);     // "510" (number → string)
console.log("5" - 1);      // 4    (string → number)
console.log("6" * 2);      // 12
console.log("10" / 2);     // 5
console.log("10" == 10);   // true (string → number)

console.log("------------------------------");


// ------------------------------
// 2. EXPLICIT TYPE CONVERSION
// ------------------------------

// --- To Number ---
console.log("Explicit Conversion to Number:");
let num1 = Number("123");     // convert string to number
let num2 = parseInt("45.67"); // convert to integer
let num3 = parseFloat("45.67"); // convert to float

console.log(num1, typeof num1);
console.log(num2, typeof num2);
console.log(num3, typeof num3);

console.log(Number("Hello")); // NaN

console.log("------------------------------");


// --- To String ---
console.log("Explicit Conversion to String:");
let value = 500;

let str1 = String(value);     // convert to string
let str2 = value.toString();  // convert to string

console.log(str1, typeof str1);
console.log(str2, typeof str2);

console.log("------------------------------");


// --- To Boolean ---
console.log("Explicit Conversion to Boolean:");
console.log(Boolean(1));      // true
console.log(Boolean(0));      // false
console.log(Boolean("Hi"));   // true
console.log(Boolean(""));     // false
console.log(Boolean(null));   // false
console.log(Boolean(undefined)); // false

console.log("------------------------------");


// ------------------------------
// 3. MIXED EXAMPLES
// ------------------------------

console.log("Other Examples:");

let a = "20";
let b = 5;

console.log(Number(a) + b);  // 25
console.log(a + String(b));  // "205"
console.log(Boolean(a));     // true
console.log(Boolean(""));    // false
