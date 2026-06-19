//example-1
// function calculateSalary(base) {
//     const bonus = 200;
//     if (base > 1000) {
//         const net = base + bonus; 
//         return net;
//     }
//     //can not access bonus in tdz
//     // const bonus = 200;
//     return base;
// }

// function test1() {
//     try {
//         const res = calculateSalary(1500);
//         if (res === 1700) console.log("Passed!");
//         else console.log("Failed");
//     } catch (e) {
//         console.log(`${e.message}`);
//     }
// }
// test1()


//example-2
// function createBankAccount(initialBalance) {
//     let balance = initialBalance;
//     return {
//         deposit(amount) { balance += amount; },
//         withdraw(amount) { balance -= amount; },
//         //here getBalance is not function so make it a function
//         // getBalance: balance
//         getBalance: () => balance
//     };
// }

// function test2() {
//     const account = createBankAccount(100);
//     account.deposit(50);
//     account.withdraw(20);
    
//     if (account.getBalance() === 130) console.log("Passed!");
//     else console.log(`Failed: Balance reported incorrectly as ${account.getBalance()}`);
// }
// test2()

//example-3
// const framingWidget = {
//     length: 10,
//     width: 20,
//     //arrow func inherit this from its parent so here this is undefined, so i change it with function declaration
//     calculatePerimeter: function(){
//         return 2 * (this.length + this.width);
//     }
// };

// function test3() {
//     try {
//         const perimeter = framingWidget.calculatePerimeter();
//         if (perimeter === 60) console.log("Passed!");
//         else console.log(`Failed`);
//     } catch (e) {
//         console.log(`${e.message}`);
//     }
// }
// test3()


//example-4 it dont have bug because event loop return first 1 then 2 then 3
// function runEventLoopRace(executionOrder){
//     setTimeout(() => {
//         executionOrder.push(3);
//     }, 0);

//     Promise.resolve().then(() => {
//         executionOrder.push(2);
//     });

//     executionOrder.push(1);
// }

// function test4() {
//     const order = [];
//     runEventLoopRace(order);
    
//     setTimeout(() => {
//         console.log(order)
//         if (JSON.stringify(order) === "[1,2,3]") console.log("Passed!");
//         else console.log(`Failed`);
//     }, 50);
// }
// test4()