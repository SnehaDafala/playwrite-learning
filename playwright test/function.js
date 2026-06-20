//function add(a, b){
//let c = a + b
//return c;
//}
//let d = add(10, 100)
//console.log(d);

//let sum= function add(a, b){
//let c = a + b
//return c;
//}
//let t=sum 
//let d = t(10, 100)
//console.log(d);

function printNameWithHash(value){
    console.log("######, value, ######")

}

function printNameWithdot(value){
    console.log("......, value , ......")

}
function add(a, b, printFunct){
    let c = a+ b;
    printFunct(c);

    //add(23, 89, printNameWithHash)
    //add(100, 200,printNameWithdot)

}