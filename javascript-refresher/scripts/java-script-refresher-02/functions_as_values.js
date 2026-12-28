// Assigning a function to a variable

function greet(){
    console.log("hello shubham")
}
const myFunction = greet;
myFunction();



/*
difference b/w
const myFunction = greet; -- // Stores function
and 
const myFunctionNew = greet(); -- Executes function immediately
*/


// Passing function as a argument

function greeting(){
    console.log("hello how are you !")
}

function executeFunction(){
    greeting();
}
executeFunction();

// Anonymous function

const greetings  = ()=>{
    console.log("hello greetings anonymously !");
};

greetings();