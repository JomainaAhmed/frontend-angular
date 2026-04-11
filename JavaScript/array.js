// // // let arr=[1,2,3,4,5]
// // // console.log(arr);

// // // let arr2=new Array(1,2,3,4,5,6)
// // // console.log(arr2);

// // // let arr3=['virat', 'rohit', 'Mahi', 'Suresh']
// // // console.log(arr3);

// // // let JituArray=["HR", 11, true, null, undefined]
// // // console.log(JituArray);

// // // JituArray[5]="end";
// // // console.log(JituArray);

// // // console.log(Array.isArray(JituArray)); //true or false
// // // console.log(JituArray.push(10)); //pushed 10
// // // console.log(JituArray); // 10 is pushed in the array


// // let arr5 = ["a", "b", "c"];
// // console.log(arr5[0]);
// // console.log(arr5[2]);

// // let a = [1, 2, 3]; //array literal
// // console.log(a);

// // let b = new Array(1, 2, 3); //constructor
// // console.log(b);

// // let c = new Array(5); //creates an empty string

// //Methods of Array

// //push()
// //pop()
// //shift()
// //unshift()
// //splice()
// //reverse()
// //Join()


// let d = [23, 30, 40, 50, 60]
// console.log(d);

// d.push(20,30)
// console.log(d);

// let removed = d.pop()
// console.log(d);
// console.log(removed);

// let removed2 = d.shift();
// console.log(d); 
// console.log(removed2); 

// let added = d.unshift(15);
// console.log(d);
// console.log(added); //added stores the length


// //Reverse the string using methods
// let a = 'Welcome' //String to array conversion
// let split1 = a.split("");
// console.log(split1);

// console.log(split1.reverse()); //reverse the array

// console.log(split1.toString()); //array to string

// //use for of function to iterate an array and find the maximum digit
// let array1 = [10, 20, 30, 40, 50];
// function maxInteger(array1){
    
//     let max = array1[0];

//     for(let int of array1){
//         if(int > max){
//             max = int;
//         }
        
//     }

//     return max;
// }

// console.log(maxInteger(array1));


// //take an array and create a new odd and even arrays
// let array2 = [10, 20, 30, 40, 50, 60];

// function oddEvenInt(array2){

//     let even = [];
//     let odd = [];

//     for(let num of array2){
//         if(num % 2 === 0){
//             even.push(num);
//         } else {
//             odd.push(num);
//         }
//     }

//     return { even, odd };
// }

// console.log(oddEvenInt(array2));

// // console.log(oddEvenInt(array2));

// oddEvenInt(array2);

// let data = [20, 30, 40, 50, 60]
// let arr = data.forEach((ele, index, array) => {
//     console.log(ele);
//     console.log(index);
//     console.log(array);

//     return ele;
// });
// console.log(arr);


// //map - iterate over every element - if condition is satisfied it returns the element else it returns undefined
// let newarr = data.map((ele, index) => {

//     if(index % 2 == 0){
//         console.log("element is even");
//     }

//     // console.log(index);
//     // return ele * 3;

// });

// console.log(newarr);

// let data2 = [20, 30, 40, 50]
// let FinalPriceOfProduct = data.map((ele) => {
//     return ele + 20;
// });

// console.log(FinalPriceOfProduct);


// //fiter()
// let data3 = [5, 10, 15, 20];

// let result = arr.filter(function(num, index){
//     return index % 2 === 0;
// });

// console.log(result);

//reduce()

let data4 = [20, 30, 40, 50] //140

let SumOfArray = data4.reduce((acc, ele) => {
    return acc + ele;
},0);
console.log(SumOfArray);

