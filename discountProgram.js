// Write a function to calculate the amount after discount. Pass two parameters to the function - amount and discount. And the amount obtained should be precisely two decimal points. If the discount is 5%, pass .05 in parameter.
// Eg: If amount = 87 and discount = 4.5% then amount after discount = 83.09;


function discountSystem(amount, discountPercent) {
    const discountAmount = amount * discountPercent / 100;
    const finalAmount = amount - discountAmount;
    return Math.round(finalAmount * 100) / 100;
}

console.log(discountSystem(87, 5));  

