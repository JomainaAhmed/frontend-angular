export{}

// console.log("hello typescript");
// console.log("this is my second statement");

// let a = 20;
// console.log(a);

// let a = "Hello"
// console.log(a);

// var a = "hello";

// // console.log(a);
// // a=30;
// console.log(a);

// // let num=50;
// // // num=100;
// // // num=null;
// // // num=undefined;
// // // num=10n;

// // let user;
// // let user:string
// // user = 20;
// // user = "Hello";
// // user = true;
// // user = null;
// // console.log(user);

// // type inference with all the primitives

// // let username ='abc';
// // let age = 30;
// // let skill = null;
// // let city = undefined;
// // let userData = Symbol("Unique");
// // let sal = 10000000n;
// // let Isqualified = false;



// // type annotation
// let username:string ='abc';
// let age:number = 30;
// let skill:null = null;
// let city:undefined = undefined;
// let userData:symbol = Symbol("Unique");
// let sal:bigint = 10000000n;
// let Isqualified:boolean = false;

// console.log(username);
// console.log(age);
// console.log(skill);
// console.log(userData);
// console.log(sal);
// console.log(Isqualified);
// console.log(city);

// console.log("I am using the watch mode");

// //function inside the typescript

// // function Demo(a, b){ //type inference will not be used, type annotation is required
// function Demo(a:number, b:number){ 
//     console.log(a+b);
// }
// Demo(20,30)
// Demo("hello","hi") //Argument of type 'string' is not assignable to parameter of type 'number'
// Demo(20) // Expected 2 arguments, but got 1

//create a function with three parameter and all the parameter should be of the string type and the last parameter should be optional

// function UserData(firstName:string, MidName?:string, Lastname?: String){
//     return `I am ${firstName}`;
// }

// console.log(UserData("virat"));

// function UserData(
//     firstName: String,
//     MidName: String,
//     Lastname: String = 'abc',
// ): String {
//     return ``;
// }
// console.log(UserData("virat", "k"));

//create a function which returns only number and which is having 3 arguments last one is optional and 2nd one should have one default value

// function Demo2(a:number, b:number=20, c?:number): number{
//     return a+b;
// }
// console.log(Demo2(10, 30));

// //create a function which returns and only boolean value which is having the 3 parameters
// function Demo3(d:boolean, e:boolean, f:boolean){
//     return d && e && f;
// }
// console.log(Demo3(true,true,true));


// Function Overloading

// function Demo3(a:number, b:number): number;
// function Demo3(a:string, b:string, c?: string): string;

// function Demo3(a:any, b:any, c?: any): any{
//     return(a+b);
// }
// Demo3(10,30);
// Demo3("hello","jomaina");
// // Demo3(10,"hello");

// console.log(Demo3("hello"," jomaina"));

//15 april

//object - inline object way
// can modify the object, cannot add new type

// let Demo:{
//     name: string;
//     age: number;
//     city?: string;
//     isMarried: boolean;
// } = {
//     name: "abc",
//     age: 24,
//     city: "xyz",
//     isMarried: true
// }

// console.log(Demo);

//small object, works with non primitive data type
// let Person:object;
// Person={
//     username:"abc"
// }

// console.log(Person);

// // not recommended way
// let Car:{
//     carname:string;
//     brand:string;
//     price?:number;
//     isavailable?:boolean
// }

// Car={
//     carname: "xyz",
//     brand: "abc",
// }

// console.log(Car);

// special datatype - 
// 1) any -

// let a:any;
// a="abc";
// a="46";
// a=true;
// a={

// }
// a=[]
// a=40;

// // console.log(a);

// console.log(a.toUpperCase()); 
// any is not secure - method mismatch - method overloading

// 2) unknown - 
// let b:unknown; //general type
// b="abc";
// b="46";
// b=true;
// b={
// }
// b=[]
// b=40;
// console.log(b.toUpperCase()); 

// if(typeof b == "string"){ //specific type (type narrowing)
//     console.log(b.toUpperCase);
// }else{
//     console.log("not a valid type");
// }

//create a fucntion which is having 3 parameters and console those parameters and make sure that function should not return anything
//3) void
// function Demo5(a:string,b?:string,c?:string): void{
//     return undefined
// }

// console.log(Demo5("lpu"));

//4) never
function Demo6(d:string): never{
    throw new Error("404 data not found so we cant reach the page")
}

Demo6("hi");









