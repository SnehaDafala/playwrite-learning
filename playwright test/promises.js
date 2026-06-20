//function printMyName() {
   // console.log("sneha shinde");
//}

//setTimeout(printMyName, 5000);
//SETTIMOUT====
//let promise1 = new Promise((a, b)=>{
   // a("im resolve");

//});

//promise1.then((msg)=>{
   // console.log("inside the: +msg")

//}).catch ((msg)=>{
   // console.log("inside catch :" +msg);

//})

function click(locator) {
    let promise1 = new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("clicking on " + locator);
        }, 5000);
    });

    return promise1;
}

function fill(locator, textToFill) {
    let promise1 = new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("filling " + textToFill + " into " + locator);
        }, 1000);
    });

    return promise1;
}

click("sign in link")
    .then((msg) => {
        console.log(msg);
        return fill("username", "user1");
    })
    .then((msg) => {
        console.log(msg);
        return fill("password", "pass1");
    })
    .then((msg) => {
        console.log(msg);
        return click("signin button");
    })
    .then((msg) => {
        console.log(msg);
    })
    .catch((msg) => {
        console.log(msg);
        return click("signin link");
    });

    function click(locator){

    // ❌ WRONG
    // let promise1 = new Promise{(resolve, reject)=>{

    // ✅ CORRECT
    let promise1 = new Promise((resolve, reject) => {

        setTimeout(() => {
            resolve("clicking on" + locator);

        }, 5000);
    });

    return promise1;
}


// ❌ EXTRA } was present here in your code
// }


// ---------------- FILL FUNCTION ----------------

function fill(locator, textToFill){

    // ❌ WRONG
    // let promise1 = new Promise(resolve, reject) =>{

    // ✅ CORRECT
    let promise1 = new Promise((resolve, reject) => {

        // ❌ WRONG
        // }, 1000);

        // ✅ CORRECT
        setTimeout(() => {
            resolve("filling " + textToFill + " into " + locator);
        }, 1000);

    });

    return promise1;
}


// ❌ You had extra brackets here
// }}
// }


// ---------------- PROMISE CHAIN ----------------

// ❌ WRONG
// click("sign in link").then({msg}=>){

// ✅ CORRECT
click("sign in link").then((msg) => {

    console.log(msg);

    // ❌ WRONG
    // return fill("username, "user1");

    // ✅ CORRECT
    return fill("username", "user1");

}).then((msg) => {

    console.log(msg);

    // ❌ WRONG
    // return fill("paswprd", "paas1")

    // ✅ CORRECT
    return fill("password", "pass1");

})


// ❌ WRONG
// .then(msg)=>{

// ✅ CORRECT
.then((msg) => {

    console.log(msg);

    return click("signin button");

})


// ❌ WRONG
// }).catch(msg)=>{

// ✅ CORRECT
.catch((msg) => {

    console.log(msg);

    return click("signin link");

});