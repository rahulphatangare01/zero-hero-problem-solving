// Sliding window Problem

//   ############### Problem 1. Max sum of size k ############################
// Input:
// [2,1,5,1,3,2]
// k = 3

// Output:
// 9

// let arr = [2, 1, 5, 1, 3, 2];
// let k = 3;
// const maxSum = (arr, k) => {
//   let sum = 0;

//   for (let i = 0; i < k; i++) {
//     sum += arr[i];
//   }
//   let max = sum;

//   for (let i = k; i < arr.length; i++) {
//     sum = sum - arr[i - k];
//     sum = sum + arr[i];

//     if (sum > max) {
//       max = sum;
//     }
//   }
//   return max;
// };
// console.log(maxSum(arr, k));

// -----------------------------------------------------------------------------------------------------------

// ######################### Problem 2.  First negative in window size k #####################################
// Input:
// [12,-1,-7,8,-15,30,16,28]
// k = 3

// Output:
// [-1,-1,-7,-15,-15]

// let k = 3;
// let arr = [12, -1, -7, 8, -15, 30, 16, 28];

// const firstNegative = (arr, k) => {
//   let result = [];

//   for (let i = 0; i < arr.length - k; i++) {
//     let found = 0;

//     for (let j = i; j < i + k; j++) {
//       if (arr[j] < 0) {
//         result[result.length] = arr[j];
//         found = 1;
//         break;
//       }
//     }
//     if (!found) {
//       result[result.length] = 0;
//     }
//   }
//   return result;
// };

// console.log(firstNegative(arr, k));

// --------------------------------------------------------------------------------------------------------

// ############################### Problem 3. Count subarray sum equals target
// Input:
// [1,2,3,4,5]
// target = 9

// Output:
// 2

// const arr = [1, 2, 3, 4, 5];
// const k = 9;

// const countSubArray = (arr, k) => {
//   let count = 0;

//   for (let i = 0; i < arr.length; i++) {
//     let sum = 0;

//     for (let j = i; j < arr.length; j++) {
//       sum += arr[j];

//       if (sum === k) {
//         count++;
//       }
//     }
//   }
//   return count;
// };

// console.log(countSubArray(arr, k));

// ----------------------------------------------------------------------------------------------------------------

navigator.geolocation.getCurrentPosition(
  (position) => console.log(position),
  (error) => console.error(error),
);
