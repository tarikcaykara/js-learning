// "use strict" must be at the top of script.js.
// Inside <script src="...">...</script> in HTML it is ignored because the src file is used instead.

'use strict';

// let age = prompt('how old are you', 100);
// alert(`you are ${age} years old!`); // you are 100 years old!
//
// console.log(typeof age); // "string" when OK, "object" (null) when Cancel.
//
// // Prediction: age is a string ("100") so + will join the two values as text instead of adding them.
// // The alert will show 1001.
// // Result: 1001. My prediction was right. prompt always returns a string
// // so "100" + 1 joined them as text. The number 1 was converted to a string.
// alert(age+1);

// confirm returns true (OK) or false (Cancel) so typeof isBoss is "boolean".
// Unlike prompt, Cancel does not return null.

// let isBoss = confirm("are you the boss?");
// alert(typeof isBoss);


// Task: A simple page
// My solution works. The solution also passes "" as the second argument of prompt.
// It is optional, it was needed only for old Internet Explorer, which showed "undefined" otherwise.

let userName = prompt("what is your name?");
alert(userName);
