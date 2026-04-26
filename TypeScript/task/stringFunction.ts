//create a function which returns only String and having 3 parameters and use default parameter as well as optional parameter

function StrFunc(a:string, b:string="hello", c?:string): string{
    return (a+b);
}

console.log(StrFunc("hello"," Jomaina"));

//create a function which can overload multiple functions

function func1(d:number, e:number, f:number): number;
function func1(d:string, e:string, f:string): string;

function func1(d:any, e:any, f:any): any{
    return (d+e+f);
}

console.log(func1(20,30,40));
console.log(func1("iram ","jomaina ","paglus"));