// ---------------------------------------------
// 1. JSON String → JavaScript Object (parse)
// ---------------------------------------------
const jsonString = `
{
  "name": "Akshaya",
  "age": 25,
  "skills": ["JS", "Python", "Roblox"],
  "address": {
    "city": "Mumbai",
    "country": "India"
  }
}
`;

console.log("---- JSON.parse ----");
const user = JSON.parse(jsonString);
console.log("Parsed Object:", user);


// ---------------------------------------------
// 2. JavaScript Object → JSON String (stringify)
// ---------------------------------------------
console.log("\n---- JSON.stringify ----");

const jsonOutput = JSON.stringify(user, null, 2); // pretty print
console.log(jsonOutput);


// ---------------------------------------------
// 3. Access JSON Data
// ---------------------------------------------
console.log("\n---- Access JSON ----");
console.log("Name:", user.name);
console.log("City:", user.address.city);
console.log("First Skill:", user.skills[0]);


// ---------------------------------------------
// 4. Modify JSON Object
// ---------------------------------------------
console.log("\n---- Modify JSON ----");

user.age = 26;
user.skills.push("HTML");

console.log("Updated:", user);


// ---------------------------------------------
// 5. JSON Array of Objects
// ---------------------------------------------
console.log("\n---- JSON Array ----");

const studentsJSON = `
[
  { "id": 1, "name": "Alex", "marks": 90 },
  { "id": 2, "name": "John", "marks": 75 },
  { "id": 3, "name": "Sara", "marks": 88 }
]
`;

const students = JSON.parse(studentsJSON);
console.log("Students Array:", students);


// ---------------------------------------------
// 6. Loop Through JSON Array
// ---------------------------------------------
console.log("\n---- Loop JSON Array ----");

students.forEach(s => {
  console.log(`ID: ${s.id}, Name: ${s.name}, Marks: ${s.marks}`);
});


// ---------------------------------------------
// 7. Convert Array → JSON
// ---------------------------------------------
console.log("\n---- Array to JSON ----");

const studentsToJSON = JSON.stringify(students, null, 2);
console.log(studentsToJSON);


// ---------------------------------------------
// 8. Nested JSON Handling
// ---------------------------------------------
console.log("\n---- Nested JSON ----");

const data = {
  product: "Laptop",
  details: {
    price: 50000,
    colors: ["Black", "Silver"],
    specs: {
      ram: "16GB",
      processor: "i7"
    }
  }
};

console.log("Processor:", data.details.specs.processor);


// ---------------------------------------------
// 9. Try/Catch for Invalid JSON
// ---------------------------------------------
console.log("\n---- Error Handling ----");

const badJSON = "{ name: 'Akshaya' }"; // missing quotes

try {
  const errObj = JSON.parse(badJSON);
  console.log(errObj);
} catch (error) {
  console.log("JSON Error:", error.message);
}


// ---------------------------------------------
// 10. JSON Clone Trick
// (convert object → JSON → object)
// ---------------------------------------------
console.log("\n---- JSON Deep Clone ----");

const original = { a: 1, b: { c: 2 } };
const clone = JSON.parse(JSON.stringify(original));

clone.b.c = 99;

console.log("Original:", original);
console.log("Clone:", clone);
