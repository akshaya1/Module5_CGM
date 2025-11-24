// ---------------------------------------
// 1. Basic Arrow Function
// ---------------------------------------
const add = (a, b) => {
  return a + b;
};
console.log("Basic:", add(5, 3));


// ---------------------------------------
// 2. Implicit Return
// ---------------------------------------
const addFast = (a, b) => a + b;
console.log("Implicit Return:", addFast(10, 20));


// ---------------------------------------
// 3. One Parameter (no parentheses needed)
// ---------------------------------------
const square = x => x * x;
console.log("Square:", square(6));


// ---------------------------------------
// 4. No Parameters
// ---------------------------------------
const greet = () => "Hello!";
console.log("Greet:", greet());


// ---------------------------------------
// 5. Returning an Object
// ---------------------------------------
const getUser = () => ({
  name: "Akshaya",
  age: 25
});
console.log("Object Return:", getUser());


// ---------------------------------------
// 6. Arrow Functions in Array Methods
// ---------------------------------------
const nums = [1, 2, 3, 4];

// map()
const doubled = nums.map(n => n * 2);
console.log("Doubled:", doubled);

// filter()
const filtered = nums.filter(n => n > 2);
console.log("Filtered:", filtered);

// reduce()
const sum = nums.reduce((total, n) => total + n, 0);
console.log("Sum:", sum);


// ---------------------------------------
// 7. Arrow Function & 'this' Binding
// ---------------------------------------
const obj = {
  value: 42,
  show() {
    setTimeout(() => {
      console.log("Arrow this:", this.value); 
    }, 500);
  }
};
obj.show();


// ---------------------------------------
// 8. Arrow Function as Callback
// ---------------------------------------
function processNumbers(arr, callback) {
  return callback(arr);
}

const result = processNumbers(nums, arr => arr.map(n => n + 1));
console.log("Callback:", result);


// ---------------------------------------
// 9. Arrow Function in Promise
// ---------------------------------------
const fetchData = () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Data Loaded"), 700);
  });
};

fetchData().then(msg => console.log("Promise:", msg));


// ---------------------------------------
// 10. Arrow Function in Async/Await
// ---------------------------------------
const getAsyncValue = async () => {
  const value = await fetchData();
  return value;
};

getAsyncValue().then(v => console.log("Async:", v));
