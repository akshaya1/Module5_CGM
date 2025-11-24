let str = "javascript";

// Convert string to array → sort → join back to string
let sortedStr = str.split("").sort().join("");

console.log("Original String:", str);
console.log("Sorted String:", sortedStr);
