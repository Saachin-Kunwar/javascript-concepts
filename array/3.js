//Array Search भनेको के हो?
// Array भित्र कुनै particular value छ कि छैन, त्यो value कुन position मा छ वा कुनै condition पूरा गर्ने element कुन हो भनेर पत्ता लगाउने प्रक्रियालाई Array Search भनिन्छ।

// includes()- value cha ke chaina check garne

const students =["Ram","Shayam","Hari","Sita"];
console.log(students.includes("Hari"));
console.log(students.includes("Mohan"));

// indexOf()- array vitra kunai value kun index ma cha vanera return garcha
const student=["Ram","Shyam","Hari","Sita"];
console.log(students.indexOf("Hari"));
console.log(student.indexOf("Mohan")); // valude veteyena vane -1 dincha


console.log("Example ");
const people=["Ram","Shyam","Hari","Sita"];
const index= people.indexOf("Hari");
if (index !==-1){
    console.log("Student found at index",index);

}else{
    console.log("Student is not found");
}