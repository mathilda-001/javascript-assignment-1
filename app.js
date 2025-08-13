//question 1a
 console.log("God is great" .toUpperCase ());
 //question1b
 let string = "42"
 let number = parseInt (string);
 console.log(number);
 //question 1c
 let fruits = []
 fruits.push("apple");
 fruits.push("cherry");
 console.log(fruits);

 let removedfruits =fruits.pop ();
 console.log(fruits);
 console.log(removedfruits);


 //question 2 
 let greeting ="Hello";
 console.log(typeof  greeting);

 //2b
 let myAge = 25;
 console.log( typeof  myAge);

//2c
let isStudent = true ||false;
console.log(typeof isStudent)


//question 3
let number1 =10;
let number2 = 3;
//addition
let addition = number1 + number2;
console.log("addition =", addition);
//subtraction
let subtraction = number1 - number2;
console.log("subtraction =", subtraction)

//division
let division = number1 / number2;
console.log("division=", division)

//comparisonOPERATOR
let isGreaterOrEqual = number1 >number2;
console.log("is number1 Greater than or Equal to number2=", isGreaterOrEqual);

//using logical operator
let isAdmin = true;
let isSubscriber = false;
let hasAccess = isAdmin && isSubscriber;
console.log("hasAccess=", hasAccess);


//using OR operator
hasAccess = isAdmin || isSubscriber;
console.log("hasAccess=", hasAccess);

//question 4
let heightInMeters = 120;
let  centimeter = 100 * heightInMeters;
console.log(centimeter);

//question 5
const birthYear = 1990;
const currentYear = 2025;
let age = birthYear - currentYear;
console.log( "age = ", age);

//question 6

let firstName = "Gladys";
let lastName = "Mathilda";
let fullName = ` ${firstName} ${lastName}`; 
console.log("fullName =", fullName);


//question 7
let score1 = 85;
let score2 = 90;
let score3 =78;
let averageScore = (score1 + score2 + score3)/3;
console.log("averageScore", averageScore);
console.log("averageScore" + averageScore, averageScore + averageScore)

//question 8
let totalMinutes =100;
let hours = Math.floor (totalMinutes/ 60);
let remainingMinutes = totalMinutes % 60;
console.log(` ${hours} hour and ${remainingMinutes}`);




//question 10 
let purchaseAmount = 120;
let discountPercentage= purchaseAmount > 100 ? 0.10: 0.05;
let discount = purchaseAmount * discountPercentage;
let discountedPrice = purchaseAmount-discount;
console.log(` original price: ${purchaseAmount}`);
console.log(` discount : $ {discountPercentage * 100} % `);
console.log(` discounted price : ${discountedPrice}`);


//question 11


