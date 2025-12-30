
// NO 6. Create a variable score with value 75. Write code that prints "Pass" if score is 50 or above, otherwise print "Fail".

const score = 75

if (score >= 50){

    console.log("You Passed");

}else {

    console.log("You Failed");
}

//NO 7. Declare two variables a and b with values 12 and 15. Write code to check if a is greater than b and print an appropriate message.

const a = 12
const b = 15

if (a > b){

    console.log(" I am the Lowest Number");

}else if(b > a){

    console.log("I am the Highest Number");

}else{

    console.log("A is Lower than B");
}

//8. Create a variable age with value 16. Write code that checks if the person can vote (age 18 or above) and print "Can vote" or "Cannot vote".
const age = 16

if (age > 18){

    console.log("I can vote");

}else if(age < 18){

    console.log("I can not vote");

}else {

    console.log("i am under age");
}

//NO 9. Declare a variable isWeekend with value true. Write code that prints "No work today!" if it's weekend, otherwise print "Time to work!".

const isWeekend = true 

if (isWeekend === true ){

    console.log("No work today");

}else {

    console.log("Time to work");
}

//NO 10. Create a variable num with value 24. Write code to check if the number is even or odd and print the result.

let num = 24

if (num % 2 == 0){

    console.log("This is an Odd number");

}else {
    console.log("This is an Even number");
}