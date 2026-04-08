/*
LeetCode 128. Longest Consecutive Sequence

Given an unsorted array of integers nums, return the length of the longest consecutive elements sequence.
You must write an algorithm that runs in O(n) time.

Example:
Input: nums = [100,4,200,1,3,2]
Output: 4

Constraints:
- 0 <= nums.length <= 10^5
- -10^9 <= nums[i] <= 10^9
*/

const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function longestConsecutive(nums) {
    let set = new Set(nums);
    let longest = 0;

    for (let num of set) {
        if (!set.has(num - 1)) {
            let current = num;
            let count = 1;

            while (set.has(current + 1)) {
                current++;
                count++;
            }

            longest = Math.max(longest, count);
        }
    }

    return longest;
}


rl.question("Enter numbers: ", (input) => {
    let arr = input.trim().split(" ").map(Number);
    console.log(longestConsecutive(arr));
    rl.close();
});