// -------------------------------------
// 1. Basic Try / Catch
// -------------------------------------
console.log("---- Basic Try/Catch ----");

try {
  let x = y + 1;  // y is not defined → error
} catch (error) {
  console.log("Caught an error:", error.message);
}


// -------------------------------------
// 2. Try / Catch / Finally
// -------------------------------------
console.log("\n---- Try/Catch/Finally ----");

try {
  console.log("Trying risky operation...");
  let num = JSON.parse("invalid-json"); // error
} catch (error) {
  console.log("Error:", error.message);
} finally {
  console.log("Finally: this always runs");
}


// -------------------------------------
// 3. Throwing Custom Errors
// -------------------------------------
console.log("\n---- Custom Errors ----");

function divide(a, b) {
  if (b === 0) {
    throw new Error("Cannot divide by zero!");
  }
  return a / b;
}

try {
  console.log(divide(10, 0));
} catch (error) {
  console.log("Custom Error:", error.message);
}


// -------------------------------------
// 4. Error Handling in Async Functions
// -------------------------------------
console.log("\n---- Async/Await Error Handling ----");

// Fake API call
function fakeApi(success = true) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      success ? resolve("API Success!") : reject("API Error!");
    }, 500);
  });
}

async function getData() {
  try {
    let result = await fakeApi(false); // set false → cause error
    console.log(result);
  } catch (error) {
    console.log("Async Error:", error);
  }
}

getData();


// -------------------------------------
// 5. Optional: Global Error Handler
// (Node.js only)
// -------------------------------------
process.on("uncaughtException", (error) => {
  console.log("\nGlobal Error Caught:", error.message);
});

// Uncomment to test:
// throw new Error("Unhandled exception test");

