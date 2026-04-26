//Q1) Create a function type that accepts two numbers and returns a number 
type AddFunc = (a:number, b:number) => number;

//Q2) create a variable, multiply using a function type and implement it using an arrow function

let multiply2: AddFunc = (a, b) => {
    return a * b;
}

console.log(multiply2(2,3));

//Q3) create a function type that accepts a string and returns void
// Store it in a variable called printMessage

type StringFunc = (msg:string) => void

let printMessage2: StringFunc = (msg) => {
    console.log(msg);
}

//Q4) create a function add with two overload signatures:

// accepts two numbers
// accepts two strings

function Add(a:number, b:number): number;
function Add(a:string, b:string): string;

function Add(a:any, b:any): any{
    return(a+b);
}

//Q5)create an overload function print:
// accepts string
// accepts number
//it should print the value in the console

function Add2(a:number, b:number): number;
function Add2(a:string, b:string): string;

function Add2(a:any, b:any): any{
    return(a+b);
}

console.log(Add2(20,30));
console.log(Add2("hello","hi"));

// Q6) create an overload function getLength:




//Interface

// Q1) create an interface person with:
// name(string)
// age (number)
// then create one object using it

//Q2) create a variable status that only allows:

// "active" or "inactive"
// try assigning a wrong value and observe the error

// Q3) create an interface car with:
//brand
//model
//then create two car objects

//Q4)create an interface user:
//name
//role -> only "admin" or "user"
//create one object

//Q5) create an interface button:

//text
//type -> "primary" or "secondary"

//Q6)create an interface order:
//id
//status -> "pending" or "completed"




type AddFunction = (a: number, b: number) => number;

let add: AddFunction = (x, y) => {
    return x + y;
};

type MultiplyFunction = (a: number, b: number) => number;

let multiply: MultiplyFunction = (a, b) => a * b;

type PrintMessage = (msg: string) => void;

let printMessage: PrintMessage = (msg) => {
    console.log(msg);
};

function addValues(a: number, b: number): number;
function addValues(a: string, b: string): string;

function addValues(a: any, b: any): any {
    return a + b;
}

// Usage
addValues(10, 20);
addValues("Hello ", "World");

function print(value: string): void;
function print(value: number): void;

function print(value: any): void {
    console.log(value);
}

// Usage
print("TypeScript");
print(100);

interface Person {
    name: string;
    age: number;
}

let person1: Person = {
    name: "John",
    age: 25
};

let status2: "active" | "inactive";

status2 = "active";   // valid
status2 = "inactive"; // valid
// status = "pending"; // error

interface Car {
    brand: string;
    model: string;
}

let car1: Car = {
    brand: "Toyota",
    model: "Camry"
};

let car2: Car = {
    brand: "Honda",
    model: "Civic"
};

interface User {
    name: string;
}

let user1: User = {
    name: "Alice"
};

