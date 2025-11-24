// -----------------------------------------------------------
// 1. Basic async/await
// -----------------------------------------------------------
console.log("---- BASIC ASYNC/AWAIT ----");

function getValue() {
  return new Promise(resolve => {
    setTimeout(() => resolve("Value Loaded"), 500);
  });
}

async function loadValue() {
  const data = await getValue();
  console.log(data);
}

loadValue();


// -----------------------------------------------------------
// 2. Async function returning value
// -----------------------------------------------------------
console.log("\n---- ASYNC RETURN VALUE ----");

async function add(a, b) {
  return a + b; // automatically wrapped in a Promise
}

add(5, 7).then(result => console.log("Add Result:", result));


// -----------------------------------------------------------
// 3. Error handling with try/catch
// -----------------------------------------------------------
console.log("\n---- TRY / CATCH ----");

function failPromise() {
  return new Promise((_, reject) => {
    setTimeout(() => reject("Something went wrong"), 500);
  });
}

async function handleError() {
  try {
    await failPromise();
  } catch (err) {
    console.log("Caught Error:", err);
  }
}

handleError();


// -----------------------------------------------------------
// 4. Multiple awaits in sequence
// -----------------------------------------------------------
console.log("\n---- MULTIPLE AWAITS ----");

function step(name, time) {
  return new Promise(resolve => {
    setTimeout(() => resolve(name + " done"), time);
  });
}

async function runSteps() {
  const s1 = await step("Step 1", 300);
  console.log(s1);

  const s2 = await step("Step 2", 300);
  console.log(s2);

  const s3 = await step("Step 3", 300);
  console.log(s3);

  console.log("All steps finished!");
}

runSteps();


// -----------------------------------------------------------
// 5. Parallel async operations using Promise.all
// -----------------------------------------------------------
console.log("\n---- PARALLEL WITH PROMISE.ALL ----");

async function loadParallel() {
  const [a, b, c] = await Promise.all([
    step("A", 200),
    step("B", 300),
    step("C", 100)
  ]);

  console.log(a, b, c);
}

loadParallel();


// -----------------------------------------------------------
// 6. Async loop
// -----------------------------------------------------------
console.log("\n---- ASYNC LOOP ----");

function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function loopExample() {
  for (let i = 1; i <= 3; i++) {
    await wait(300);
    console.log("Loop:", i);
  }
}

loopExample();


// -----------------------------------------------------------
// 7. Converting callback → promise → async/await
// -----------------------------------------------------------
console.log("\n---- CALLBACK → PROMISE → ASYNC ----");

// Old callback-style function
function oldStyleCallback(cb) {
  setTimeout(() => cb("Callback Completed"), 400);
}

// Convert to Promise
function callbackToPromise() {
  return new Promise(resolve => {
    oldStyleCallback(result => resolve(result));
  });
}

// Use with async/await
async function useConverted() {
  const res = await callbackToPromise();
  console.log(res);
}

useConverted();


// -----------------------------------------------------------
// 8. Simulated fetch using async/await
// ------------------------------------------
