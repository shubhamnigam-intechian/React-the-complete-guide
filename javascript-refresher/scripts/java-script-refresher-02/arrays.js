// array

const hobbies = ["playing","dancing","singing","walking"];

console.log(hobbies);
console.log(hobbies[2]);



hobbies.map((hobby)=>{
    console.log(hobby);
});

console.log(hobbies);

hobbies.push("cricket");

hobbies.map((hobby)=>{
    console.log(hobby);
});

console.log(hobbies);


const poppedItem = hobbies.pop();
console.log(poppedItem);

const index = hobbies.findIndex((item)=>{
    return item === 'singing';
});

console.log(index);

const editedHobbies = hobbies.map((item)=>":"+item+":");
console.log(editedHobbies);