'use strict';

// let x = 1;

// x = -x;
// alert(x); // -1, unary negation was applied

// let x = 1, y = 3;
// alert(y - x); //2, binary minus subtracts

// Unary + converts a value to a number, the same as Number(...).
// alert(+"3");  // 3
// alert(+"");   // 0 
// alert(+true); // 1

// alert(5 % 2); // 1, the remainder of 5 divided by 2
// alert(8 % 3); // 2, the remainder of 8 divided by 3
// alert(8 % 4); // 0, the remainder of 8 divided by 4

// alert(2 ** 2); // 2² = 4
// alert(2 ** 3); // 2³ = 8
// alert(2 ** 4); // 2⁴ = 16

// alert(9 ** (1/2));  // 3, square root of 9 
// alert(27 ** (1/3)); // 3, cube root of 27
// alert(64 ** (1/3)); // 3.9999999999999996, not 4: 1/3 can't be stored exactly
// alert(0.1 + 0.2);   // 0.30000000000000004, not 0.3: 0.1 and 0.2 can't be stored exactly

// Decimals are stored in binary with limited precision so small errors appear.
// For money, store integers (cents, or wei in Ethereum) instead of decimals. 


// let myText = "my" + "string"
// alert(myText); // mystring

// alert('1' + 2); // "12"
// alert(2 + '1'); // "21"

// alert(2 + 2 + '1'); // "41" and not "221"
// alert('1' + 2 + 2); // "122" and not "14"

// alert(6 - '2');    // 4, converts '2' to a number
// alert('6' / '2');  // 3, converts both operands to numbers


// No effect on numbers

// let x = 1;
// alert(+x);    // 1

// let y = -2;
// alert(+y);    // -2

// Converts non-numbers

// alert(+true); // 1
// alert(+"");   // 0

// let apples = "2";
// let oranges = "3";

// alert(apples + oranges); // "23", the binary plus concatenates strings

// let pineapples = "2";
// let cucumbers = "3";

// both values converted to numbers before the binary plus
// alert(+pineapples + +cucumbers); // 5

// the longer variant
// alert(Number(pineapples) + Number(cucumbers)); // 5


// let x = 2 * (2 + 1);
// alert(x); // 6

// let firstNumber = 1;
// let secondNumber = 2;
//
// let result = 3 - (firstNumber = secondNumber + 1);
//
// alert(firstNumber); // 3
// alert(result); // 0


// let a, b, c;
//
// c = 2 + 2;
// b = c;
// a = c;
//
// alert(a); // 4
// alert(b); // 4
// alert(c); // 4


// let n = 2;
// n += 5; // now n = 7 (same as n = n + 5)
// n *= 2; // now n = 14 (same as n = n * 2)
//
// alert(n); // 14

// let n = 2;
// n *= 3 + 5;
// alert(n); // 16, not 11
// n *= 3 + 5 means n = n * (3 + 5), not n = n * 3 + 5.
// *= has low precedence (2), so the right side (3 + 5 = 8) is calculated first, then n * 8 = 16.

// let counter = 2;
// counter++;      // works the same as counter = counter + 1 but is shorter
// alert(counter); // 3

// let counter = 2;
// counter--;         // works the same as counter = counter + 1 but is shorter
// alert(counter);    // 1

// let counter = 1;
// let a = ++counter; // (*)
//
// alert(a);          // 2
// alert(counter);    // 2

// let counter = 1;
// let a = counter++;
//
// alert(a);           // 1
// alert(counter);     // 2

// let counter = 0;
// counter++;
// ++counter;
//
// alert(counter);         // 2, the lines above did the same

// let counter = 0;
// alert(++counter);       // 1

// let counter = 0;
// alert(counter++);       // 0
// alert(counter);         // 1

// let counter = 4;
// alert(2 * ++counter);   // 10
// alert(counter);         // 5


// let counter = 3;         
// alert(2 * counter++);   // 6
// alert(counter);         // 4

// let a = (1 + 2, 3 + 4);
// alert(a);               // 7 (the result of 3 + 4)


// Task 1: The postfix and prefix forms
// Prediction: a = 2, b = 2, c = 2, d = 1
// Result: All my predictions were right.
// ++a (prefix) increments a first, then returns the new value (2), so c = 2.
// b++ (postfix) returns the old value (1) first, then increments b, so d = 1.
// Both a and b end up as 2.

// let a = 1, b = 1;
//
// let c = ++a;
// let d = b++;
//
// alert(a); // 2
// alert(b); // 2
// alert(c); // 2
// alert(d); // 1

// Task 2: Assignment result
// Prediction: a = 4, x = 5
// Result: Both predictions were right.
// a *= 2 changes a to 4 and also returns 4, so x = 1 + 4 = 5.

// let a = 2;
// let x = 1 + (a *= 2);
//
// alert(a); // 4
// alert(x); // 5

// Task 3: Type conversions
// Predictions are on the right of each line. 


// "" + 1 + 0    // 1
// "" - 1 + 0    // -1
// true + false  // 1
// 6 / "3"       // 2
// "2" * "3"     // 6
// 4 + 5 + "px"  // 9px
// "$" + 4 + 5   // $45
// "4" - 2       // 2
// "4px" - 2     // NaN
// "  -9  " + 5  // -4
// "  -9  " - 5  // -14
// null + 1      // NaN
// undefined + 1 // NaN
// " \t \n" - 2  // -2 

// Result: 11 of 14 right. All three wrong ones used binary +.
// "" + 1 + 0 -> "10": "" is a string, so "" + 1 = "1", then "1" + 0 = "10".
// "  -9  " + 5 -> "  -9  5": + joins strings, it doesn't convert, so the spaces stay.
//   (- converts to a number and removes spaces, that's why "  -9  " - 5 = -14.)
// null + 1 -> 1: null becomes 0 in math, so 0 + 1 = 1. (undefined becomes NaN.)


// Task 4: Fix the addition
// Prediction: The result is 12 because prompt returns strings, so "1" + "2" = "12".
// Result: Fixed by converting both values with Number() right after prompt. Now it shows 3.

// let firstNumber = Number(prompt("First Number?", 1));
// let secondNumber = Number(prompt("Second Number?", 2));
//
// alert(firstNumber + secondNumber); // 12

