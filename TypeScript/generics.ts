// //Generics allows us to add a placeholder and for that placeholder we can pass the type.

// function Demo(a:string):string{
//     return a;
// }

// console.log("hello");

// //generics with function
// function user<T>(a:T): T{
//     return a;
// }

// let UserData=<string>user("hello");
// let UserData2=<number>user(20);
// let UserData3=<boolean>user(true);
// let UserData4=<null>user(null);
// let UserData5=<string>user("hello");

// function Person<T, L>(name: T, age: L): [T, L] {
//     return [name, age];
// }

// let p1 = Person<string, number>("hello", 33);
// console.log(p1);

//create the function with generics type which is having 3 parameter and all the parameter are of type generic only and console all the parameter
// function task<T, L, S>(name: T, age: L, roll: S): [T, L, S]{
//     return [name, age, roll];
// }

// let p2 = task<string, number, number>("jomaina", 23, 12216474);
// console.log(p2);


// //generics with interface

// interface User<T>{
//     userName:T,
//     age:number,
//     gender:string;
// }

// let user1:User<string>={
//     userName:"jomaina",
//     age: 22,
//     gender:"female",

// }

// let user2:User<Number>={
//     userName: 11,
//     age: 22,
//     gender:"female",

// }

// //create the multiple type with the help of generics in interface and pass the type to the property, some of the property
// //must be optional and property should be const, we cannot modify the property.

// interface Student<T, S, L, M>{
//     username:T,
//     age?:S,
//     hasPassedExam:L,
//     marks:M
// }

// let stu1:Student<String, Number, Boolean, Number>={
//     username:"jomaina",
//     hasPassedExam:true,
//     marks: 49
// }

// let stu2:Student<String, Number, Boolean, Number>={
//     username:"iram",
//     age:22,
//     hasPassedExam:true,
//     marks: 60
// }

// console.log(stu1);
// console.log(stu2);

//creating 2 interfaces and the second one extends the first interface


// interface Student1<T, S>{
//     username:T,
//     age:S,
// }

// interface Student2<T, S, L, M> extends Student1<T, S>{
//     hasPassedExam:L,
//     marks:M
// }

// let s1: Student2<string, number, boolean, number> = {
//     username: "Jomaina",
//     age: 23,
//     hasPassedExam: true,
//     marks: 95
// }

//generics with class

// class Laptop<T>{
//     model: T;
//     constructor(model: T){
//         this.model=model;
//     }
// }
// let lapModel=new Laptop<string>("abc");
// console.log(lapModel);

//create the class with generics type and try to use multiple type for the generic placeholder

// class College<C, T, L>{
//     name: C;
//     city: T;
//     country: L;
//     constructor(name: C, city: T, country: L){
//         this.name=name;
//         this.city=city;
//         this.country=country;
//     }
// }

// let CollegeDet=new College<string, string, string>("lpu", "punjab", "india");
// console.log(CollegeDet);

//Arrow function takes the this from the global scope, so when the property or the attributes of the object is not defined there obv its defined in the local scope for eg: details.name();
// then it does not refer to the object but outside the object scope
