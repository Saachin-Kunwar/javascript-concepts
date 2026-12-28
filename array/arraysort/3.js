// object array sorting
// yo rect ra django api ma kam garda useful huncha

const students = [
    { name: "Ram", marks: 75 },
    { name: "Shyam", marks: 45 },
    { name: "Hari", marks: 90 },
    { name: "Sita", marks: 60 }
];

students.sort((a,b)=> a.marks - b.marks);
console.log(students);