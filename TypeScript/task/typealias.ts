
// Primitive: Username as string
type Username = string;

let user1: Username = "jomaina";


// Object: Car with brand and year
type Car = {
    brand: string;
    year: number;
};

let car1: Car = {
    brand: "Toyota",
    year: 2022
};


// Optional Property: Profile
type Profile = {
    bio?: string;
    id: number;
};

let profile1: Profile = {
    id: 101
};

let profile2: Profile = {
    bio: "Hello there!",
    id: 102
};


// Function: MathOp (takes 2 numbers → returns number)
type MathOp = (a: number, b: number) => number;

let add: MathOp = (x, y) => x + y;
let multiply: MathOp = (x, y) => x * y;


// Array: PriceList (array of numbers)
type PriceList = number[];

let prices: PriceList = [100, 200, 300, 400];


// Usage examples (optional for testing)
console.log(user1);
console.log(car1);
console.log(profile1);
console.log(add(5, 3));
console.log(multiply(4, 2));
console.log(prices);