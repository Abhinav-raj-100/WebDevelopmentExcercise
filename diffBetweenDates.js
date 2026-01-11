//Write a program for getting the difference between two given dates in days. 
Date1 = "05-01-2020";

Date2 = "20-07-2019";

// above are the two given dates and we need to get the difference of among them and then calculate in number of days as the resultant answer as output ----->


// first of all we need to make them in dd-mm-yy to yy-mm-dd format as we need to change the each variable from string to Date Object.

const changeDateFormat = function (date) {
    return new Date(date.trim().split("-").reverse().join("-"));
}

// here we are separatly passing the all the variable and then change them into Date Object as we need to perform some Date specific operations.
const d1 = changeDateFormat(Date1);

const d2 = changeDateFormat(Date2);


// as we know after explictly converting the string as date to Date Object we can now directly compare them two perform mathematical operation firstly check which date is greatest among two of that dates and afterwards we perform or find the difference between them in milliseconds and then divide milliseconds from 24 hours 60 minutes and 60 seconds and along with 1000 miliseconds in one second to get the numbers of Days difference among the two dates;

if (d2 > d1) {
    const diffInMs = Math.abs(d2.getTime() - d1.getTime());

    const diffInDays = diffInMs / (1000 * 60 * 60 * 24);
    console.log(`${diffInDays} Days`);
}
else {
    const diffInMs = Math.abs(d1.getTime() - d2.getTime());

    const diffInDays = diffInMs / (1000 * 60 * 60 * 24);
    console.log(`${diffInDays} Days`);
}






