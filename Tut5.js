// Javascript is synchronous  
// console.log("This");
// console.log("is");
// console.log("Synchronous");

// Asynchronous

console.log("This");

// // setTimeout in Js 
// setTimeout(() => {
//     console.log("Asynchronous");
// }, 3000)
// setTimeout(funk, 4000);
console.log("is");
function funk() {
    console.log("function nigga");
}

//Callback function
function fun(val){
    console.log(val);
}

function add(a, b, callback){
    let sum = a + b;
    callback(sum);
}

add(5, 10, fun);

//callback hell

// function loadingData(callback){
//     setTimeout(() =>{
//         console.log("1) Loading Data....");
//         callback();
//     }, 2000)
// }

// function collectingData(callback){
//     setTimeout(() =>{
//     console.log("2) Collecting Data....");
//     callback();
//     }, 3000)
// }

// function approvingData(){
//     setTimeout(() =>{
//     console.log("3) Approving Data....");
//     }, )
// }

// function approved(){
//     setTimeout(() =>{
//     console.log("4) Approved....");
//     }, )
// }

// //CallBack Hell
// loadingData(function(){
//     collectingData(function(){
//         approvingData();
//         approved();
//     });
// });


//Promise
function daft(task){
    return new Promise((resolve, reject)=>{
        if(task){
            resolve("Completed");
        }else{
            reject("Not completed");
        }
    })
}

let onResolve = (res)=>{
    console.log(res);
}

let onReject = (err)=>{
    console.log(err);
}

daft(true).then(onResolve).catch(onReject);
daft(false).then(onResolve).catch(onReject);

//Using promise we can solve the problem of callback hell

function loadingData(  ){
    return new Promise((resolve, reject)=>{
        setTimeout(() =>{
            console.log("Processing");
            console.log("1) Loading Data....");
            resolve();
        }, 2000)
    })
}

function collectingData(){
    return new Promise((resolve, reject)=>{
        setTimeout(() =>{
            console.log("2) Collecting Data....");
            resolve();
        }, 3000)
    })
}

function approvingData(){
    return new Promise((resolve, reject)=>{
        setTimeout(() =>{
            console.log("3) Approving Data....");
            // resolve();
            reject("Error: The requirements are not filled");
        }, )
    })
}

function approved(){
    return new Promise((resolve, reject)=>{    
        setTimeout(() =>{
            console.log("4) Approved....");
            resolve();
        }, )
    })
}

// // loadingData().then(collectingData).then(approvingData).then(approved); 
// loadingData().then(collectingData).then(approvingData).then(approved).catch((err)=>{
//     console.log(err); // Used for catching the error in the promise block
// });

//Async Await

async function Ex(){
    await loadingData();
    await collectingData();
    await approvingData();
    await approved();
}

async function Ex2(){
    await loadingData();
    await approvingData();
    await approved();
}

// Ex();
// Ex().catch((err)=>{  //with a catch block
//     console.log(err);
// })

//Another way to write
Ex2().then(collectingData()).catch((err)=>{
    console.log(err);
})