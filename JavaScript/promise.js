// let promise = new Promise((resolve, reject) => {
//     let isMarried = false;

//     if (isMarried) {
//         resolve("congrats");
//     } else {
//         reject("too bad");
//     }
// });

// console.log(promise);

// promise
//     .then((data) => {
//         console.log("Resolved:", data);
//     })
//     .catch((error) => {
//         console.log("Rejected:", error);
//     })
//     .finally(() => {
//         console.log("Promise is settled");
//     });

// //create one promise - 200 OK, 404 not found, 201 passed

// let apiCall = new Promise((resolve, reject) => {
//     let status = 200;

//     if (status === 200) {
//         resolve("200 OK - Request Successful");
//     } else if (status === 201) {
//         resolve("201 Created - Data Added Successfully");
//     } else if (status === 404) {
//         reject("404 Not Found - Resource Missing");
//     } else {
//         reject("Unknown Error");
//     }
// });

// apiCall
//     .then((data) => {
//         console.log("Success:", data);
//     })
//     .catch((error) => {
//         console.log("Error:", error);
//     })
//     .finally(() => {
//         console.log("Request Completed");
//     });

// // fetch - used to make requests, fetch data from API endpoints

// let data = fetch("https://fakestoreapi.com/products/categories")
//     .then(response => response.json())   // convert to JSON
//     .then(result => {
//         console.log(result);             // actual data
//         return result;                   // optional (for further chaining)
//     })
//     .catch(error => {
//         console.log(error);
//     });

// // This will still log a Promise (not actual data)
// console.log(data);

// async function getData() {
//         let data = await fetch("https://fakestoreapiserver.reactbd.org/api/users");

//         let newData = await data.json(); //converts json to js object -> returns a promise so we use await

//         // console.log(newData);
//         // console.log(data[1].id);

//         newData.data.forEach((ele) => {
//             console.log(ele.name);

//             document.writeln(ele.name)
//     });

// }

// getData();

// async function getData2(){
//     let data2 = await fetch("https://fakestoreapiserver.reactbd.org/api/users")

//     let newData2 = await data.json();

//     newData2.data.forEach((ele) => {
//         console.log(ele.name);

//         document.writeln(ele.name);
//     })

// }

function func(){
    const username = "jomaina";
    console.log(username);

}

console.log(func());

function func2(){
    const username = "jomaina";
    let city = "kolkata";
    var country = "India";

    console.log(username);
    console.log(city);
    console.log(country);
}

func2();
console.log(func2());

function hey(){
    var name="abc";
}

let abc = "abc";

function demo(){
    city (abc)
}
demo();


//SCOPE - global scope
let name = "Jomaina";

function greet() {
    console.log(name); // accessible
}

greet();
console.log(name); // accessible

//function scope
function test() {
    let age = 22;
    console.log(age); // accessible here
}

test();
console.log(age);

//block scope
if (true) {
    let x = 10;
    const y = 20;
}

console.log(x);
console.log(y);

//var is function scope



    
