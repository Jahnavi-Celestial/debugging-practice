// ques-1
// let count = 0;
// function increment() {
//   count + 1;
// }
// increment();
// increment();
// console.log(count); //0

//solu-1
//here count is not increasing because we never re-assign it
// let count = 0;
// function increment() {
//   count = count + 1;
// }
// increment();
// increment();
// console.log(count); //2



//ques-2
// const cart = [
//   { price: 100 },
//   { price: 200 },
//   { price: 300 }
// ];
// const total = cart.reduce((acc, item) => {
//   acc + item.price; //return is missing
// }, 0);
// console.log(total); //undefined

//solu-2 
//missing return in question so add it
// const cart = [
//   { price: 100 },
//   { price: 200 },
//   { price: 300 }
// ];
// const total = cart.reduce((acc, item) => {
//   return acc + item.price;
// }, 0);
// console.log(total); //600


// ques-3
// const users = [
//   { id: 1, name: "John" },
//   { id: 2, name: "Jane" }
// ];
// const user = users.find(user => {
//   user.id === 2;  //return is missing
// });
// console.log(user); //undefined

//solu-3
//add return statement
// const users = [
//   { id: 1, name: "John" },
//   { id: 2, name: "Jane" }
// ];
// const user = users.find(user => {
//   return user.id === 2;  
// });
// console.log(user);  //{ id: 2, name: "Jane" }


//ques-4
// const users = [
//   { active: true },
//   { active: false },
//   { active: true }
// ];
// const activeUsers = users.filter(user => {
//   user.active; //return missing
// });
// console.log(activeUsers); //[]

//solu-4
// const users = [
//   { active: true },
//   { active: false },
//   { active: true }
// ];
// const activeUsers = users.filter(user => {
//   return user.active; 
// });
// console.log(activeUsers); //[{ active: true },{ active: true }]


//ques-5
// const arr = [1, 2, 2, 3, 3, 4];
// const unique = arr.filter((item, index) => {
//   arr.indexOf(item) === index; //return missing
// });
// console.log(unique); []

//solu-5
// const arr = [1, 2, 2, 3, 3, 4];
// const unique = arr.filter((item, index) => {
//   return arr.indexOf(item) === index; 
// });
// console.log(unique); [1,2,3,4]


//ques-6
// const response = {
//   data: {
//     user: {
//       name: "Jahnavi"
//     }
//   }
// };
// console.log(response.user.name); //error -> reding value of undefined

//solu-6
// const response = {
//   data: {
//     user: {
//       name: "Jahnavi"
//     }
//   }
// };
// console.log(response.data.user.name);  //jahnavi


//ques-7
// function fetchData(callback) {
//   const data = ["A", "B", "C"];

//   return callback(data);
// }
// fetchData(); //error


//solu-7
// function fetchData(callback) {
//   const data = ["A", "B", "C"];

//   return callback(data);
// }
// function abc(x){
//     console.log(x)
// }
// fetchData(abc); 


//ques-8
// function createCounter() {
//   let count = 0;

//   return {
//     increment: () => count++,
//     getValue: () => count
//   };
// }
// const counter = createCounter();
// counter.increment;
// counter.increment;
// console.log(counter.getValue());  //0 - because we never call increament function

//solu-8
// function createCounter() {
//   let count = 0;

//   return {
//     increment: () => count++,
//     getValue: () => count
//   };
// }
// const counter = createCounter();
// counter.increment();
// counter.increment();
// console.log(counter.getValue());  //2


//ques-9
// const user = {
//   name: "Jahnavi",

//   greet() {
//     console.log(`Hello ${this.name}`); //Hello undefined
//   }
// };
// const greet = user.greet; 
// greet(); //this loses it binding with object and become undefined

//solu-9
// const user = {
//   name: "Jahnavi",

//   greet() {
//     console.log(`Hello ${this.name}`); //Hello Jahnavi
//   }
// };
// const greet = user.greet();


//ques-10
// const users = [
//   { id: 1, name: "John" }
// ];
// localStorage.setItem("users", users); //don't strigify data before inserting
// const data = localStorage.getItem("users"); //parse data before getting
// console.log(data); //[object Object]

//solu-10
// const users = [
//   { id: 1, name: "John" }
// ];
// localStorage.setItem("users", JSON.stringify(users)); 
// const data = JSON.parse(localStorage.getItem("users"));
// console.log(data);


//ques-11
// async function getData() {
//   const data = fetch("/users"); //missing await
//   console.log(data); //Promise { <pending> }
// }
// getData();

//solu-11
// async function getData() {
//   const data = await fetch("/users");
//   console.log(data.json()); //url is not valid other wise it is correct
// }
// getData();


//ques-12
// function getUser() {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve({ name: "John" });
//     }, 1000);
//   });
// }
// const user = getUser();  //user = promise
// console.log(user.name);  //undefined

//solu-12
// function getUser() {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve({ name: "John" });
//     }, 1000);
//   });
// }
// const user = await getUser();  
// console.log(user.name);  //John


//ques-13 - no error
// let users = [];
// function addUser(user) {
//   users.push(user);

//   return users;
// }
// console.log(addUser("John"));
// console.log(addUser("Jane"));


//ques-14
// const user = {
//   profile: {
//     age: 22
//   }
// };
// const updatedUser = user;
// updatedUser.profile.age = 25;
// console.log(user.profile.age); //25 - shallow copy

//solu-14
// const user = {
//   profile: {
//     age: 22
//   }
// };
// const updatedUser = structuredClone(user);
// updatedUser.profile.age = 25;
// console.log(user.profile.age); //22 - deep copy


//ques-15
// const btn = document.querySelector("button");
// btn.addEventListener("click", handleClick()); //execute with clicked without any click then do not going to work
// function handleClick() {
//   console.log("Clicked");
// }


//solu-15
// const btn = document.querySelector("button");
// btn.addEventListener("click", ()=>handleClick());
// function handleClick() {
//   console.log("Clicked");
// }


//ques-16
// function createButtons() {
//   const buttons = [];

//   for (var i = 0; i < 3; i++) {
//     buttons.push(() => console.log(i)); //var is function scope
//   }

//   return buttons;
// }
// const btns = createButtons();
// btns[0]();  //3
// btns[1]();  //3
// btns[2]();  //3


//solu-16
// function createButtons() {
//   const buttons = [];

//   for (let i = 0; i < 3; i++) {
//     buttons.push(() => console.log(i)); //let is block scope
//   }

//   return buttons;
// }
// const btns = createButtons();
// btns[0](); //0
// btns[1](); //1
// btns[2](); //2
