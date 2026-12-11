// Exercise 1a: Two statements on one line, with semicolons
// Result: Two alerts showed "hello world" one after another. No errors.

// alert('hello world'); alert('hello world');

// Exercise 1b: Two statements on separate lines without semicolons
// Prediction: The code will run and show two alerts one after another, same as 1a.
// Result: Two alerts showed "hello" and "world" one after another. No errors.
// My prediction was right because JavaScript treats the line break as a semicolon (automatic semicolon insertion).

// alert('hello')
// alert('world')

// Exercise 2a: One expression split across lines inside alert() 
// Prediction: 6
// Result: 6. JavaScript did not insert semicolons here because the expression was incomplete
// (the line ended with + and the parenthesis was still open).

// alert(3+
//   1
//   +2
// )

// Exercise 2b: same expression, with + at the start of each line
// Prediction: 6
// Result: 6. No semicolon was inserted because the parenthesis was still open
// and the next line started with +, so it could continue the previous line.

//
// alert(3
//   +1
//   +2)

// Exercise 2c: parenthesis closed on the first line, + at the start of the next lines
// Prediction: The alert will show 3, because the parenthesis is closed
// and the other lines will not be included.
// Result: One alert showed 3. No errors in the console.
// TODO (answered after 2.4): Yes, the lines were included. See the follow-up below. 

// Exercise 2c follow up: store the whole expression in a variable
// Prediction: The first alert will show 3 and the second alert will show undefined
// because the lines will not be joined and result will only get the return value of alert(3).
// Result: The first alert showed 3, the second alert showed NaN. No errors.
// My prediction was wrong. Without a semicolon, the lines were joined into one expression:
// alert(3) + 1 + 2. alert(3) returned undefined, undefined + 1 + 2 gave NaN (Not a Number),
// and NaN was assigned to result. This is a silent bug: no error, but a wrong result.
// With a semicolon after alert(3), the second alert showed undefined.
// The semicolon ended the statement, so result got undefined,
// and +1 and +2 became separate statements that were evaluated and thrown away.

// let result = alert(3)
// +1
// +2
// alert(result);



// alert(3)
// +1
// +2

// Exercise 3a: alert followed by [1, 2].forEach, with a semicolon
// Prediction: (skipped, the chapter already shows the result)
// Result: Three alerts showed "hello", "1", "2" one after another. No errors.

// alert("hello");
// [1, 2].forEach(alert);

// Exercise 3b: alert followed by [1, 2].forEach, without a semicolon
// Prediction: JavaScript will insert a semicolon after alert("hello") because the parenthesis is closed
// and the statement is complete. Three alerts will show "hello", "1", "2". No errors.
// Result: Only one alert showed "hello". Then there was an error in the console:
// "Uncaught TypeError: Cannot read properties of undefined (reading '2')".
// My prediction was wrong. JavaScript did not insert a semicolon because a line starting with "["
// can continue the previous line. So the engine read both lines as one:
// alert("hello")[1, 2].forEach(alert). alert returns undefined and reading from undefined
// throws an error, so the rest of the code did not run.

/*
alert("hello")

[1, 2].forEach(alert);
*/

// Exercise 4: multiline comment
// Result: I wrapped the 3b code in /* */. No alerts showed and the console was empty,
// so the code inside the multiline comment did not run.

// Exercise 5: nested multiline comment
// Prediction: (skipped, ran the code first)
// Result: No alerts showed. Console error: "Uncaught SyntaxError: Unexpected token '*'".
// The first */ closed the comment, so the second */ was read as code.
// A SyntaxError stops the whole script before it runs, unlike the TypeError in 3b.


//
// /*
//   /*nested comment*/
//   */
// alert("after nested comment");
