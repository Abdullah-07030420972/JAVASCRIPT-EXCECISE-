

// NO 16. Create a variable character with value "A". Write code to check if it's an uppercase letter, lowercase letter, or neither (you can assume it's a single character). Print the result.

let character = "A"

if(character === "A"){

    console.log(character,"is a capital letter");

}else {

     console.log(character,"is not a capital letter");
}

// NO 17. Write code with variables age (value 25) and hasLicense (value true). A person can drive only if they are 18 or older AND have a license. Print whether they can drive or not.

let driveAge = 26

let hasLicense = true

if (driveAge >= 18 && hasLicense == true ){

    console.log("The person can drive");

}else {
    console.log("The person cannot drive");
}
