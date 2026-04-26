// // //revision - task 
// // // void type 
// // function Demo(a:string, b?:string): void{
// //     console.log(a, b);;
// // }

// // console.log(Demo("lpu"));

// // //nested function with an object inside
// // function Demo3(e:string, f:string){
// //     let Demo4:{
// //         name:string;
// //         age:number;
// //         hobby:string;
// //         college:string
// //     } = {
// //         name: "jomaina",
// //         age: 23,
// //         hobby: "dancing",
// //         college: "lpu"
// //     }

// //     console.log(Demo4);
// // }

// // console.log(Demo3("a","b"));

// // //never type
// // function Demo2(c:string, d?:string): never{
// //     throw new Error("Never function");
// // }
// // console.log(Demo2("test"));


// // //ARRAY IN TYPESCRIPT
// // //type inference with array
// // let arr=[30, 40, 40, 50]
// // let stringarr=["hello", "hi", "welcome"]
// // console.log(stringarr);
// // // stringarr.push(49);

// // let arr4=[40,true,"hello"]

// // //type annotation with array
// // let arr5:number[]=[30,50,60,60];
// // let arr6:string[]=["abc","iram","jomaina"];

// // //union typed array
// // let arr7: (number | boolean)[]=[24,true,60,false,true]
// // let arr8: (string | number)[]=[75,"jomaina","iram","tcs",92,83]
// // //allows to group multiple types
// // //provides flexibility to use multiple types of data

// // console.log(arr4);
// // console.log(arr5);
// // console.log(arr6);
// // console.log(arr7);

// // arr8.push("lpu");
// // console.log(arr8);

// // const arr9: readonly number[]=[49,93,89,90];  //creating readonly cannot push, throws error at compile time
// // arr9.push(87);
// // console.log(arr9);

// //array of object
// let arrayData:{
//     name:string;
//     age:number;
//     college:string
// }[]=[
//     {name:"jomaina", age: 23, college:"lpu"},
//     {name:"iram", age: 21, college:"lpu"},
//     {name: "unknown", age: 20, college:"lpu"},
//     {name: "unknown", age: 22, college: "lpu"}
// ];

// console.log(arrayData);

//tuple - tuple will restrict the length of an array
// let arr:[string,number,boolean]=["abc",40,true]
// // arr[3]=40;
// arr.push(40);
// console.log(arr);
// //cannot restrict the array methods on tuple - push works
// //tuple is a concept of typescript - but we dont have any tuple in js but we have tuples in typescript hence we are being able to use array methods in tuple in typescript only 

// //type alias - custom name to specific type, using type keyword
// type demo=string;
// let a:demo="hello"
// let b:demo="hi"

// type num=number;

// let c:num=59;
// let d:num=78;

//type alias with object
// type obj = {
//     name: string;
//     age?: number;
//     city?: string;
//     isQualified?: boolean;
// };

// let user1: obj={
//     name:"abc",
// };

// let user2: obj={
//     name:"jomaina",
// }

// let user3: obj={
//     name: "iram",
// }

//type alias with function
// type newArr=(number | string)[];
// let arr:newArr=[40,60,70,80,60];
// let arr2:newArr=[83,920,92,902,22,"jomaina"];

//create a type for array and create a function which accepts one parameter and returns one array

// type newArr2=number[];
// function Alias(a: newArr2, b: newArr2){
//     return a.concat(b);
// }

// console.log(Alias([10], [20]));



// type newArr3=(number | string)[];

// function UserData(c: newArr3){
//     return c;
// }

// console.log(UserData([20,30,40,50]));
// console.log(UserData([39,78,67,29]));


//type alias with function

// type fun=(a:string, b:string)=>string;

// let UserFun:fun=(a,b)=>{
//     return `${a} and ${b}`;
// }

// console.log(UserFun("hello","hi"));


// //Primitive: define a type alias username that represents a simple string

// type username=string;
// let a:username="abc@123"
// let b:username="jomaina_ahmed"

// //object: create a type alias car with two properties: brand (string) and year (number)

// type car= {
//     brand:string;
//     year:number
// };

// let carUser1:car={
//     brand:"chevrolet",
//     year:1980
// }

// let carUser2:car={
//     brand:"volkswagen",
//     year:1800
// }
// //optional property: define a profile type where bio is an optional string and id is a number

// type profile={
//     bio?:string;
//     id:number
// }

// let profileUser:profile={
//     bio:"Hello! this is jomaina",
//     id:12345667
// }

// console.log(profileUser.id);
// console.log(profileUser.bio);
// //function: create a type alias mathOp for a function that takes two numbers and returns a number

// type mathOp=(x:number, y:number)=> number;

// let UserMath:mathOp=(x,y)=>{
//     return (x+y);
// }

// console.log(UserMath(10,20));
// //array: define a type alias pricelist that represents an array of numbers

// //Interface
// type Demo={
//     name:string;
// };

// type Demo1={
//     city: string;
// };

// type Demo2 = Demo & Demo1;

// let userDemo:Demo2={
//     name:'abc',
//     city:"xyz"

// }

//interface - properties as well as methods

// interface User{
//     readonly userName: string;
//     age: number;
//     skills: string[];
//     details?:()=>{city:string; country:string};
// }

// let user1:User={
//     userName:"jomaina",
//     age:23,
//     skills:["html","css","javascript","spring"],
//     details: () =>{
//         return {city:"Punjab", country:"India"};
//     }
// };

// let user2:User={
//     userName:"iram",
//     age:21,
//     skills:["html","css","javascript"],
//     details: () =>{
//         return {city:"Punjab", country:"India"};
//     }
// };

//splitting of the interface

// interface Clg{
//     camp:string;
// }
// interface Clg{
//     fees?:number;
// }

// interface Clg{
//     stream?: string;
// }

// let Lpu:Clg={
//     camp:"punjab",
// }

// let Lpu2:Clg={
//     camp:"punjab",
//     stream:"computer science"
// }

// console.log(Lpu);
// console.log(Lpu2);


// //marker interface
// interface Marker{
//     name:string;
// }

// interface Marker{
//     age:number;
// }

// interface Marker{
//     roll:bigint;
// }

//inheritance in interface

// interface Machine{
//     price: number;
//     warranty: number;
// }

// interface Projector extends Machine{
//     brand:string;
//     resolution:string;

// }

// let abc: Projector = {
//     price: 3500,
//     warranty: 4,
//     brand:"lenovo",
//     resolution:"hd"
// }

// console.log(abc);

// //example 2
// interface Laptop{
//     brand:string,
//     price:number
// }

// interface Tablet extends Laptop{
//     display:string,
//     operatingSystem:string
// }

// let xyz: Tablet = {
//     brand:"apple",
//     price:50000,
//     display:"15 inches",
//     operatingSystem:"IOS"
// }

class Demo{
    userName: string = "abc";
    age: number;
    constructor(userName:string, age:number){
        this.userName=userName; //to initialize the property of objects
        this.age=age;
    }

    getDetails(){
        console.log("this is the class member");
    }
}

let userData =  new Demo("jomaina", 30)
console.log(userData);
console.log(userData.age);


userData.getDetails();

//how this keyword will behave with normal function and how it will behave with arrow function and why? - assignment question 

class User extends Demo{
    userCity: string;
    //interface -> interface extends
    //class -> interface implements
    //class -> class extends 
    constructor(userCity:string, userName: string, age:number){
        super(userName, age);
        this.userCity=userCity;
    }
}

let childData = new User("keralam","mark", 23);
console.log(childData);
childData.getDetails();



class IT{
    companyName:string;
    foundationDate:number;
constructor(companyName:string, foundationDate:number){
    this.companyName=companyName;
    this.foundationDate=foundationDate;
    }
}

class capgemini extends IT{
    branch: string;
    salary: number;

constructor(branch:string, salary:number){
    super(branch, salary)
    this.branch=branch;
    this.salary=salary;
    }
}


// modifiers - public - default
//           - private - inside the same class, even we cannot use inside child class 
//           - protected - parent class and derived class -(outside the class)

//Typeguard

function Demo23(a:string | number): string | number{
    if(typeof a=="string"){
        return a.toUpperCase();
    }else{
        return `not a string`;
    }
}

console.log(Demo23("jomaina"));




