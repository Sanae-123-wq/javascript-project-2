// ===============================
// STRING MANIPULATION FUNCTIONS
// ===============================

// Reverse a String
function reverseString(str) {
    return str.split('').reverse().join('');
}

// Count Characters
function countCharacters(str) {
    return str.length;
}

// Capitalize Words
function capitalizeWords(str) {
    return str.split(' ')
              .map(word => word.charAt(0).toUpperCase() + word.slice(1))
              .join(' ');
}

// ===============================
// ARRAY FUNCTIONS
// ===============================

// Find Maximum in an array
function findMax(arr) {
    return Math.max(...arr);
}

// Find Minimum in an array
function findMin(arr) {
    return Math.min(...arr);
}

// Sum of Array
function sumArray(arr) {
    return arr.reduce((total, num) => total + num, 0);
}

// Filter Array based on a condition function
function filterArray(arr, conditionFunc) {
    return arr.filter(conditionFunc);
}

// ===============================
// MATHEMATICAL FUNCTIONS
// ===============================

// Factorial of a number
function factorial(n) {
    if (n < 0) return undefined; // Factorial not defined for negative numbers
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

// Prime Number Check
function isPrime(n) {
    if (n <= 1) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}

// Fibonacci Sequence up to n terms
function fibonacci(n) {
    let sequence = [];
    let a = 0, b = 1;
    for (let i = 0; i < n; i++) {
        sequence.push(a);
        [a, b] = [b, a + b];
    }
    return sequence;
}

// ===============================
// EXAMPLES / TESTS
// ===============================
console.log(reverseString("hello")); // "olleh"
console.log(countCharacters("hello")); // 5
console.log(capitalizeWords("hello world")); // "Hello World"

console.log(findMax([1, 5, 3, 9])); // 9
console.log(findMin([1, 5, 3, 9])); // 1
console.log(sumArray([1, 2, 3, 4])); // 10
console.log(filterArray([1, 2, 3, 4, 5], n => n % 2 === 0)); // [2,4]

console.log(factorial(5)); // 120
console.log(isPrime(7)); // true
console.log(fibonacci(10)); // [0,1,1,2,3,5,8,13,21,34]
