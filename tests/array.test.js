const test = require("node:test");
const assert = require("node:assert/strict");

const findMaxProfit = require("../Array/Best Time to Buy and Sell Stock.js");
const containsDuplicate = require("../Array/Contains Duplicate.js");
const maxSubArray = require("../Array/Maximum Subarray.js");
const productExceptSelf = require("../Array/Product of Array Except Self.js");
const removeDuplicates = require("../Array/Remove Duplicates from Sorted Array.js");

test("Best Time to Buy and Sell Stock", () => {
    assert.equal(findMaxProfit([7, 1, 5, 3, 6, 4]), 5);
    assert.equal(findMaxProfit([7, 6, 4, 3, 1]), 0);
    assert.equal(findMaxProfit([]), 0);
});

test("Contains Duplicate", () => {
    assert.equal(containsDuplicate([1, 2, 3, 1]), true);
    assert.equal(containsDuplicate([1, 2, 3, 4]), false);
    assert.equal(containsDuplicate([]), false);
    assert.throws(() => containsDuplicate([1, "2"]), TypeError);
});

test("Maximum Subarray", () => {
    assert.equal(maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4]), 6);
    assert.equal(maxSubArray([5, 4, -1, 7, 8]), 23);
    assert.equal(maxSubArray([-3, -1, -2]), -1);
    assert.throws(() => maxSubArray([]), RangeError);
});

test("Product of Array Except Self", () => {
    assert.deepEqual(productExceptSelf([1, 2, 3, 4]), [24, 12, 8, 6]);
    assert.deepEqual(productExceptSelf([-1, 1, 0, -3, 3]).map((n) => n + 0), [0, 0, 9, 0, 0]);
});

test("Remove Duplicates from Sorted Array", () => {
    const nums = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4];
    const k = removeDuplicates(nums);
    assert.equal(k, 5);
    assert.deepEqual(nums.slice(0, k), [0, 1, 2, 3, 4]);
    assert.equal(removeDuplicates([]), 0);
});
