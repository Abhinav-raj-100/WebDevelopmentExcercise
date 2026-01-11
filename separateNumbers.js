//Write a program to separate numbers and strings and keep it in different arrays. Numbers in double quote ("") considered as string.


// this is for the beginners as Way First -------->

let arr = ["HTML", "89", "JavaScript", 67, "34", "CSS", 5, "HTML5", "456", "PHP", 76] ;

// this is the function that we can use to separate out the numbers from the above array.

function separateNum(arr)
{
    let numbers = []; // this is empty array to separate out the above numbers from the array

    for(let ele of arr)
    {
        if(typeof(ele)==='number')
        {
            numbers.push(ele);
        }
    }
    return numbers;
}

// we are calling the function and get the output the array in the console

console.log(separateNum(arr));



// now as the way second we can use as like this ------> 
// in this we are using the filter function which is a higher order function which can accept another anyomous function and can traverse over each element and can return the array which we wants.
let ans = arr.filter(ele =>
    {
        if(typeof(ele)==='number') return ele;
    }
);

console.log(ans);
