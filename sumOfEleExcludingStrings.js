//Write a program to calculate the sum of numeric elements of an array. Exclude elements which are not numbers. Numbers in double quote ("") considered as string.

// First or Newbie Way to do this----->

let arr = ["5", 5, 2, 0, "0", 56, 10, 1];

function sumOfNum(arr) {
  // this is the variable which is used to accumulate the sum or total of all the integers value.
  let sum = 0;
  for (let ele of arr) {
    if (typeof ele === "number") {
      sum += ele;
    }
  }
  return sum;
}

// print the sum of the numbers in the array by calling out the function inside the console.log() function
console.log(sumOfNum(arr));

// Second Way to  do that things is just like below ------>

// in this approach we are using two high order function

// i -> filter fucntion is that return true on condition match here condition is typeof element if number then return true as
// in separate array.

// ii -> after getting out all the numbers from the array it will go head with the reduce method and then reduce() accepts another function as we know that reduce function accept another function and having two basic parameter first the accumulator where the total sum is stored and after that the second one the reference that will gets all the elements of the array and then add up all the things and last ,  0 is put because we are storing the default value in accumulator as 0 and the whole accumulate
// value will store in the ans.
let ans = arr
  .filter((ele) => typeof ele === "number")
  .reduce((acc, ele) => (acc = acc + ele), 0);

console.log(ans);

// example no 2 -->

let arr2 = [4, "Sohan", "Mohan", 5, "Ram", "6"];

let ans2 = arr2
  .filter((ele) => {
    return typeof ele === "number";
  })
  .reduce((accumulator, ele) => {
    return (accumulator += ele);
  }, 0);

console.log(ans2);
