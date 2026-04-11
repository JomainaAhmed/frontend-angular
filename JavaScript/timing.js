//timing function

// console.log("hi");

// setTimeout((a,b)=>{ //once after 5sec 
//     console.log(a+b);
//     console.log("how are you");
// }, 5000, 30, 40)

// console.log("hello");

//create a timer function which executes only once i.e after 5 secs which takes two argument to perform mathematical operation
// setTimeout((a,b) =>{
//     console.log(a-b);
//     console.log(a+b);
//     console.log(a/b);
//     console.log(a%b);
// }, 10000, 40, 4)

// alert("Hello, world!"); // alert message

// let name = prompt("Enter something: ")  //user input
// document.writeln(name)

const a = setInterval((a,b)=>{
    console.log(a+b);
    console.log("how are you");
}, 5000, 30, 40)

clearInterval(a);