// Objects
let obj = {
    name : "John",
    age : 21 ,
    Last_Name : "Mayor" ,
    fun: function(){
        console.log("I am a function");
    },
    arr: [10, 20, 30, 40]
}
let obj1 = {   //We can also write the key value pairs like this and the output will still remain the same
    "name" : "Bravo",
    "age" : 21 ,
    "Last name": "Mayor"
}

// console.log(obj.name);
// console.log(obj.age);
// console.log(obj["age"]);
// console.log(obj["name"]);
// console.log(obj1["Last name"]);
// console.log(obj.fun()); //This gives rise to "undefined" in the terminal 
obj.fun(); //This gives us the desired output of the function
console.log(obj.arr);

//To add a single key value pair after the creation of the object
obj.key = "item";

// Another way 
let a = "key2";
obj[a] = "item2";
// console.log(obj); //Simple way to print an object 

//Another way to do it
for(let i in obj){  //We can also use for-in loop 
    console.log(i); // For printing the keys in the obj
    // console.log(obj[i]); //For printing the corresponding values of the keys in the objects
}

// Another way to print the keys of the object 
console.log( " Another way to print keys");
for(let i of Object.keys(obj)){
    console.log(i); //For printing the keys
    console.log(obj[i]); //For printing the corresponding values of the keys in the obj
}



// For using objects inside the array 
let arr1 = [
    {Roll_no: 21, name: "Anirudh"},
    {Roll_no: 22, name: "Rishi"},
    {Roll_no: 23, name: "Sarthak"},
]

console.log("For printing the value of the arrays");
console.log(arr1);
// console.log(arr1[0]); // For printing single elements of the array

for(let i in arr1){
    // console.log(i); //This will print the index of the elements of the array
    // console.log(arr1[i]); //This will print the key-value pairs of the array
}

// using for- of loop
for(let i of arr1){
    // console.log("Printing using for-of loop"); 
    // console.log(i);
    // console.log(i.name); //This will print all the names of the array
}

// let[item1, item2] = arr1; 
let[{name}, item2, {name: name2}] = arr1; 
console.log(name); //This will print the first name of the array
// console.log(item2);
console.log(name2); //This will print the last name of the array


// Function inside function
function fun(){
    console.log("I am function known as fun");
    function fun2(){
        console.log("I am function known as fun2");
    }
}

fun();
//fun2; //We can not call this function like this or it will throw an error

// In order to call fun2 as well this is the required change that we need to make 
function fun1(){
    console.log("I am function known as fun1");
    function fun3(){
        console.log("I am function known as fun3");
    }
    fun3();
}

fun1();

//If we mention the variable before the function then both the function will take the value of it
// var = 3;
//Lexical Scope
function lex(){
    var a = 1;
    console.log("I am " + a);
    function lex2(){
        // if we take another value of a in this function, then the function will use the corresponding value
        console.log("I am " + a); // Even though variable a is not mentioned in this function still it is can be applied here as well, this is known as lexical scope
    }
    lex2()
}
lex();

//Debugger
function debug(){
    debugger;
    for (let i = 1; i <= 5; i++) {
        console.log(i);;
    }
}
// debug();

//sets
const arr = [10, 20, 30, 40, 50, 30]; //This is how we make an array
console.log(arr);
console.log(arr.length); //This will give us the length of the array


const s = new Set([10, 20, 30, 40, 50, 30]); //Repeated elements can't be stored in a set
s.add(60);
// Different data types can also be added in a set 
s.add("Hello");
console.log(s);
// console.log(s.length); //This won't give us the length of the set 

// To find the length of a set 
length = 0;
for(let element of s){
    length++;
}
console.log(length);

//Maps
var Map1 = new Map([
    [1, "one"],
    ["fName", "Mickey"],
    ["Whole Number", [0,1,2,3,4]]
]);
// console.log(Map1);
// console.log(Map1.get(1)); //Gives the corresponding values of the key-value pair

var k = Map1.keys();
for (var key of k){
    console.log(key);
}

// var map2 = new Map();
// map2.set("fName", "Mouse"); // Used to add new elemnts to the map 
// console.log(map2);

//This keyword
var obj33 = {
    fName: "John",
    age: 8,
    hello: function () {
        // console.log(fName); // This will throw and error as fName is not defined in the function
        console.log(this.fName);
        console.log(obj33.fName); //The above two statements will provide with the same output
        // console.log(this); //This will print the entire object
    }
}
console.log(obj33);
obj33.hello();
// console.log(this); // This will become a window object

function funk(){
    console.log(this);
}
funk(); //This is also create a window function
// This keyword always create a window object 

//new keyword
function help(){
    fName = "John Mayor";
    // return this;
    this.fName = fName;
}
// console.log(new help());
var hello = new help();
console.log(hello);
console.log(hello.fName);

//Constructor functions are technically regular functions
// There are two conventions though

// They are named with capital letter first 
// They should be executed with "new" operator

function User(name){
    this.name = name;
}
let person = new User("Jack");
console.log(person.name);

// Another way to write constructive functions without using the new operator 
function User2(name){
    if(!new.target){
        return new User(name);
    }
    this.name = name;
}
let person1 = new User2("Jack");
console.log(person1.name);

//Symbol
// A "symbol" represents a unique identifier
let sym = Symbol("id");
let sym1 = Symbol("id");
console.log(sym.description);
console.log(sym == sym1);

let id1 = Symbol("id");
let obj12 = {
    name: "John",
    [id1]: 1
}
console.log(obj12);
// console.log(obj.id1); //This will throw an error 
console.log(obj12[id1]);

// Another way to use symbol 
let id12 = Symbol("id");
let obj123 = {
    name: "John",
}
obj[id12]= 1;
console.log(obj123);

for(let key in obj123){
    console.log(key);
}