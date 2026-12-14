'use strict';

// let value = true;
// alert(typeof value); // boolean

// value = String(value); // now value is a string "true"
// alert(typeof value); // string

// alert("18" / "9"); // 2, strings are converted to numbers


// let str = "128";
// alert(typeof str); // string

// let num = Number(str); // becomes a number 128

// alert(typeof num); // number
// alert(num / 2); // 64


// Prediction: Like "18" / "9" = 2, the strings will be converted to numbers.
// "18" + "9" will show 27 and "18" - "9" will show 9.
// Result: "18" + "9" showed 189, "18" - "9" showed 9. My first prediction was wrong.
// + has two jobs: adding numbers and joining strings. If one side is a string, it joins them.
// -, * and / only do math so they convert strings to numbers automatically.
// alert("18" + "9");
// alert("18" - "9");


//Results (my prediction in brackets):
// alert(Number(""));        //-> 0 (0, right) an empty string becomes 0
// alert(Number(" 123 "));   //-> 123 (NaN, wrong) spaces at the start and end are removed first
// alert(Number("123abc"));  //-> NaN (NaN, right) any non-number character gives NaN 
// alert(Number(null));      //-> 0 (NaN, wrong) null becomes 0 
// alert(Number(undefined)); //-> NaN (NaN, right) undefined becomes NaN 


// Results (my prediction in brackets):
// alert(Boolean(0));        //-> false (false, right) 0 is false
// alert(Boolean(1));        //-> true (true, right) 
// alert(Boolean(""));       //-> false (false, right) only an empty string  is false
// alert(Boolean("0"));      //-> true (false, wrong) "0" is a non-empty string so it is true
// alert(Boolean(" "));      //-> true (false, wrong) a space is a character so the string is not empty

