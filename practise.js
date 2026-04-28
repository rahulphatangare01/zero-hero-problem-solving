//  ## Move all zeros to end (without changing order)
// Input: [0,1,0,3,12]
// Output: [1,3,12,0,0]

const arr = [2, 7, 8, 11];
target = 9;
const twoSum = (arr, target) => {
  let seen = {};

  for (let i = 0; i < arr.length; i++) {
    let current = arr[i];
    let remaning = target - current;

    if (seen[remaning] !== undefined) {
      console.log(seen[remaning], current);
      return [remaning, current];
    }
    seen[current] = true;
  }
  return [];
};
twoSum(arr, target);
