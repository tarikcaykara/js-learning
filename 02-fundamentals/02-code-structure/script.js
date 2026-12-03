// Exercise 1a: Two statements on one line, with semicolons
// Result: Two alerts showed "hello world" one after another. No errors.

// alert('hello world'); alert('hello world');

// Exercise 1b: Two statements on seperate lines without semicolons
// Prediction: The code will run and show two alerts one after another, same as 1a.
// Result: Two alerts showed "hello" and "world" one after another. No errors.
// My prediction was right because JavaScript treats the line break as a semicolon (automatic semicolon insertion).

//   alert('hello')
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
// TODO: Check again after 2.4 Variables. Were the lines really not included? 

// alert(3)
// +1
// +2
