// Write a loop program to display the number pattern in the following order.
// 1 						1
// 2  4					1	2	1
// 3  6   9		or	1	2	3	2	1	
// 4  8  12 16			1	2	1
// 5 10 15 20 25		    1


for (let i = 1; i <= 5; i++) {
    for (let j = 1; j <= i; j++) {
        process.stdout.write(`${i * j} `);
    }
    console.log();
}

// the number of rows upto which the pattern needed to be printed.
const num = 3;

// uper part of the pattern upto i =3 if num =3;
for (let i = 1; i <= num; i++) {
    let space = num - i;  //  this is for printing the space for num -1 number of rows.
    // this is the loop that is uses to print the actual spaces until the spaces became the zeros.
    while (space) {
        process.stdout.write("  ");
        space--;
    }

    // this is uses to print the right side of the pattern.
    for (let j = 1; j <= i; j++) {
        process.stdout.write(`${j} `);
    }

    // this is uses to print the left side of the pattern.
    for (let k = i - 1; k >= 1; k--) {
        process.stdout.write(`${k} `);
    }
    console.log();

    // the upper part of the loop is uses to print when upto i==num;
}

// lower part then after i>num this part of the loop comes into the role to print the rest of the patterns.
for (let i = num - 1; i >= 0; i--) {
    let space = num - i;

    while (space) {
        process.stdout.write("  ");
        space--;
    }

    for (let j = 1; j < i + 1; j++) {
        process.stdout.write(`${j} `);
    }

    for(let j =i-1;j>=1;j--)
    {
        process.stdout.write(`${j} `);
    }

    console.log();
}

