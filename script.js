//declare three variable salary, bonus, tax
let salary = 50000;
let bonus = 10;
let tax = 5;

//i dry run before using the function 
// //we calculate the bonus amount after bonus amount
// let bonusAmount = salary * 10 / 100; //50000 * 10/100
// console.log(bonusAmount); //5000 is bonus amount

// //slary after bonus additing with bonus
// let salaryAfterBonus = bonusAmount + salary;
// console.log(salaryAfterBonus); 55000 is salaryafter adding bonus

// //salary after deducting tax 5% 
// let taxAmount = salaryAfterBonus * 5 / 100; 5% tax on totalSalary
// console.log(taxAmount); //tax amount on salaryafterbonus , 55000 * 5 /100 = 2750

// //and net salary in hand
// let netSalary = salaryAfterBonus - taxAmount;
// console.log(netSalary); //and decuting from totalsalary - tax = 52,250

function calculateSalary() {
    let bonusAmount = salary * bonus / 100; //50000 *10 /100 =5000 
    let salaryAfterBonus = salary + bonusAmount; //= 50000+ 5000 =55000

    return salaryAfterBonus;
}
let totalSalary = calculateSalary();//55000


function calculateTax(totalSalary) {
    return totalSalary * tax / 100; //55000 * 5 /100 = 2750
}
let taxAmount = calculateTax(totalSalary); //2750 tax amount

function calculateNetSalary(totalSalary, taxAmount) { //paramter uses
    return totalSalary - taxAmount; //return 55000 - 2750
}
let netSalary = calculateNetSalary(totalSalary, taxAmount); //

console.log(totalSalary);
console.log(taxAmount);
console.log(netSalary);




