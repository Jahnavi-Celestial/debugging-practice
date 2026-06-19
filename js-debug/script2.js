// console.log(a);  //function: a
// var a = 10;
// function a() {
//   return 20;
// }
// console.log(a);  //10



// let a = 10;
// function test() {
//   console.log(a); //reference error: cant access a before initialization

//   let a = 20;

//   console.log(a); //20
// }
// test();


// let name = "Global";
// function outer() {
//   let name = "Outer";

//   function inner() {
//     console.log(name);
//   }

//   return inner;
// }
// const fn = outer();
// let name2 = "Changed";
// fn();   //outer



// for (var i = 1; i <= 3; i++) {
//   setTimeout(() => {
//     console.log(i);    // 4 4 4
//   }, 0);
// }


// for (let i = 1; i <= 3; i++) {
//   setTimeout(() => {
//     console.log(i);   //1 2 3
//   }, 0);
// }



// var x = 1;
// function a() {
//   console.log(x);  //undefined

//   var x = 2;

//   console.log(x);  //2
// }
// a();


// const obj = {
//   name: "Jahnavi",

//   show() {
//     console.log(this.name);
//   }
// };
// const fn = obj.show;
// fn();  //undefined
// obj.show();  //Jahnavi



// console.log("A"); 
// setTimeout(() => {
//   console.log("B");
// }, 0);
// Promise.resolve().then(() => {
//   console.log("C");
// });
// console.log("D");
// // output -> A D C B



// console.log("Start");
// setTimeout(() => {
//   console.log("Timeout");
// }, 0);
// Promise.resolve()
//   .then(() => {
//     console.log("Promise1");
//   })
//   .then(() => {
//     console.log("Promise2");
//   });
// console.log("End");
// // output -> start -> end -> promise1 -> promise2 -> timeout


// var a = 1;
// function test() {
//   console.log(a);  //function: a

//   var a = 2;

//   function a() {}

//   console.log(a);  //2
// }
// test();


// function outer() {
//   let count = 0;

//   return function () {
//     count++;
//     console.log(count);
//   };
// }
// const c1 = outer();
// const c2 = outer();
// c1();   //1
// c1();   //2
// c2();   //1
// c1();   //3



console.log(1);  
setTimeout(() => console.log(2), 0);
Promise.resolve().then(() => {
  console.log(3);

  setTimeout(() => {
    console.log(4);
  }, 0);
});
Promise.resolve().then(() => {
  console.log(5);
});
console.log(6);
//output -> 1 -> 6 -> 3 -> 5 -> 2 -> 4