//---------------------------------------------------------------------------------------------------------------------------------------//

// ##   Date --- 1 April
// Find second largest number in array
// Input: [10, 5, 8, 20, 15]
// Output: 15

// const arr = [10, 5, 8, 20, 15];
// const findSecondLargeNo = (arr) => {
//   let max = -Infinity;
//   let second = -Infinity;

//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] > max) {
//       second = max;
//       max = arr[i];
//     } else if (arr[i] > second && arr[i] !== max) {
//       second = arr[i];
//     }
//   }
//   return second;
// };

// console.log(findSecondLargeNo(arr));
// O(n) time
// O(1) space
// ----------------------------------------------------------------------------------------------------------------------------------------//

//  ## Move all zeros to end (without changing order)
// Input: [0,1,0,3,12]
// Output: [1,3,12,0,0]

// let arr = [0, 1, 0, 3, 12];
// const moveZero = (arr) => {
//   let Index = 0;

//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] !== 0) {
//       [arr[Index], arr[i]] = [arr[i], arr[Index]];
//       Index++;
//     }
//   }
//   return arr;
// };
// console.log(moveZero(arr));

//------------------------------------------------------------------------------------------------------------------------------------------------ //

// Reverse string (no reverse method)
// Input:
// "hello"

// Output:
// "olleh"
// const str = "hello";

// const reverseString = (str) => {
//   let result = "";
//   for (let i = str.length - 1; i >= 0; i--) {
//     result += str[i];
//   }
//   return result;
// };
// console.log(reverseString(str));

//------------------------------------------------------------------------------------------------------------------------
// Count vowels
// Input:
// "javascript"

// Output:
// 3

// let str = "javascript";
// const countVowels = (str) => {
//   let count = 0;
//   let vowels = "aeiouAEIOU";

//   for (let i = 0; i < str.length; i++) {
//     for (let j = 0; j < vowels.length; j++) {
//       if (str[i] === vowels[j]) {
//         count++;
//       }
//     }
//   }
//   return count;
// };

// console.log(countVowels(str));

// -----------------------------------------------------------------------------------------------------------
// Count keys in object
// Input:
// {a:1,b:2,c:3}

// Output:
// 3

// let obj = { a: 1, b: 2, c: 3 };

// let countKeys = (obj) => {
//   let count = 0;

//   for (let key in obj) {
//     count++;
//   }
//   return count;
// };
// console.log(countKeys(obj));

// ------------------------------------------------------------------------------------------------------------

// Merge two objects (without spread)
// Input:
// {a:1} , {b:2}

// Output:
// {a:1,b:2}

// let obj1 = { a: 1 };
// let obj2 = { b: 2 };

// const mergeTwoObj = (obj1, obj2) => {
//   let result = {};

//   for (let key in obj1) {
//     result[key] = obj1[key];
//   }
//   for (let key in obj2) {
//     result[key] = obj2[key];
//   }
//   return result;
// };
// console.log(mergeTwoObj(obj1, obj2));

// -----------------------------------------------------------------------------------------
// JS OUTPUT QUESTION
// let a = 10;
// function test() {
//   console.log(a);
//   let a = 20;
// }
// test();

// Output - ReferenceError: Cannot access 'a' before initialization

// ----------------------------------------------------------------------------------------------------------------------------------

// Day 2 April
// Remove Duplicate Elements from an Array

// const arr = [1, 2, 3, 2, 4, 1];

// const removeDuplicates = (arr) => {
//   let seen = {};
//   let result = [];

//   for (let i = 0; i < arr.length; i++) {
//     if (seen[arr[i]] === undefined) {
//       seen[arr[i]] = true;
//       result[result.length] = arr[i];
//     }
//   }
//   return result;
// };
// console.log(removeDuplicates(arr));

//---------------------------------------------------------------------------------------------
// Find duplicate numbers
// Input:
// [1,2,3,2,4,1]

// Output:
// [2,1]

// const arr = [1, 2, 3, 2, 4, 1];

// const findDuplicate = (arr) => {
//   let result = [];

//   for (let i = 0; i < arr.length; i++) {
//     for (let j = i + 1; j < arr.length; j++) {
//       if (arr[i] === arr[j]) {
//         // check all ready added
//         let exists = false;
//         for (let k = 0; k < result.length; k++) {
//           if (result[k] === arr[i]) {
//             exists = true;
//             break;
//           }
//         }
//         if (!exists) {
//           result[result.length] = arr[i];
//         }
//       }
//     }
//   }
//   return result;
// };
// console.log(findDuplicate(arr));

// Second Approch

// const findDuplicate = (arr) => {
//   let seen = {};
//   let added = {};
//   let result = [];

//   for (let i = 0; i< arr.length; i++) {
//     if (seen[arr[i]] === undefined) {
//       seen[arr[i]] = true;
//     } else {
//       if (added[arr[i]] === undefined) {
//         result[result.length] = arr[i];
//         added[arr[i]] = true;
//       }
//     }
//   }
//   return result;
// };

// console.log(findDuplicate(arr));

// -------------------------------------------------------------------------------

// Rotate array right by 1
// Input:
// [1,2,3,4]

// Output:
// [4,1,2,3]
// let arr = [1, 2, 3, 4];
// const rotateRight = (arr) => {
//   let last = arr[arr.length - 1];

//   for (let i = arr.length - 1; i > 0; i--) {
//     arr[i] = arr[i - 1];
//   }
//   arr[0] = last;
//   return arr;
// };
// console.log(rotateRight(arr));

// -------------------------------------------------------------------------

// Check palindrome
// Input:
// "madam"

// Output:
// true
// const str = "madam";
// const checkPalindrome = (str) => {
//   str = str.toLowerCase();
//   let left = 0;
//   let right = str.length - 1;

//   for (let i = 0; i < str.length; i++) {
//     if (str[left] !== str[right]) {
//       return false;
//     }
//     left++;
//     right--;
//   }
//   return true;
// };

// console.log(checkPalindrome(str));

// ------------------------------------------------------------------------------------------
// Find first non-repeating character
// Input:
// "swiss"

// Output:
// w
// let str = "swiss";
// const firstUnique = (str) => {
//   for (let i = 0; i < str.length; i++) {
//     let count = 0;

//     for (let j = 0; j < str.length; j++) {
//       if (str[i] === str[j]) {
//         count++;
//       }
//     }
//     if (count === 1) {
//       return str[i];
//     }
//   }
//   return null;
// };
// console.log(firstUnique(str));

// ------------------------------------------------------------------------------------------------------------------------------------------

// Sum all values in object
// Input:
// {a:10,b:20,c:30}

// Output:
// 60

// const obj = { a: 10, b: 20, c: 30 };
// const sumObject = (obj) => {
//   let sum = 0;

//   for (let key in obj) {
//     sum += obj[key];
//   }
//   return sum;
// };
// console.log(sumObject(obj));

// --------------------------------------------------------------------------------------------------------
// Convert object to array
// Input:
// {a:1,b:2}

// Output:
// [["a",1],["b",2]]

// let obj = { a: 1, b: 2 };

// const convertObjToArr = (obj) => {
//   let result = [];

//   for (let key in obj) {
//     result[result.length] = [key, obj[key]];
//   }
//   return result;
// };
// console.log(convertObjToArr(obj));
// -------------------------------------------------------------------------------------------------------

// JS OUTPUT QUESTION
// console.log(a)

// var a = 10
// Output
// undefined

// ----------------------------------------------------------------------

// # 3 April
// Remove duplicates (keep order)
// Input:
// [1,2,2,3,1,4]

// Output:
// [1,2,3,4]
// const arr = [1, 2, 2, 3, 1, 4];
// const removeDuplicate = (arr) => {
//   let seen = {};
//   let result = [];

//   for (let i = 0; i < arr.length; i++) {
//     if (seen[arr[i]] === undefined) {
//       seen[arr[i]] = true;
//       result[result.length] = arr[i];
//     }
//   }
//   return result;
// };

// console.log(removeDuplicate(arr));
// --------------------------------------------------------------------------------------

// Find missing number (1 to n)
// Input:
// [1,2,3,5]

// Output:
// 4
// const arr = [1, 2, 3, 5];
// const findMissing = (arr) => {
//   let totalSum = 0;
//   let arrSum = 0;

//   for (let i = 1; i < arr.length + 1; i++) {
//     totalSum += i;
//   }
//   for (let j = 0; j < arr.length; j++) {
//     arrSum += j;
//   }
//   return totalSum - arrSum;
// };
// console.log(findMissing(arr));

// -------------------------------------------------------------------------------------------------------------------------

// Capitalize first letter of each word
// Input:
// "hello world"

// Output:
// "Hello World"

// const str = "hello world";
// const capitalizeWord = (str) => {
//   let result = "";
//   let capitalize = true;

//   for (let i = 0; i < str.length; i++) {
//     if (capitalize && str[i] !== " ") {
//       result += str[i].toUpperCase();
//       capitalize = false;
//     } else {
//       result += str[i];
//     }
//     if (str[i] === " ") {
//       capitalize = true;
//     }
//   }
//   return result;
// };
// console.log(capitalizeWord(str));

// -------------------------------------------------------------------------------------

// Count character frequency
// Input:
// "aabbc"

// Output:
// {a:2,b:2,c:1}

// const str = "ababc";

// const charFrequency = (str) => {
//   let obj = {};

//   for (let i = 0; i < str.length; i++) {
//     let ch = str[i];
//     if (obj[ch]) {
//       obj[ch] = obj[ch] + 1;
//     } else {
//       obj[ch] = 1;
//     }
//   }
//   return obj;
// };

// console.log(charFrequency(str));

// -------------------------------------------------------------------------------
// Deep clone object (1 level)
// Input:
// {a:1,b:2}

// Output:
// {a:1,b:2}

// const obj = { a: 1, b: 2 };
// const cloneObj = (obj) => {
//   let newObj = {};

//   for (let key in obj) {
//     newObj[key] = obj[key];
//   }
//   return newObj;
// };

// console.log(cloneObj(obj));

// --------------------------------------------------------------------------------------------

// Get keys manually
// Input:
// {a:1,b:2,c:3}

// Output:
// ["a","b","c"]

// let obj = { a: 1, b: 2, c: 3 };

// const getKeys = (obj) => {
//   let keys = [];

//   for (let key in obj) {
//     keys[keys.length] = key;
//   }
//   return keys;
// };

// console.log(getKeys(obj));

// ------------------------------------------------------------------------------------

// Date 4/4/2026
// Find intersection of two arrays
// Input:
// [1,2,3,4]
// [3,4,5,6]

// Output:
// [3,4]

// const arr1 = [1, 2, 3, 4];
// const arr2 = [3, 4, 5, 6];
// const intersection = (arr1, arr2) => {
//   let seen = {};
//   let added = {};
//   let result = [];

//   // step1 : store all value of arr1

//   for (let i = 0; i < arr1.length; i++) {
//     seen[arr1[i]] = true;
//   }
//   // step 2 : store all value of arr2
//   for (let i = 0; i < arr2.length; i++) {
//     let num = arr2[i];
//     if (seen[num] && !added[num]) {
//       result[result.length] = num;
//       added[num] = true;
//     }
//   }
//   return result;
// };
// console.log(intersection(arr1, arr2));

// -----------------------------------------------------------------------------------

// Two Sum
// Input: [2, 7, 11, 15];
// target = 9;

// Output: [2, 7];

// const arr = [2, 7, 11, 15];
// const target = 9;
// const twoSum = (arr, target) => {
//   let seen = {};

//   for (let i = 0; i < arr.length; i++) {
//     let current = arr[i];
//     let remaning = target - current;

//     if (seen[remaning] !== undefined) {
//       return [remaning, current];
//     }
//     seen[current] = true;
//   }
//   return [];
// };

// console.log(twoSum(arr, target));

// -----------------------------------------------------------------------------
// Reverse words in sentence
// Input:
// "hello world js"

// Output:
// "js world hello"

// const str = "js world hello ok";

// const reverseWord = (str) => {
//   let result = "";
//   let word = "";

//   for (let i = str.length - 1; i >= 0; i--) {
//     if (str[i] === " ") {
//       if (word !== "") {
//         result += word;
//         result += " ";
//         word = " ";
//       }
//     } else {
//       word = str[i] + word;
//     }
//   }
//   if (word !== "") {
//     result += word;
//   }
//   return result;
// };
// console.log("ht");
// console.log(reverseWord(str));

// -------------------------------------------------------------------

// Longest word in string
// Input:
// "I love javascript coding"

// Output:
// javascript

// const str = "I love javascript coding";
// const longestWord = (str) => {
//   let word = "";
//   let longest = "";

//   for (let i = 0; i < str.length; i++) {
//     if (str[i] === " ") {
//       if (word.length > longest.length) {
//         longest = word;
//       }
//       word = "";
//     } else {
//       word += str[i];
//     }
//   }
//   if (word.length > longest.length) {
//     longest = word;
//   }
//   return longest;
// };

// console.log(longestWord(str));

// -----------------------------------------------------------------------------

// Nested object sum
// Input:
// {
// a:10,
// b:{
//    c:20,
//    d:30
// }
// }

// Output:
// 60
// let obj = {
//   a: 10,
//   b: {
//     c: 20,
//     d: 30,
//   },
// };
// const nestedSum = (obj) => {
//   let sum = 0;

//   for (let key in obj) {
//     if (typeof obj[key] === "object") {
//       sum += nestedSum(obj[key]);
//     } else {
//       sum += obj[key];
//     }
//   }
//   return sum;
// };

// console.log(nestedSum(obj));

// --------------------------------------------------------------------------------------------------

// Flatten object (1 level)
// Input:
// {
// a:1,
// b:{c:2}
// }

// Output:
// {
// a:1,
// c:2
// }

// const obj = {
//   a: 1,
//   b: { c: 2 },
// };

// const flatten = (obj) => {
//   let result = {};

//   for (let key in obj) {
//     if (typeof obj[key] === "object") {
//       for (let inner in obj[key]) {
//         result[inner] = obj[key][inner];
//       }
//     } else {
//       result[key] = obj[key];
//     }
//   }
//   return result;
// };
// console.log(flatten(obj));

// -----------------------------------------------------------------------------

// DATE 5/4/2025

// Find largest subarray sum (Kadane basic version)
// Input:
// [-2,1,-3,4,-1,2,1,-5,4]

// Output:
// 6
// Explanation:
// [4,-1,2,1]
// let arr = [-2, 1, -3, 4, -1, 2, 1, -5, 4];
// const maxSubArray = (arr) => {
//   let max = arr[0];
//   let current = arr[0];

//   for (let i = 0; i < arr.length; i++) {
//     if (current + arr[i] > arr[i]) {
//       current = current + arr[i];
//     } else {
//       current = arr[i];
//     }
//     if (current > max) {
//       max = current;
//     }
//   }
//   return max;
// };
// console.log(maxSubArray(arr));

// --------------------------------------------------------------------------------------

// Product of array except self
// Input:
// [1,2,3,4]

// Output:
// [24,12,8,6]

// const arr = [1, 2, 3, 4];

// const productExceptItSelf = (arr) => {
//   let result = [];

//   for (let i = 0; i < arr.length; i++) {
//     let product = 1;

//     for (let j = 0; j < arr.length; j++) {
//       if (i !== j) {
//         product *= arr[j];
//       }
//     }
//     result[result.length] = product;
//   }
//   return result;
// };

// console.log(productExceptItSelf(arr));

// -----------------------------------------------------------------------------------

// Longest substring without repeating characters
// Input:
// "abcabcbb"

// Output:
// 3

// const str = "abcabcbb";

// const longestUnique = (str) => {
//   let max = 0;

//   for (let i = 0; i < str.length; i++) {
//     let seen = {};
//     let count = 0;

//     for (let j = 0; j < str.length; j++) {
//       if (seen[str[j]]) {
//         break;
//       }
//       seen[str[j]] = true;
//       count++;
//     }
//     if (count > max) {
//       max = count;
//     }
//   }
//   return max;
// };

// console.log(longestUnique(str));

// ----------------------------------------------------------------------------------------------------

// Check anagram
// Input:
// "listen"
// "silent"

// Output:
// true
// const str1 = "listen";
// const str2 = "silent";
// const isAnagram = (str1, str2) => {
//   if (str1.length !== str2.length) return false;
//   let freq = {};
//   for (let i = 0; i < str1.length; i++) {
//     let ch = str1[i];

//     if (freq[ch] === undefined) freq[ch] = 1;
//     else freq[ch]++;
//   }
//   for (let i = 0; i < str2.length; i++) {
//     let ch = str2[i];
//     if (freq[ch] === undefined) return false;
//     freq[ch]--;
//     if (freq[ch] < 0) return false;
//   }
//   return true;
// };
// console.log(isAnagram(str1, str2));

// -----------------------------------------------------------------------------

// Compare two objects
// Input:
// {a:1,b:2}
// {a:1,b:2}

// Output:
// true

// let obj1 = { a: 1, b: 2 };
// let obj2 = { a: 1, b: 2 };

// const compareObj = (obj1, obj2) => {
//   for (let key in obj1) {
//     if (obj1[key] !== obj2[key]) {
//       return false;
//     }
//   }
//   for (let key in obj2) {
//     if (obj2[key] !== obj1[key]) {
//       return false;
//     }
//   }
//   return true;
// };

// console.log(compareObj(obj1, obj2));

// ------------------------------------------------------------------------------------
// Date 6/4/2026
// Move negative numbers to left (order preserved)
// Input:
// [1,-2,3,-4,5]

// Output:
// [-2,-4,1,3,5]
// const arr = [1, -2, 3, -4, 5];

// const movenegative = (arr) => {
//   let result = [];

//   // negative first

//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] < 0) {
//       result[result.length] = arr[i];
//     }
//   }

//   // positives

//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] > 0) {
//       result[result.length] = arr[i];
//     }
//   }
//   return result;
// };
// console.log(movenegative(arr));

// ---------------------------------------------------------------------------------------------------------------------------------------

// Find equilibrium index

// (left sum = right sum)

// Input:
// [1,3,5,2,2]

// Output:
// 2

// index 2 → left = 4 right = 4

// const arr = [1, 3, 5, 2, 2];
// const equilibrium = (arr) => {
//   for (let i = 0; i < arr.length; i++) {
//     let left = 0;
//     let right = 0;

//     for (let j = 0; j < i; j++) {
//       left += arr[j];
//     }
//     for (let j = i + 1; j < arr.length; j++) {
//       right += arr[j];
//     }
//     if (left === right) {
//       return i;
//     }
//   }
//   return -1;
// };
// console.log(equilibrium(arr));

// -----------------------------------------------------------------------------------------------------------------

// Remove duplicate characters
// Input:
// "programming"

// Output:
// progamin

// let str = "programming";
// const removeDuplicateCha = (str) => {
//   let result = "";

//   for (let i = 0; i < str.length; i++) {
//     let exists = false;

//     for (let j = 0; j < str.length; j++) {
//       if (str[i] === result[j]) {
//         exists = true;
//         break;
//       }
//     }
//     if (!exists) {
//       result += str[i];
//     }
//   }
//   return result;
// };
// console.log(removeDuplicateCha(str));

// -----------------------------------------------------------------------------------------------------------------------

// Longest repeating character count
// Input:
// aaabbccccd

// Output:
// 4

// let str = "aaabbccccd";
// const longestRepetatingCount = (str) => {
//   let max = 0;
//   let count = 0;

//   for (let i = 0; i < str.length; i++) {
//     if (str[i] === str[i - 1]) {
//       count++;
//     } else {
//       count = 1;
//     }
//     if (count > max) {
//       max = count;
//     }
//   }
//   return max;
// };
// console.log(longestRepetatingCount(str));

// ----------------------------------------------------------
// Invert object
// Input:
// {a:1,b:2}

// Output:
// {1:"a",2:"b"}

// let obj = { a: 1, b: 2 };
// const invert = (obj) => {
//   let result = {};

//   for (let key in obj) {
//     result[obj[key]] = key;
//   }
//   return result;
// };
// console.log(invert(obj));

// -------------------------------------------------------------------------
// Group by property
// Input:
// [
// {name:"A",age:20},
// {name:"B",age:20},
// {name:"C",age:30}
// ]

// Output:
// {
// 20:[A,B],
// 30:[C]
// }

// let obj = [
//   { name: "A", age: 20 },
//   { name: "B", age: 20 },
//   { name: "C", age: 30 },
// ];

// const groupBy = (obj) => {
//   let result = {};

//   for (let i = 0; i < obj.length; i++) {
//     let age = obj[i].age;
//     if (!result[age]) {
//       result[age] = [];
//     }

//     result[age][result[age].length] = obj[i];
//   }
//   return result;
// };
// console.log(groupBy(obj));

// ----------------------------------------------------------------------------------------------------------------------

// Sort array (Bubble sort — no sort)
// Input:
// [5,3,8,4,2]

// Output:
// [2,3,4,5,8]

// const arr = [5, 3, 8, 4, 2];
// const bubbleSort = (arr) => {
//   for (let i = 0; i < arr.length; i++) {
//     for (let j = 0; j < arr.length - 1 - i; j++) {
//       if (arr[j] > arr[j + 1]) {
//         let temp = arr[j];
//         arr[j] = arr[j + 1];
//         arr[j + 1] = temp;
//       }
//     }
//   }
//   return arr;
// };
// console.log(bubbleSort(arr));

// -----------------------------------------------------------------------------------------------------------------------------
// Find maximum consecutive ones
// Input:
// [1,1,0,1,1,1]

// Output:
// 3

// let arr = [1, 1, 0, 1, 1, 1];
// const maxOne = (arr) => {
//   let max = 0;
//   let count = 0;

//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] === 1) {
//       count++;
//     } else {
//       count = 0;
//     }
//     if (count > max) {
//       max = count;
//     }
//   }
//   return max;
// };
// console.log(maxOne(arr));

// -----------------------------------------------------------------------------------------------------------
// Check string rotation
// Input:
// "abcde"
// "cdeab"

// Output:
// true

//////////////////////////////////////////////

//------------------------------------------------

// Sort Array
// let arr = [2,4,3,1,8,6,"a","z","c","y"];

// const customSort =(arr) =>{
//     let len = arr.length;

//     for(let i=0; i<arr.length; i++){
//         for(let j=0; j<len-1-i; j++){
//             let current = arr[j];
//             let next = arr[j+1];
//             let shouldSwap = false;
//             if(typeof current === 'string' && typeof next === 'number'){
//                 shouldSwap = true;
//             }else if(typeof current === 'number' && typeof next === 'number'){
//                 if(current > next) shouldSwap = true
//             }else if(typeof current === 'string' && typeof next === 'string'){
//                 if(current > next) shouldSwap = true
//             }
//             // swap element if condition is met
//             if(shouldSwap){
//                 let temp = arr[j];
//                 arr[j] = arr[j+1];
//                 arr[j+1] = temp
//             }
//         }
//     }
//     return arr
// }
// console.log(customSort(arr))
