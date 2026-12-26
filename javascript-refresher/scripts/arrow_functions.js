// --- ARROW FUNCTION

const greet = (username,message)=>{
    console.log("Hello "+username+", "+message)
}
greet("shubham nigam","how are you")


const eligible = (age)=>{
    if(age >= 18){
        return "eligible";
    }
    else{
        return "not eligible";
    }
}
console.log(eligible(20));


// --- MORE ADVANCED VERSION

const voting = (age)=> age >= 18 ? "eligible" : "not eligible";

console.log(voting(30));