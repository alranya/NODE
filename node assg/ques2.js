const students=new Map()

students.set("Amal",80)
students.set("Amala",97)
students.set("Arya",85)
students.set("Asin",90)
students.set("Aparna",75)

for(let[name,marks]of students){
    if(marks>80){
        console.log(name,marks)
    }
}
