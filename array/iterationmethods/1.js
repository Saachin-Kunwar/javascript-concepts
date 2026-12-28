// yo topic react ra django rest api bata aayeko data handel garna useful huncha
// array iteration vaneko array vitra vayeka partek elements ma yapatak garera kam garne process ho
const students=["Ram","Shyam","Sita","Gita"];
students.forEach(student => {
    console.log(student);
});
// forEach() lea array ko partek elemnts ma callback function execute garcha
// index use garna ne sakeyo

console.log("Index use");
students.forEach((student, index) => {
    console.log(index, student);
});

// map : map lea ppartek elements ma operation perform garera naya array return garcha
console.log("Map use");
const numbers=[10,20,30,40];
const result= numbers.map(number => {
    return number *2;
});
console.log(result);


// filter: condiction aanusar data chancha
console.log("Filter use");
const num = [10, 25, 30, 45, 50];

const results = num.filter(number => number > 30);

console.log(results);

//  यो table राम्रोसँग बुझ। JavaScript मा यी methods धेरै प्रयोग हुन्छन्।
// Method	काम	Return
// forEach()	प्रत्येक element मा काम	undefined
// map()	प्रत्येक element transform	New Array
// filter()	Condition अनुसार छान्ने	New Array
// reduce()	एउटा result बनाउने	Single value वा अन्य accumulated result 