/*
Write a program to display the number and its perfect square root between two numbers. If no perfect square is found then display No numbers between the range have perfect square root.
Eg: If entered two numbers are 1 and 10. Then display
1 	=> 1
4 	=> 2
9 	=> 3
If the entered number is in order 10 and 1. Then display
9 	=> 3
4 	=> 2
1 	=> 1	     
*/


const readline = require("readline");

const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let num1;
let num2;

r1.question("Enter first number: ", a => {
    r1.question("Enter second number: ", b => {

        num1 = Number(a);   // convert to number
        num2 = Number(b);   // convert to number

        perfectSquareRoots(); // we places function call here because we need to calling the function after taking the input from the users other wise it will create undesired output.
        r1.close();
    });
});

function perfectSquareRoots() {
    let count = 0;

    if (num1 < num2) {
        for (let i = num1; i <= num2; i++) {
            if (Number.isInteger(Math.sqrt(i))) {
                console.log(`${i} => ${Math.sqrt(i)}`); // new line
                count++;
            }
        }

    }
    else if (num1 > num2) {
        for (let i = num1; i >= num2; i--) {

            if (Number.isInteger(Math.sqrt(i))) {
                console.log(`${i} => ${Math.sqrt(i)}`); // new line
                count++;
            }

        }
    }

    if (count === 0) {
        console.log("No numbers between the range have perfect square root.");
    }
}
