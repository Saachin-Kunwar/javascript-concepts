// Javascript project

const students= [
    {id:1, name: "Ram", age:18, marks:76},
    {id:2, name:"Shyam", age:19, marks:82},
    {id:3, name: "Sita", age:17, marks:90},
    {id:4, name: "Gita", age:20, marks:88},
    {id:5, name: "Hari", age:20, marks:45},
    {id:6, name: "Nishant", age:21, marks:30},
    
];
// 1 Create an array of studenta name
const studentNames= ["Ram","Shyam","Sita","Gita","Hari"];

// 2 check if student name exists
console.log("Name Exists:", studentNames.includes("Hari"));

// 3 find the index of student
console.log("Hari Index:", studentNames.indexOf("Hari"));

// 4 find last occurence of a value
const attendance = ["Ram", "Shyam", "Ram", "Sita"];
console.log("Last Ram Index:", attendance.lastIndexOf("Ram"));


// 5 find student by id
const studentById= students.find(student => student.id ===3);
console.log("Students Index:", studentById);

// 6 Find the index of student who score 90
const studentIndex= students.findIndex(student => student.marks ===90);
console.log("Student Index:", studentIndex);

// 7 Check if at least one student score above 80
const hasHighScorer = students.some(student => student.marks>80);
console.log("Has High Score:", hasHighScorer);

// 8. Check if all students passed
const allPassed = students.every(student => student.marks >= 40);
console.log("All Students Passed:", allPassed);

// 9. Find the first student who failed
const failedStudent = students.find(student => student.marks < 40);
console.log("Failed Student:", failedStudent);