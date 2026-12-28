const age = 20;
if(age >= 18){
    console.log("eligible")
}

// ------- 

const agee = 16;
if(agee >= 18){
    console.log("eligible")
}
else{
    console.log("not eligible")
}

// ------- 

const marks = 75;

if (marks >= 90) {
    console.log("Grade A");
} else if (marks >= 75) {
    console.log("Grade B");
} else if (marks >= 60) {
    console.log("Grade C");
} else {
    console.log("Fail");
}

// ------- 

const day = 2;

switch (day) {
    case 1:
        console.log("Monday");
        break;

    case 2:
        console.log("Tuesday");
        break;

    case 3:
        console.log("Wednesday");
        break;

    default:
        console.log("Invalid day");
}

// -------

for (let i = 1; i <= 5; i++) {
    console.log(i);
}

// -------

let i = 1;

while (i <= 5) {
    console.log(i);
    i++;
}


// --------
const hobbies = ["playing","dancing","walking"];

for(const hob of hobbies){
    console.log(hob);
}

console.log();

hobbies.map((hob)=>{
    console.log(hob);
});