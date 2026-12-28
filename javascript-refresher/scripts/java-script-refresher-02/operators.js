console.log("hello" + "world"); // "helloworld"

/* 

== Checks whether two values are equal after JavaScript converts their types if necessary
=== Checks whether both the value AND data type are equal.

*/ 
console.log(10 == 5); // false
console.log(10 === 5); // false
console.log(10 == 10); // true
console.log(10 === "10") // false
console.log(10 >= 5);
console.log(10 <= 5);

if(10 === 10){
    console.log("equal");
}

if(10 === "10"){
    console.log("equal");
}
else{
    console.log("not equal");
}