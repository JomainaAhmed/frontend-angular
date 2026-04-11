//create a function to print welcome message, return welcome message

function welcome(){
    console.log("Welcome!");
}

welcome();

//return welcome message

function welcome1(){
    return "Welcome again!";
}

console.log(welcome1);

//Q2) Create an annonymous function & store inside a variable and it should return table of one particular number

let table = function(num) {
    for (let i = 1; i <= 10; i++) {
        console.log(num + " x " + i + " = " + (num * i));
    }
};

table(5);

// Q3) Create one nested function
// Grand Parent
// parent
// child
// grand child
// & pass value to each other

function grandParent(a) {
    function parent(b) {
        function child(c) {
            function grandChild(d) {
                return a + b + c + d;
            }
            return grandChild("GrandChild");
        }
        return child("Child");
    }
    return parent("Parent");
}
console.log(grandParent("GrandParent"));

// Q4) Create one function Higher Order Function adn callback function and perform some operation

// function 

// 5.create an arrow function which return multiplication of two numbers.

// 6.create a function which compares two values and return same value.

// 7.Create a function which returns the number is odd or even.

// Callback function
function add(a, b) {
    return a + b;
}

// Higher Order Function
function calculate(a, b, callback) {
    return callback(a, b);
}

// Usage
console.log(calculate(5, 3, add)); // 8

const multiply = (a, b) => a * b;

console.log(multiply(4, 5)); // 20

function compareValues(a, b) {
    if (a === b) {
        return "Both values are same";
    } else {
        return "Values are different";
    }
}

console.log(compareValues(10, 10)); // Both values are same

function checkOddEven(num) {
    if (num % 2 === 0) {
        return "Even";
    } else {
        return "Odd";
    }
}

console.log(checkOddEven(7)); // Odd

