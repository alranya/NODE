const student={
name:"Anjal",
rollno: 21 ,
marks:[70,80,90,85,95]

}
let total=0

for(let mark of student.marks){
    total =total+mark
}

let average=total/5

console.log("Student name:",student.name)
console.log("Student rollno:",student.rollno)
console.log("Student marks:",student.marks)
console.log("Total marks:",total)
console.log("Average:",average)

