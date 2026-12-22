/**
 * Problem: Remove Duplicates from Sorted Array
 * Given an integer array `nums` sorted in non-decreasing order, remove the duplicates in-place
 * such that each unique element appears only once. The relative order of the elements should be kept the same.
 * Return the number of unique elements `k`; the first `k` elements of `nums` must hold the unique values.
 *
 * Output: Integer (number of unique elements)
 *
 * @param {number[]} nums
 * @return {number}
 */
var removeDuplicates = function(nums) {
    if (nums.length === 0) return 0;
    // Two pointers: `index` is the slot for the next unique value.
    // Because the array is sorted, a value is new iff it differs from the last unique one.
    let index = 1;
    for (let a = 1; a < nums.length; a++) {
        if (nums[a] !== nums[index - 1]) {
            nums[index] = nums[a];
            index++;
        }
    }
    return index;
};

module.exports = removeDuplicates;

if (require.main === module) {
    console.log(removeDuplicates([1, 1, 2]));                       // 2
    console.log(removeDuplicates([0, 0, 1, 1, 1, 2, 2, 3, 3, 4]));  // 5
}
