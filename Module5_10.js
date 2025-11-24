let numbers = [25, 5, 100, 40, 1];

// Sorting numbers (ascending)
let sortedAsc = numbers.slice().sort(function(a, b) {
    return a - b;
});

// Sorting numbers (descending)
let sortedDesc = numbers.slice().sort(function(a, b) {
    return b - a;
});

// Reversing the original array
let reversedArray = numbers.slice().reverse();

console.log("Original Array:", numbers);
console.log("Sorted Ascending:", sortedAsc);
console.log("Sorted Descending:", sortedDesc);
console.log("Reversed Array:", reversedArray);
