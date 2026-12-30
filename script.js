
// Given number
let n = 153;

// 1. Sum of first n natural numbers
let sum = 0;

for (let i = 1; i <= n; i++) {
    sum += i;
}

console.log("Sum of first " + n + " numbers: " + sum);


// 2. Multiplication table of n
console.log("\nMultiplication table of " + n + ":");

for (let i = 1; i <= 10; i++) {
    console.log(n + " x " + i + " = " + (n * i));
}


// 3. Check whether n is prime
let isPrime = true;

if (n <= 1) {
    isPrime = false;
} else {
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) {
            isPrime = false;
            break;
        }
    }
}

if (isPrime) {
    console.log(n + " is a Prime number");
} else {
    console.log(n + " is not a Prime number");
}


// 4. Print all factors of n

let factors = [];

for (let i = 1; i <= n; i++) {
    if (n % i === 0) {
        factors.push(i);
    }
}

console.log("Factors of " + n + ": " + factors.join(", "));


// 5. Sum of all digits
let temp = n;
let digitSum = 0;

while (temp > 0) {
    let digit = temp % 10;
    digitSum += digit;
    temp = Math.floor(temp / 10);
}

console.log("Sum of digits of " + n + ": " + digitSum);


// 6. Check whether n is an Armstrong number
let armstrongTemp = n;
let armstrongSum = 0;
let digitCount = String(n).length;

while (armstrongTemp > 0) {
    let digit = armstrongTemp % 10;
    armstrongSum += Math.pow(digit, digitCount);
    armstrongTemp = Math.floor(armstrongTemp / 10);
}

if (armstrongSum === n) {
    console.log(n + " is an Armstrong number");
} else {
    console.log(n + " is not an Armstrong number");
}
