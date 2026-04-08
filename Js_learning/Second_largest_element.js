/*
Write a JS function that accepts an array of numbers as an argument, where each number is given as a string and returns the second maximum value from the input array. If there is no second maximum return -1.

Here are some examples:
1. For array ["3", "-2"] should return "-2"
2. For array ["5", "5", "4", "2"] should return "4"
3. For array ["4", "4", "4"] should return "-1" (duplicates are not considered as the second max)
4. For [] (empty array) should return "-1".
5. For ["-214748364801","-214748364802"] should return "-214748364802".

Restrictions:
1. Time complexity should be O(n).
2. You are not allowed to change the array.
3. Maximum length of a single element can be 1024 digits.
*/
const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Simple compare function
function isGreater(a, b) {
    if (a === b) return false;

    // different signs
    if (a[0] === '-' && b[0] !== '-') return false;
    if (a[0] !== '-' && b[0] === '-') return true;

    let neg = a[0] === '-';

    if (neg) {
        a = a.slice(1);
        b = b.slice(1);
    }

    // compare length
    if (a.length !== b.length) {
        return neg ? a.length < b.length : a.length > b.length;
    }

    // compare directly
    return neg ? a < b : a > b;
}

function secondMax(arr) {
    let max = null;
    let second = null;

    for (let i = 0; i < arr.length; i++) {
        let num = arr[i];

        if (max === null || isGreater(num, max)) {
            if (num !== max) {
                second = max;
            }
            max = num;
        } else if (num !== max && (second === null || isGreater(num, second))) {
            second = num;
        }
    }

    if (second === null) return "-1";
    return second;
}

rl.question("Enter numbers: ", (input) => {
    let arr = input.trim().split(" ");
    console.log(secondMax(arr));
    rl.close();
});