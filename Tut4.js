//Proto
var obj = {
    fName : "John",
} 

var obj2 = {
    lName : "Smith",
} 

obj2.__proto__ = obj;
console.log(obj2);

//Another way to use proto
obj3 = Object.create(obj);
obj3.lname = "Mayor";
console.log(obj3.fName);

// prototype
function Person(name, age){
    // let person = Object.create(obj);
    let person = Object.create(Person.prototype);
    person.name = name;
    person.age = age;
    return person;
}

var obj = {greet(){
    console.log(`Hello ${this.name}`);
}}


let user = new Person("John", 8);
console.log(user);
// user.greet();
console.log(Person.prototype);
console.log(Person.prototype.toString);

Person.prototype.greet1 = function() {
    console.log(`Hello ${this.name}`);
}
let user2 = new Person("John", 8);
console.log(user2);
user.greet1();

// Class in Javascript
class Person2{
    constructor(name, age){
        this.name = name;
        this.age = age;
    }
    // Instead of writing the whole Person.prototype, we can write it like this 
    greet2(){
        console.log(`Hello ${this.name}`);
    }
}

let user3 = new Person2("John Mayor", 12);
console.log(user3);
user3.greet2();