const numbers = [10, 5, 40, 2, 100];

numbers.sort();

console.log(numbers);
// js ko default sort() lea numbers lai string ma convert garera compare garcha
// so, "10" ko compare "100" sanga huncha "100" ko compare "2" sanga huncha yo numeric sorting haina

// js ma numbers lai sahi tarika sort harna comparator function ko use  garincha
console.log("Comparator function-Numeric Sorting");
const num =[10,5,40,2,100];
num.sort((a,b) => a-b);
console.log(num);

// reverse() array ulto banaune
const fruits = ["Apple", "Banana", "Mango", "Orange"];

fruits.reverse();

console.log(fruits);