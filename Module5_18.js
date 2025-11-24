// --------------------------------------------------------
// 1. Basic Callback Function
// --------------------------------------------------------
console.log("---- BASIC CALLBACK ----");

function greet(name, callback) {
  console.log("Hello " + name);
  callback();
}

greet("Akshaya", function () {
  console.log("Callback executed!");
});


// --------------------------------------------------------
// 2. Callback with Arguments
// --------------------------------------------------------
console.log("\n---- CALLBACK WITH ARGUMENTS ----");

function addition(a, b, callback) {
  let result = a + b;
  callback(result);
}

addition(5, 10, function (sum) {
  console.log("Sum:", sum);
});


// --------------------------------------------------------
// 3. Callback in setTimeout (async)
// --------------------------------------------------------
console.log("\n---- setTimeout CALLBACK ----");

setTimeout(() => {
  console.log("This runs after 1 second");
}, 1000);


// --------------------------------------------------------
// 4. Array Methods with Callbacks (map, filter, reduce)
// --------------------------------------------------------
console.log("\n---- MAP / FILTER / REDUCE ----");

const numbers = [1, 2, 3, 4, 5];

// map
const doubled = numbers.map(n => n * 2);
console.log("Doubled:", doubled);

// filter
const greater = numbers.filter(n => n > 2);
console.log("Filtered:", greater);

// reduce
const total = numbers.reduce((acc, n) => acc + n, 0);
console.log("Reduced:", total);


// --------------------------------------------------------
// 5. Custom Callback Processor
// --------------------------------------------------------
console.log("\n---- CUSTOM CALLBACK PROCESSOR ----");

function processArray(arr, callback) {
  const newArr = arr.map(callback);
  return newArr;
}

const result = processArray([2, 4, 6], x => x + 1);
console.log("Processed Array:", result);


// --------------------------------------------------------
// 6. Error-First Callback Pattern (Node.js style)
// --------------------------------------------------------
console.log("\n---- ERROR-FIRST CALLBACK ----");

function divideNumbers(a, b, callback) {
  if (b === 0) {
    callback("Cannot divide by zero!", null);
  } else {
    callback(null, a / b);
  }
}

divideNumbers(10, 0, (err, result) => {
  if (err) console.log("Error:", err);
  else console.log("Result:", result);
});


// --------------------------------------------------------
// 7. Async Simulation with Callbacks
// --------------------------------------------------------
console.log("\n---- ASYNC CALLBACK SIMULATION ----");

function fetchData(callback) {
  console.log("Fetching data...");

  setTimeout(() => {
    callback("Data received from server");
  }, 1500);
}

fetchData(message => {
  console.log(message);
});


// --------------------------------------------------------
// 8. Nested Callbacks (Callback Hell Example)
// ---------------------------------
