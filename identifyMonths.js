// Program for getting the greatest and smallest date from the given array of dates and check month. If it's the first two month then show a date like this "23 Feb 2021 - Year’s Start month”(example) or if it’s the last 2 month then like this "16 Nov 2021 - Year’s End month”(example) else like this "14 Aug 2021 - Year’s Mid month”.

// the given array of dates we need to do task on this.
const Dates1 = [
  "05-03-2018",
  "22-07-2021",
  "14-11-2019",
  "01-01-2020",
  "30-09-2017"
];

// now first we need to reverse the date format from dd-mm-yyyy to yyyy-mm-dd to compare the dates easily.
// below is one of the array element example how we are first splitting and reversing it.


// to make it simple as for beginner as me i have used a constant array for month names as it not takes only O(1) space as space complexity.
const Months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
];


// this is the main function or working module that do the task 


const checkDates = function (Dates) {
    // we are converting the date format from dd-mm-yyyy to yyyy-mm-dd for all the array elements.
    let newDates = Dates.map((date) => {
        return date.trim().split("-").reverse().join("-");
    });


    // after converting the date format we know that if the iso or date in yy-mm--dd it automatically compare itself as javascript rule or system prefrence.
    

    // we are taking the two variables 
    // first for the smallest one ans second as greatest one and by default intially we put the first value of the Dates.
    let smallestDate = newDates[0];
    let greatestDate = newDates[0];


    // now comparing each and every element from 1th index with smallest and greatest we find out the largest one and smallest one dates respectively.
    for (let i = 1; i < newDates.length; i++) {
        // console.log(newDates[i]);
        if (newDates[i] < smallestDate) {
            smallestDate = newDates[i];
        } else if (newDates[i] > greatestDate) {
            greatestDate = newDates[i];
        }
    }


    // now we know that we have as string in yy-mm-dd format and we need to change that in that Date object with the 
    // help of new keyword and after that we have a method that call getMonth() to get the month from the Date object and it will give out from 0th to 11th as js follow 0 as jan and 11 as dec 0 based indexing.

    let monthOfSmallestDate = new Date(smallestDate).getMonth();

    let monthOfGreatestDate = new Date(greatestDate).getMonth();


    // we get the smallest and largest month based on that we can make condition's that which months falls in the // middle of the month and first two and last two months as condition given below using conditional statements .. //

    if (monthOfSmallestDate > 1 && monthOfSmallestDate < 10) {
        console.log(
            ` "${new Date(smallestDate).toISOString().split("T")[0].split("-").reverse().join("-")} - Year's Mid month"(${monthOfSmallestDate + 1}
        means ${Months[monthOfSmallestDate]} which neither comes in year's first 2 months nor year's last 2 months)`
        );
    }
    else if(monthOfSmallestDate>9){
        console.log(
            ` "${new Date(smallestDate).toISOString().split("T")[0].split("-").reverse().join("-")} - Year's Last month"(${monthOfSmallestDate + 1}
        means ${Months[monthOfSmallestDate]} which comes in year's last 2 months)`
        );
    }
    else{
         console.log(
            ` "${new Date(smallestDate).toISOString().split("T")[0].split("-").reverse().join("-")} - Year's Last month"(${monthOfSmallestDate + 1}
        means ${Months[monthOfSmallestDate]} which comes in year's first 2 months)`
        );
    }


    if (monthOfGreatestDate > 1 && monthOfGreatestDate < 10) {
        console.log(
            ` "${new Date(greatestDate).toISOString().split("T")[0].split("-").reverse().join("-")} - Year's Mid month"(${monthOfSmallestDate + 1}
        means ${Months[monthOfGreatestDate]} which neither comes in year's first 2 months nor year's last 2 months)`
        );
    }
    else if(monthOfGreatestDate>9){
        console.log(
            ` "${new Date(greatestDate).toISOString().split("T")[0].split("-").reverse().join("-")} - Year's Last month"(${monthOfGreatestDate + 1}
        means ${Months[monthOfGreatestDate]} which comes in year's last 2 months)`
        );
    }
    else{
         console.log(
            ` "${new Date(greatestDate).toISOString().split("T")[0].split("-").reverse().join("-")} - Year's Last month"(${monthOfGreatestDate + 1}
        means ${Months[monthOfGreatestDate]} which comes in year's first 2 months)`
        );
    }
};


// calling function here and passing the Dates array.
checkDates(Dates1);
