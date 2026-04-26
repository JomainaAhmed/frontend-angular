"use strict";
//create a function which returns only String and having 3 parameters and use default parameter as well as optional parameter
function StrFunc(a, b = "hello", c) {
    return (a + b);
}
console.log(StrFunc("hello", " Jomaina"));
function func1(d, e, f) {
    return (d + e + f);
}
console.log(func1(20, 30, 40));
console.log(func1("iram ", "jomaina ", "paglus"));
