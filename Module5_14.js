// -----------------------------
// 1. Replace (first occurrence)
// -----------------------------
let text1 = "Hello World";
let output1 = text1.replace("World", "JavaScript");
console.log("1:", output1);

// -----------------------------
// 2. Replace All (modern JS)
// -----------------------------
let text2 = "apple banana apple";
let output2 = text2.replaceAll("apple", "orange");
console.log("2:", output2);

// ------------------------------------------------
// 3. Replace using RegExp (global flag /g)
// ------------------------------------------------
let text3 = "car bike car bus car";
let output3 = text3.replace(/car/g, "vehicle");
console.log("3:", output3);

// ------------------------------------------------
// 4. Case-insensitive replace (/gi)
// ------------------------------------------------
let text4 = "Hello HELLO hello HeLLo";
let output4 = text4.replace(/hello/gi, "hi");
console.log("4:", output4);

// ------------------------------------------------
// 5. Replace using a callback function
// ------------------------------------------------
let text5 = "Price: 10, Discounted: 5";
let output5 = text5.replace(/\d+/g, (num) => Number(num) * 2);
console.log("5:", output5); // Price: 20, Discounted: 10

// ------------------------------------------------
// 6. Replace multiple words (mapping)
// ------------------------------------------------
let text6 = "cat dog bird cat dog";
let map = {
  cat: "lion",
  dog: "wolf"
};

let output6 = text6.replace(/\b(cat|dog)\b/g, match => map[match]);
console.log("6:", output6); // lion wolf bird lion wolf

// ------------------------------------------------
// 7. Replace inside an array
// ------------------------------------------------
let arr = ["apple", "banana", "apple", "grape"];
let output7 = arr.map(item => item.replace(/apple/g, "orange"));
console.log("7:", output7);

// ------------------------------------------------
// 8. Replace inside an object value
// ------------------------------------------------
let obj = {
  name: "Mr. Apple",
  fruit: "apple juice"
};

let output8 = {
  ...obj,
  name: obj.name.replace(/Apple/g, "Orange"),
  fruit: obj.fruit.replace(/apple/g, "orange")
};

console.log("8:", output8);
