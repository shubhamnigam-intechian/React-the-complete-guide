function greet(username,message){
    console.log("hello "+username+", "+message)
}

greet("shubham","how are you");

// ---------

function eligible(age){
    if(age >= 18){
        return "eligible"
    }
    else{
        return "not eligible"
    }
}

console.log(eligible(3));