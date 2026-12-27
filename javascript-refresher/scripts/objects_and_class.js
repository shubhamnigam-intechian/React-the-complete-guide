// --- DIFFERENT TYPES OF VALUES

/*
1. String 'hello world' or "hello world"
2. Number : 10 , 20
3. Boolean : true or false
4. Null & Undefined : undefined or null
*/


// these are still just a variables.
const username = 'shubham';
const age = 18;

console.log("username = "+username+" and age = "+age);

// object
const person = {
    username : "shubham",
    age : 28,
    greet(){
        console.log("hello "+this.username)
    }
};
console.log("user details are name = "+person.username+" age = "+person.age);
person.greet(); 

// class
class employee{
    constructor(empName,empId){
        this.empName = empName;
        this.empId = empId;
    }

    greet(){
        console.log("hello "+this.empName+" your id is "+this.empId)
    }
}

const emp = new employee("shubham",28);
emp.greet();