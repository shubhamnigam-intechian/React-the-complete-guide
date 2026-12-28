// spread operator example in array
const my_hobbby = ["Sports","Music"];
const mom_hobby = ["Cooking","Teaching"];
const dad_hobby = ["Gardening","Carpenter"]

const family_hobby = [...my_hobbby,...mom_hobby,...dad_hobby];
console.log(family_hobby);

// spread operator example in object

const user = {
    name: "Max",
    age: 28
}

const extendedUser = {
    isAdmin : true,
    ...user
};

console.log(extendedUser);