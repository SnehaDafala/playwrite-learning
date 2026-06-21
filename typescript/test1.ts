let a:number= 10;
a=20;
console.log(a);

//typescript---->javascript--->execution

//compile = tsc
//execute= tsx

//npx tsc test.ts
//mpx tsx test.ts

//let b: any = 10;
//b = "vaibhav";
//b = false
//console.log(b);

function add(a: number, b:number): number{
    let c:number = a+b;
    return c;

}
console.log(add(10,20))

interface Student{
    name: string;
    age?: number;

}
let student: Student={
    "name" :"Sneha"
}