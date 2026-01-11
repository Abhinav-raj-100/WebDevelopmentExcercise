// Program for sorting an array of strings as per length of strings without using any inbuilt sort methods.

// Approach by using the merge sort as a  Divide and Conqueror Algo to sort any array in efficient time complexity .

// it is a recursive approach of sorting an array in two steps 

// i.)  Divide the Array until and unless we found out the mid of the array as single element.
// ii.) merge parts to create a stored array

let strArray =  ['This', 'is', 'an' , 'example'];

let strArray2 = ["tobu","chotu","abhinav","raj","yadav","singh","pawan"];


function mergeSort(strArray)
{

    // this is the base condition as we already know that every recursive function should need to be have a base condition because we need to stop at any point of contact otherwise it will create stackoverflow condition of stack over flow of recursive call.
    if(strArray.length <=1)
    {
        return strArray;
    }

    const mid = Math.floor(strArray.length/2); // this will do that like this and provide the cell value not the floating point value with the help of Math.floor method.

    const left = mergeSort(strArray.slice(0,mid)); // this will give from 0th index  to mid -1 index ; as left part of the array.
    const right = mergeSort(strArray.slice(mid));  // this will give us from mid Index to lastIndex-1; as the right part of the array.

    return merge(left,right);
}

function merge(left,right)
{
    let resultArray = []; // this will store the array result after merging it.

    let l = 0; // this will point to the starting index of the left part of the array.
    let r =0; // this will point to the starting index of the right part of the array.


    // this is the condition which we can use as until l variable which points to left array start index
    // and r at first index of right array if any one of the pointer will cross each other at any specific time it will break the loop and now it goes for further one.
    while(l<left.length && r < right.length)
    {

        // if the left array string length is smaller or equal to right array string length it will place at first in the resultant array and we use less than or equal to provide stability in the algo as merge sort is stable in nature means if two elements having same length the first should be placed first just like before sorting means [ 'cat','dog','mouse','do'] ---> ['do','cat','dog','mouse'] this will beacuse cat and dog have same length 3 but cat comes first in actual array before sorting this is the meaning of the stability in algorithm. 
        if(left[l].length <= right[r].length)
        {
            resultArray.push(left[l]);

            // increments to point the next element after placing last one at right index according to sort.
            l++;
        }

        // same for this part also just like the above in from right part of the array.
        else{
            resultArray.push(right[r]);
            r++;
        }
    }

    // if any point of time the left array have some elements left out we need to put in the resultant array this will run when right part is finished or right array all elements was placed in right places at result array.
    while(l<left.length)
    {
        resultArray.push(left[l]);
        l++;
    }

    // and this will runs on when the left part array all places at the correct index in resultant array.
    while(r<right.length)
    {
        resultArray.push(right[r]);
        r++;
    }

    // at last return out the resultant array.
    return resultArray;
}

// this will so the output if you will run the code.
console.log(mergeSort(strArray));

console.log(mergeSort(strArray2));