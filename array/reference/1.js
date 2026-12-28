// array Reference, Shallow Copy and Deep Copy
// Array Reference: Js ma array yauta Reference Type ho. yesko meaning array variable lea actual array
// store gardaina baru memory ma rayeko array ko reference rakcha

const arr1 = [10,20,30];
const arr2 = arr1;
arr2.push(40);
console.log(arr1);
console.log(arr2);
// 2 tai ma 40 add vayo kina ke arr1 ra arr2 lea yautai array reference  gareko cha


// Shallow Copy: vaneko original array ko naya copy banaunu ho 

console.log("Shallow Copy:");
const array1=[30,40,50];
const array2 =[...array1]; // Note: ... lai spread ioperator vanincha
array2.push(80);
console.log(array1);
console.log(array2);

// deep copy vabeko outer array matra haina tes vitra ka nested objects ra arrays samet chutai copy banaunu ho
const students1 = [
    { name: "Ram", marks: 80 },
    { name: "Sita", marks: 90 }
];

const students2 = structuredClone(students1); // structuredClone(lea supported nested data structures samet deep copy garcha tara functions jasta kahi values colne garna medaina)

students2[0].marks = 50;

console.log(students1[0].marks); // 80
console.log(students2[0].marks); // 50