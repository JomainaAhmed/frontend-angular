// let num=10;
// if(num == 0){
//     console.log("number is zero");
// }else if(num > 0){
//     console.log("number is positive");
// }else(num < 0){
//     console.log("number is positive");
// }


let marks="50";

switch(marks){
    case (marks < 35): {
        console.log("fail");
        break;
    }
    case (marks > 35): {
        console.log("pass");
        break;
    }
    case (marks > 70): {
        console.log("distinction");
        break;
    }
    case (marks > 80): {
        console.log("first class");
        break;
    }
    case (marks > 90):{
        console.log("topped");
        break;
    }
    default: {
        console.log("not matching");
        break;
    }
}

let age = 18;

switch(age){
    case (age > 18): {
        console.log("adult");
    }
    case (age < 18): {
        console.log("bacche ho");
    }
    default: {
        console.log("not matching");
    }
}

