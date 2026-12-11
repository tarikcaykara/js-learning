// let message = "hello";
// message = 123456;
//
// alert(message);

// alert(1 / 0); // Infinity
// alert(Infinity);

// alert("not a number" / 2); // NaN, such division is erroneous

// alert(NaN + 1); // NaN
// alert(3 * NaN); // NaN
// alert("not a number" / 2 - 1); // NaN


// NaN is sticky but NaN ** 0 is 1 because any number to the power of 0 is 1.
// alert(NaN ** 0);

// Both lines show 9007199254740992. Numbers above 2^53 - 1 can't be stored exactly
// so 9007199254740993 is silently rounded to the nearest number that can be stored.
// No error but a wrong result (precision error).
// console.log(9007199254740991 + 1);
// console.log(9007199254740991 + 2);

// Prediction: The result will be 9007199254740993 because BigInt can store large integers exactly.
// Result: 9007199254740993n. My prediction was right. BigInt stored the exact value.

// console.log(9007199254740991n + 2n);

// Prediction: The result will be rounded to the nearest number, like the old behavior (9007199254740992).
// Result: TypeError: "Cannot mix BigInt and other types, use explicit conversions".
// My prediction was wrong. JavaScript does not mix BigInt and number silently.
// It throws an error instead of losing precision so the conversion must be explicit (2n).

// console.log(9007199254740991n + 2);


// let str = "hello tarik";
// let str2 = 'single quotes are ok too';
// let phrase = `can embed another ${str}`;
//
// console.log(str);
// console.log(str2);
// console.log(phrase);

// let userName = "tarik";
//
// // embed a variable
// alert(`hello, ${userName}!`); // hello, tarik!
//
// // embed an expression
// alert(`the result is: ${1 + 2}`); // the result is: 3

// Double quotes do not embed variables: the alert showed "hello, ${userName}!" as plain text.
// Only backticks can embed variables and expressions with ${...}. 
// alert("hello, ${userName}!");

// let isGreater = 4 > 1;
//
// alert(isGreater); // true (the comparison result is "yes")


// null and undefined are both their own types.
// undefined: the value was not assigned yet (usually set by JavaScript).
// null: the value is intentionally empty (set by the programmer).
// Assigning undefined by hand works but null is the right way to empty a value.

// let firstAge = null;
// alert(firstAge);
//
// let secondAge;
// alert(secondAge);
//
// let thirdAge = 100;
// thirdAge = undefined;
//
// alert(thirdAge);

// typeof null is "object": an old bug from the first version of JavaScript.
// null is its own type but the bug was kept for compatibility.
// typeof alert is "function": alert is a function (a piece of code we can call with ()).
// Functions are actually a special kind of object but typeof treats them separately. 

// console.log(typeof 0); //number
// console.log(typeof 10n); // bigint
// console.log(typeof "hello"); // string
// console.log(typeof true); // boolean
// console.log(typeof undefined); // undefined
// console.log(typeof null); // object
// console.log(typeof alert); // function


// alert is a function but calling it returns undefined.
// console.log(typeof alert("hi")); // "undefined" 


// Task: String quotes
// Prediction 1: It will not show the name, I expect it to show nothing after "hello".
// Prediction 2: It will show "hello userName", because "userName" is a string in quotes.
// Prediction 3: It will show "hello tarik".

// Result 1: "hello 1". My prediction was wrong. ${...} can contain any expression, not only variables.
// 1 is an expression too, so its value (1) was embedded.
// Result 2: "hello userName". My prediction was right. "userName" is a string, not the variable.
// Result 3: "hello tarik". My prediction was right. userName is the variable, so its value was embedded.


// let userName = "tarik";
//
// alert(`hello ${1}`);
// alert(`hello ${"userName"}`);
// alert(`hello ${userName}`);
