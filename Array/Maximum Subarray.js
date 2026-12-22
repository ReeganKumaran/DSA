/**
 * Problem: Maximum Subarray
 * Given an integer array `nums`, find the subarray with the largest sum, and return its sum.
 * 
 * Output: Integer (sum of the maximum subarray)
 * 
 * @param {number[]} nums
 * @return {number}
 */
var maxSubArray = function(nums) {
    if (!Array.isArray(nums) || nums.length === 0) {
        throw new RangeError("nums must be a non-empty array");
    }
    // Start from the first element so all-negative arrays return their
    // largest element instead of 0 (Kadane's algorithm).
    let currentSum = nums[0];
    let maxSum = nums[0];
    for (let i = 1; i < nums.length; i++) {
        currentSum = Math.max(nums[i], currentSum + nums[i]);
        maxSum = Math.max(maxSum, currentSum);
    }
    return maxSum;
};

module.exports = maxSubArray;

if (require.main === module) {
    console.log(maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4])); // 6
    console.log(maxSubArray([-3, -1, -2]));                    // -1
}
