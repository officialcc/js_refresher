// import version 1 used with export version 1
// import { apiKey } from "./util.js";

// import { use } from "react";

// import version 2 used with export version 2
// import apiKey from "./util.js";

// import multiple version 1
// import { apiKey, apiNos } from "./util.js";

// import multiple version 1 + assigning alias to an import
// import { apiKey, apiNos as content} from "./util.js";

// import multiple version 2
// import * as util from "./util.js"

// console.log(apiKey);

// to apply import multiple version 2:
// console.log(util.apiKey);

// to apply import multiple version 1 with alias + using the alias:
// console.log(content);

// let userMessage = "Hello World";
// const userMessage = "1234567890";

// console.log(userMessage)

// console.log(10 === 5);

// function createGreeting(userName, message = "Hello") {
//     // console.log(userName);
//     // console.log(message);
//     return "Hi, I am " + userName + ". " + message;
// }

// const greeting1 = createGreeting("Colin");
// console.log(greeting1);

// const greeting2 = createGreeting("Chin", "What's up?");
// console.log(greeting2);

// export default (userName, message) => {
//     console.log("Hello");
//     return userName + message;
// }

// const user = {
//     name: "Colin",
//     age: 48,
//     greet() {
//         console.log("Hello!");
//         console.log(this.age);
//     }
// }

// console.log(user.name);
// user.greet();

// class User {
//     constructor(name, age) {
//         this.name = name;
//         this.age = age;
//     }

//     greet() {
//         "Hey what's up?"
//     }
// }

// const user1 = new User("Manuel", 35)
// console.log(user1)

// Arrays
// const hobbies = ["Sports", "Cooking", "Reading"];
// console.log(hobbies[2]);

// hobbies.push("Working");
// console.log(hobbies);

// const index = hobbies.findIndex((item) => {
//     return item === "Reading";
// })

// Can be further shortened to:
// const index = hobbies.findIndex((item) => item === "Reading");

// console.log(index);

// To add "!" to every item in the array
// const editedHobbies = hobbies.map((item) => item + "!");
// console.log(editedHobbies);

// To add JavaScript object to every item in the array
// const editedHobbies = hobbies.map((item) => ({text: item}));
// console.log(editedHobbies);

// const userNameData = ["Colin", "Chin"];

// const firstName = userNameData[0];
// const lastName = userNameData[1];

// Can be shortened into 1 step:
// const [firstName, lastName] = ["Colin", "Chin"];

// console.log(firstName);
// console.log(lastName);

// const user = {
// const {name: userName, age} = {
//     name: "Colin",
//     age: 48
// }

// const name = user.name;
// const age = user.age;

// console.log(userName);
// console.log(age);

// const hobbies = ["Sports", "Cooking"];
// const user = {
//     name: "Colin",
//     age: 48
// }

// const newHobbies = ["Reading"];

// const mergedHobbies = [...hobbies, ...newHobbies];
// console.log(mergedHobbies);

// const extendedUser = {
//     isAdmin: true,
//     ...user
// }

// console.log(extendedUser)

// const password = prompt("Your Password");

// if (password === "Hello") {
//     console.log("Hello works");
// } else if (password === "hello") {
//     console.log("hello works")
// } else {
//     console.log("Access not granted")
// }

// const hobbies = ["Sports", "Cooking"];

// for (const hobby of hobbies) {
//     console.log(hobby)
// }

// function handleTimeout() {
//     console.log("Timed Out");
// }

// const handleTimeout2 = () => {
//     console.log("Timed Out again");
// }

// setTimeout(handleTimeout, 2000);
// setTimeout(handleTimeout2, 3000);
// setTimeout(() => {
//     console.log("More Timing Out")
// }, 4000);

// function init() {
//     function greet() {
//         console.log("Hi")
//     }

//     greet();
// }

// init();

const hobbies = ["Sports", "Cooking"];
hobbies.push("Working");
console.log(hobbies);