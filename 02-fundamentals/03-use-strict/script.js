// Exercise 1: Assigning to an undeclared variable without strict mode.
// Prediction: The code will run and the alert will show 5. No errors.
// Result: The alert showed 5. No errors. My prediction was right.

// x = 5;
// alert(x);

// Exercise 2: The same code with "use strict"
// Prediction: The code will not run and there will be an error in the console.
// Result: No alert showed. Console error: "Uncaught ReferenceError: x is not defined".
// My prediction was right. Without strict mode, JavaScript silently created x.
// With strict mode, using an undeclared variable throws an error.

// "use strict";
//
// x = 5;
// alert(x);

// Exercise 3: "use strict" moved below the code
// Prediction: (skipped, ran the code first)
// Result: The alert showed 5. No errors. Strict mode did not turn on
// because "use strict" only works at the top of the script.

// x = 5;
// alert(x);
// "use strict";

