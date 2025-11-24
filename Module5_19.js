// ---------------------------------------------------------
// 1. Basic Promise
// ---------------------------------------------------------
console.log("---- BASIC PROMISE ----");

const basicPromise = new Promise((resolve, reject) => {
  let success = true;

  if (success) {
    resolve("Basic Promise resolved!");
  } else {
    reject("Basic Promise rejected!");
  }
});

basicPromise
  .then(msg => console.log(msg))
  .catch(err => console.log(err));


// ---------------------------------------------------------
// 2. Promise with timeout (async simulation)
// ---------------------------------------------------------
console.log("\n---- PROMISE WITH setTimeout ----");

function loadData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Data loaded after 1 second");
    }, 1000);
  });
}

loadData().then(msg => console.log(msg));


// ---------------------------------------------------------
// 3. Promise Chaining
// ---------------------------------------------------------
console.log("\n---- PROMISE CHAINING ----");

function step1() {
  return new Promise(resolve => {
    resolve(10);
  });
}

function step2(value) {
  return new Promise(resolve => {
    resolve(value * 2);
  });
}

function step3(value) {
  return new Promise(resolve => {
    resolve(value + 5);
  });
}

step1()
  .then(step2)
  .then(step3)
  .then(result => console.log("Chained Result:", result));


// ---------------------------------------------------------
// 4. Promise Error Handling (catch)
// ---------------------------------------------------------
console.log("\n---- PROMISE ERROR HANDLING ----");

function riskyOperation() {
  return new Promise((resolve, reject) => {
    let ok = false;
    ok ? resolve("Success!") : reject("Something went wrong!");
  });
}

riskyOperation()
  .then(msg => console.log(msg))
  .catch(err => console.log("Error:", err));


// ---------------------------------------------------------
// 5. Promise.all
// ---------------------------------------------------------
console.log("\n---- PROMISE.ALL ----");

const p1 = Promise.resolve("P1 Done");
const p2 = new Promise(resolve => setTimeout(() => resolve("P2 Done"), 500));
const p3 = Promise.resolve("P3 Done");

Promise.all([p1, p2, p3])
  .then(results => console.log("All Results:", results));


// ---------------------------------------------------------
// 6. Promise.race
// ---------------------------------------------------------
console.log("\n---- PROMISE.RACE ----");

const r1 = new Promise(resolve => setTimeout(() => resolve("R1 finished"), 1000));
const r2 = new Promise(resolve => setTimeout(() => resolve("R2 finished"), 400));

Promise.race([r1, r2])
  .then(result => console.log("Race Winner:", result));


// ---------------------------------------------------------
// 7. Promise.any
// ---------------------------------------------------------
console.log("\n---- PROMISE.ANY ----");

const a1 = Promise.reject("A1 failed");
const a2 = new Promise(resolve => setTimeout(() => resolve("A2 success"), 300));
const a3 = Promise.reject("A3 failed");

Promise.any([a1, a2, a3])
  .then(result => console.log("Any Result:", result))
  .catch(err => console.log("Any Error:", err));


// ---------------------------------------------------------
// 8. Async / Await (with Promise)
// ---------------------------------------------------------
console.log("\n---- ASYNC / AWAIT ----");

function fetchData() {
  return new Promise(resolve => {
    setTimeout(() => resolve("Async/Await Data Loaded"), 700);
  });
}

async function getData() {
  try {
    const data = await fetchData();
    console.log(data);
  } catch (error) {
    console.log("Async Error:", error);
  }
}

getData();


// ---------------------------------------------------------
// 9. Async / Await Error Handling
// ---------------------------------------------------------
console.log("\n---- ASYNC / AWAIT ERROR ----");

function failPromise() {
  return new Promise((_, reject) => {
    reject("Failed inside Promise!");
  });
}

async function handleError() {
  try {
    await failPromise();
  } catch (err) {
    console.log("Caught in async:", err);
  }
}

handleError();


// ---------------------------------------------------------
// 10. Creating a Promise Wrapper Function
// ---------------------------------------------------------
console.log("\n---- PROMISE WRAPPER FUNCTION ----");

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

delay(500).then(() => console.log("Executed after 500ms"));
