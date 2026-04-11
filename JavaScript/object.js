// //object in js

// let MohansData={
//     name:"mohan",
//     age:21,
//     isMarried:false,
//     skills:['HTML', 'CSS', 'JS']
// };
// console.log(MohansData.skills); //objectName.key

// //constructor way
// let khansData = new Object({
//     name: "khan",
//     age:22,
//     city: "kerela",
//     skills: ['HTML', 'CSS', 'JS']
// });

// //addition 
// khansData.gender="male";
// console.log(khansData);

// //deletion
// delete khansData.isMarried;
// console.log(khansData);

//inner and outer object
// let Person={
//     name:"Jomaina",
//     age:"23",
//     country:"India",

//     address:{
//         pincode:"700019",
//         city:"Kolkata",
//     }
// };

// console.log(Person);
// // console.log(Person.name);
// // console.log(Person.age);
// // console.log(Person.country);
// // console.log(Person.address);
// // console.log(Person.address.pincode);

// //spread operator - ...
// let data = [20, 30, 50, 68, 48]
// console.log(...data);

// let newArr = [...data, 4, 4, 32];
// console.log(newArr);

// //spread parameter
// let copy = { ...Person };
// console.log(copy);

// let userData = [
//     {id: 101, name: "abc@123"},
//     {id: 102, name: "abc@123"},
//     {id: 103, name: "abc@123"},
//     {id: 104, name: "abc@123"},
//     {id: 105, name: "abc@123"}
// ];

// userData.forEach((user) => { console.log(user.id, user.name);})

//Object Methods
// let jomaina={
//     name: 'jomaina',
//     age: '23',
//     city: 'Kolkata'
// };

// console.log(Object.keys(jomaina));
// console.log(Object.values(jomaina));
// console.log(Object.entries(jomaina));

// //seal
// jomaina.ratings=3.5;
// console.log(Object.seal(jomaina));
// //cannot delete or add the new values but you can modify the existing data
// jomaina.age = 25;
// console.log(jomaina);
// console.log(Object.isSealed(jomaina));

// let abida={
//     name: 'abida',
//     age: '23',
//     city: 'Kolkata'
// };

// // console.log(abida);
// // abida.profession = 'professor';
// // console.log(Object.seal(abida));
// // console.log(abida);
// // console.log(Object.isSealed(abida));

// //freeze - does not allow to make changes in the existing data also
// console.log(abida);
// abida.profession = 'professor';
// console.log(Object.freeze(abida));
// abida.city = 'luckhnow';
// console.log(abida);
// console.log(Object.isFrozen(abida));

//1)seal 2)isSealed 3) freeze 4) isFrozen



//JSON - THE STANDARD FOR DATA INTERCHANGE

//Normal object to Json object ----- stringify
//Json Object to Normal Objedt ----- parse
//JSON is a text format used to store and exchange data

// //json to normal object
// let jomaina =  `{"name":"jomaina", "age":21, "city":"Kolkata"}`;
// console.log(JSON.parse(jomaina));

// //normal object to json
// let jomaina2 = { name: 'jomaina', age: 21, city: 'Kolkata' }
// console.log(JSON.stringify(jomaina2));


//Destructuring - for object and array
//array destructuring
let arr=["red", "green", "yellow", "crimson"];
let [red, green, yeollow, crimson]=[...arr]

console.log(green);
console.log(red);


//object destructuring
let obj={
    name: "rohit",
    age: "21",
    city: "Andhra",
}

const {name,age,city} = {...obj};
console.log(`my name is ${name} and I am ${age} years old and I am from ${city}`);






