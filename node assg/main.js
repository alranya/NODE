import {add} from "./calculator.js"
let result=add(100,20)
console.log("sum is:",result)


import student from "./student.js"
console.log("Student Name:", student.name);
console.log("Student Age:", student.age);
console.log("Student Course:", student.course);

import students from "./students.js"
console.log("ALL STUDENTS");
for (let student of students) {
    console.log(student);
}

console.log("TOTAL AND AVERAGE");

for (let student of students) {

    let total = 0;

    for (let mark of student.marks) {
        total = total + mark;
    }

    let average = total / 3;

    student.total = total;
    student.average = average;

    console.log("Name:", student.name);
    console.log("Total:", total);
    console.log("Average:", average);
}

const studentMap = new Map();

for (let student of students) {
    studentMap.set(student.rollno, student);
}

console.log("STUDENT MAP");

console.log(studentMap);

console.log("STUDENTS ABOVE 80");

for (let student of students) {

    if (student.average > 80) {
        console.log(student.name, student.average);
    }
}

let highest = students[0];

for (let student of students) {

    if (student.average > highest.average) {
        highest = student;
    }

}

console.log("HIGHEST AVERAGE STUDENT");
console.log(highest.name);
console.log(highest.average);