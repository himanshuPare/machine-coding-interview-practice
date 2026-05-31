// // 704. Binary Search

// var search = function (nums, target) {
//   let l = 0,
//     r = nums.length,
//     mid;

//   while (l < r) {
//     mid = parseInt((l + r) / 2);
//     if (nums[mid] > target) {
//       r = mid - 1;
//     } else if (nums[mid] < target) {
//       l = mid + 1;
//     } else {
//       return mid;
//     }
//   }
//   return -1;
// };

// const nums = [-1, 0, 3, 5, 9, 12],
//   target = 9;
// // const nums = [-1, 0, 3, 5, 9, 12],
// //   target = 2;

// console.log(search(nums, target));

// 189. Rotate Array

// brute force

// var rotate = function (nums, k) {
//   let n = nums.length - 1;
//   for (let i = 0; i < k; i++) {
//     let tem = nums.pop();
//     nums.unshift(tem);
//   }
// };

// optimized way

// var rotate = function (nums, k) {
//   k = k % nums.length;

//   const revers = (start, end) => {
//     while (start < end) {
//       [nums[start], nums[end]] = [nums[end], nums[start]];
//     }
//   };

//   revers(0, nums.length - 1);
//   revers(0, k - 1);
//   revers(k, nums.length - 1);
// };
// const nums = [1, 2, 3, 4, 5, 6, 7],
//   k = 3;
// rotate(nums, k);
// console.log(nums);

// // 238. Product of Array Except Self

// var productExceptSelf = function (nums) {
//   const n = nums.length;
//   const result = Array(n).fill(1);
//   let resultant = 1;

//   for (let i = 0; i < n; i++) {
//     resultant = resultant * (i  ? nums[i - 1] : 1);

//     result[i] = resultant;
//   }
//   resultant = 1;
//   for (let i = n - 1; i >= 0; i--) {
//     resultant = resultant * (i < n-1  ? nums[i + 1] : 1);

//     result[i] = result[i] * resultant;
//   }

//   return result;
// };
// console.log(productExceptSelf([1,2,3,4]));
// console.log(productExceptSelf([-1,1,0,-3,3]));

// var twoSum = function (nums, target) {
//   let map = new Map();
//   for (let i = 0; i < nums.length; i++) {
//     if (!map.has(target - nums[i])) {
//       map.set(nums[i], i);
//     } else {
//       return [i, map.get(target - nums[i])];
//     }
//   }
// };

// console.log(twoSum([2, 7, 11, 15], 9));
// console.log(twoSum([3, 2, 3], 6));
// console.log(twoSum([3, 3], 6));

// function maxSubArray1(nums) {
//   let currentSum = nums[0];
//   let maxSum = nums[0];

//   for (let i = 1; i < nums.length; i++) {
//     currentSum = Math.max(nums[i], currentSum + nums[i]);
//     maxSum = Math.max(maxSum, currentSum);
//   }

//   return maxSum;
// }

// console.log(maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4]));
// console.log(maxSubArray([5, 4, -1, 7, 8]));
// console.log(maxSubArray([1]));

// function lengthOfLongestSubstring(s) {
//   let charSet = new Set();
//   let left = 0,
//     maxLen = 0;

//   for (let right = 0; right < s.length; right++) {
//     while (charSet.has(s[right])) {
//       charSet.delete(s[left]);
//       left++;
//     }
//     charSet.add(s[right]);
//     maxLen = Math.max(maxLen, right - left + 1);
//   }

//   return maxLen;
// }

// console.log(lengthOfLongestSubstring('abcabcbb'));
// console.log(lengthOfLongestSubstring('bbbbb'));
// console.log(lengthOfLongestSubstring('pwwkew'));

// var groupAnagrams = function (strs) {
//   const alphaConstant = Array(26).fill(0);
//   const anagramMap = new Map();

//   for (let str of strs) {
//     alphaConstant.fill(0);
//     for (let char of str) {
//       let i = char.toLowerCase().charCodeAt() - 97;
//       alphaConstant[i] = parseInt(alphaConstant[i]) + 1;
//     }
//     let code = alphaConstant.join('#');
//     console.log(code, str);
//     if (!anagramMap.has(code)) {
//       anagramMap.set(code, [str]);
//     } else {
//       const arr = anagramMap.get(code);
//       arr.push(str);
//       anagramMap.set(code, arr);
//     }
//   }

//   const result = [];
//   for (let value of anagramMap.values()) {
//     result.push(value);
//   }

//   return result;
// };

// console.log(groupAnagrams(['eat', 'tea', 'tan', 'ate', 'nat', 'bat']));
// console.log(groupAnagrams(['bbbbb']));
// console.log(groupAnagrams(['bdddddddddd', 'bbbbbbbbbbc']));

var merge = function (intervals) {
  let l = 0,
    i = 0,
    r = 1,
    result = [];

  return result;
};

console.log(
  merge([
    [1, 3],
    [2, 6],
    [8, 10],
    [15, 18],
  ])
);
console.log(
  merge([
    [1, 4],
    [4, 5],
  ])
);
