/**
 * Problem: Contains Duplicate
 * Given an integer array `nums`, return `true` if any value appears at least twice in the array,
 * and return `false` if every element is distinct.
 * 
 * Output: Boolean (`true` if duplicate exists, `false` otherwise)
 * 
 * @param {number[]} nums
 * @return {boolean}
 */
var containsDuplicate = function(nums) {
    if (!Array.isArray(nums)) throw new TypeError("nums must be an array");
    const seen = new Set();
    for (let i = 0; i < nums.length; i++) {
        if (typeof nums[i] !== "number") {
            throw new TypeError(`nums[${i}] (${JSON.stringify(nums[i])}) is not a number`);
        }
        if (seen.has(nums[i])) return true;
        seen.add(nums[i]);
    }
    return false;
};

module.exports = containsDuplicate;

if (require.main === module) {
    console.log(containsDuplicate([1, 2, 4, 5, 6, 1])); // true
    console.log(containsDuplicate([1, 2, 3, 4]));       // false
}
