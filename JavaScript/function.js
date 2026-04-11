// function msg(){
//     console.log("Hello");
// }

// msg()

// function NumSum(a, b){
//     console.log("Hi");
//     console.log(a+b);
// }

// NumSum(10, 20);

// console.log(NumSum(10, 20));

// function NumSum2(a, b){
//     console.log("Hi");
//     console.log(a+b);
//     return "the end"
// }
// //we need to use console.log for output to show the return statement 

// console.log(NumSum2(10,10));

// function NumSum3(a,b,c){
//     console.log(a+b+c);
// }

// NumSum3(11,12);

// function Demo(a, b, c="hey"){
//     console.log(a,b,c);
// }

// Demo("sachin","ramesh", "hey again"); // hey again is executed and not hey

// //Rest Parameter

// function Demo2(a, b, c){
//     console.log(a,b,c);
// }

// Demo2(10,20,30,40,50,60);

// //Rest of the values are packed in an array - 40, 50, 60

// // function Demo2(a, b, c, ...d){
// //     console.log(a, b, c);
// // }

// // Demo2(30, 40, 50, 60, 70, 80);

// function Demo2(a, b, c, ...d){
//     console.log(a, b, c);
//     console.log(d);
// }

// Demo2(30, 40, 50, 60, 70, 80);

// //Functions
// //Annonymous Function

// let getMessage = function(){
//     console.log("jomaina");
// }
// console.log(getMessage()); //function body - output undefined
// //Jomaina
// //undefined

// getMessage(); //Jomaina 
// //storing the function inside the variable is called as a function with expression 

// //Nested Function
// //Function inside function is called as nested function
// debugger;
// function Parent(Parentmoney){
//     function Child(ChildMoney){
//         let total = ChildMoney+Parentmoney;
//         return total;
//     }
//     return Child(40000);
// }
// console.log(Parent(50000));

// debugger;
// function Bank(BankROI){

//     function RBI(RBIROI){
//         let total1 = BankROI+RBIROI;
//         return total1;
//     }

//     function SBI(SBIROI){
//         let total2 = BankROI+SBIROI;
//         return total2;
//     }

//     // return SBI(0.7);
//     return {
//         RBI: RBI(0.7), SBI: SBI(0.3)
//     }

// }
// console.log(Bank(0.9));

// //callback function
// //function which we are passing as an argument is called callback function

// function callbackfunc(name){
//     return name;
// }

// //Higher order function
// function Higherorder(name, callback){
//     return callback(name);
// }

// console.log(Higherorder("Jomaina", callbackfunc));



// //example 2
// function callbackfunc2(message){
//     return message;
// }

// function Higherorderfunc(message, callback2){
//     return callback2(message);
// }

// console.log(Higherorderfunc("Hello from the other side!", callbackfunc2));

//Arrow Function - 2015 ES6 - Standard version of java EcmaScript6
// let arrowData = () => {
//     console.log("this is the arrow function");
// };

// arrowData();

//implicit return 
let arrowData = () => "this is the arrow function";

console.log(arrowData());

//explicit return
let arrowData2 = () => {
    return "this is the arrow function";
};

console.log(arrowData2());

//arrow function
let arrowData3 = (a, b) => a+b;
console.log(arrowData3(10, 30));
