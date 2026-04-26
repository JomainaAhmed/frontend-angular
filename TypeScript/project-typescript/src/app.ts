console.log("this is the example of the local installation of the typescript project");


//type assertion

let abc:unknown="Hello";
// console.log(abc.length); does not work
console.log((abc as string).length);


let a:any="hello";
a=<boolean>true;
if(a){
    console.log("yes this is the boolean value");
}else{
    console.log("not a boolean value");
}
console.log(a);

// let head=document.getElementById("head") as HTMLHeadElement; //type assertion using as keyword
let head=<HTMLHeadElement>document.getElementById("head"); //type assertion using <> braces
head.style.background="yellow";

