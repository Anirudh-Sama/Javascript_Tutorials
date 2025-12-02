// Functions
function add(a, b) {
    console.log(a+b);
}

add(6,8);

// Another way of writing a function
function add1(a, b, c){
    return a+b+c;
}

let addition = add1(1, 2, 3);
console.log(addition);


// Anonymous function
let fun = function(){
    console.log("Hello");
}
fun();

// arrow functions
let a = (a, b)=>{
    return a+b;
}

console.log(a(2, 3));
let b = (a, c) => console.log(a + c);  //Another way to write arrow functions in one line
b(7, 8);