const hobbies = ["playing","dancing","singing","walking"];

// using for loop
for (let i = 0; i < hobbies.length; i++) {
    console.log(hobbies[i]);
}

console.log();

// using for...of loop
for(const hobby of hobbies){
    console.log(hobby);
}

console.log();

// using forEach()

hobbies.forEach((hobby)=>{
    console.log(hobby);
})

console.log();
 
// using map

hobbies.map((hobby)=>{
    console.log(hobby);
})