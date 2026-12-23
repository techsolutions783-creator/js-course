
// 1. String Concatenation
const name = "wisam";
const repo = 50;

// Joining strings and variables
console.log(name + repo + " value");

// 2. String Interpolation (Template Literals)
// Used to insert variables inside a string using ${}
console.log(`Hello my name is ${name} and I have ${repo} repositories.`);


// 3. String Object
const username = new String("wisam");

// Access a character using its index position
console.log(username[0]);

// 4. length
// Returns the total number of characters in a string
console.log(username.length);

// 5. toUpperCase()
// Converts all characters into uppercase letters
console.log(username.toUpperCase());

// 6. toLowerCase()
// Converts all characters into lowercase letters
console.log(username.toLowerCase());

// 7. charAt()
// Returns the character at a specific index position
console.log(username.charAt(2));

// 8. indexOf()
// Returns the index position of a character or substring
// Returns -1 if the character is not found
console.log(username.indexOf("s"));

// 9. substring()
// Extracts characters between two index positions
const user = username.substring(0, 2);
console.log(user);

// 10. slice()
// Extracts a part of a string and supports negative indexes
const anotherString = username.slice(-4, 4);
console.log(anotherString);

// 11. trim()
// Removes whitespace from the beginning and end of a string
const newStringOne = "   wisam    ";
console.log(newStringOne);
console.log(newStringOne.trim());

// 12. replace()
// Replaces a specified part of a string with another value
const url = "https://techsolutions.com/techsolutions%20";
console.log(url.replace("%20", "-"));

// 13. includes()
// Checks whether a string contains a specific value
// Returns true or false
console.log(url.includes("techsolutions"));

// 14. split()
// Splits a string into an array based on a separator
const exampleString = "wisam-developer-karachi";
console.log(exampleString.split("-"));

