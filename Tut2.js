//Arrays
let name = ["John", "Jane", "Cena"];
console.log(name);
console.log(name.length);
let name1 = ["John", 1, true, null];
name1.push("Cena"); //To add the selected name in the end
name1.unshift("Cena"); //To add the selected name in the beginning
name1.splice(1, 1, "John Doe");
console.log(name1);


let num = [10, 20, 35, 19, 25, 60];
for (let i = 0; i < num.length; i++) {
    console.log(num[i]);
    
}

//Another way to print an array using a loop
let num1 = [10, 20, 35, 19, 25, 60];
num.forEach((val, index, array) => {
    console.log(val + " " + index + " " + num1);
});

// Another way to do the same thing
let num2 = [10, 20, 35, 19, 25, 60];
let a = num.forEach((val, index, array) => {
    return val;
});

console.log(a) // -> This shows that it only works with the same array and does not store the value of the array in another one.

// The best way to write using map 
let num3 = [10, 20, 35, 19, 25, 60];
let b = num3.map((val, index) => {
    return val + 10;
});

console.log(b); // ->This shows that it can work with the array and copy the value of the original array in another one

// Method for concatenation of two strings 
let num4 = [10, 20, 35, 19, 25, 60];
let num5 = [10, 20, 35, 19, 25, 60];

console.log(num4.concat(num5));
console.log(num4.indexOf(20)); //->This is to find the index of a particular element of an array
console.log(num4.sort()); // -> to sort the entire array of elements

let m = num5.slice(1, 4); // ->Used to create a subset of an array using all the lements specified within the first and the last element
console.log(m);

console.log(num5.toString()); // ->To print an array into a string

let x = num5.filter((val, ind, arr) => {
    if(val >= 10 && val <= 25){
        return val;
    }
})

console.log(x);

//To find the elements in an array
let y = num5.find((val) => {
    return val == 10;
})

console.log(y);


let num6 = [10, 20, 35, 10, 19, 25, 60];
let z = num6.findLastIndex((val) => {
    return val == 10;
})

console.log(z);

//for splitting elements
let number = '10, 20, 30, 40';
let arr = number.split(',');
arr.forEach(element=> {
    console.log(element)
});
console.log(arr);
let jo = arr.join(' and');
console.log(jo);

//Multidimensional array
let num66 = [
["Rishi", 21 ],
["Sarthak", 22],
["Anirudh", 22]
]

for( let i = 0; i < num66.length; i++){
    for( let j = 0; j < num66[i].length; j++){
        console.log(num66[i][j]);
    }
}

// Short method to print the array 
num66.forEach(element => {
    num66.forEach(val => {
        console.log(val);
    })
});

// Best method to copy one array to another
let arr34 = ["John", 202, true];
let arr35 = arr34.slice(0);

arr35.push("Berg"); 

console.log(arr34);

// Using Spread method 
let arr36 = ["John", 202, true];
let arr37 = [...arr36];

arr37.push("Berg"); 

console.log(arr34);
console.log(arr35); 

// For destructuring an array 
let array1 = ['Thomas', 'Chad', 'Chad', 'Neo'];
let [item1, item2] = array1;

// using spread property
let [item11, item22,...item33] = array1;

console.log(item11);
console.log(item22);
console.log(item33);