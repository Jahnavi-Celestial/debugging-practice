// // example-1
// function abc(x) {
//     let a = 10;
//     let b = a; 
    
//     setTimeout(function() {
//         // 'b' is not accessible because of TDZ move line 10 to line 4 to access b
//         console.log(b);
//     }, 1000);

//     // let b = a
// }

// abc(101);


//example-2
// function processPayment(amount) {
//     let baseTax = 0.05;
//     let total = 0
//     if (amount > 100) {
//         // let total = amount + (amount * baseTax);
//         total = amount + (amount * baseTax);
//         let premiumDiscount = 10;
//         total -= premiumDiscount;
//     } else {
//         total = amount + (amount * baseTax);
//         // let total = amount + (amount * baseTax);
//     }

//     //let is block scope so we can access total outside their block so we have to declare total outside the if and else
//     console.log(`Final processed amount: ${total}`);
// }
// processPayment(150);


// //example-3
// function loadDashboardData() {
//     let x = 1
//     let apiStatus = "pending";

//     let userData = {};
//     setTimeout(() => {
//         userData = { name: "Raj", role: "Admin" };
//         // let userData = { name: "Raj", role: "Admin" };
//         apiStatus = "success";
//     }, 1000);

    
//     if (x==1) {
//         console.log(`User loaded: ${userData.name}`);
//     } else {
//         console.log("Loading failed or still pending.");
//     }
// }
// loadDashboardData();


// //example-4
// const OrderCart = {
//     currency: "INR",
//     items: [{ name: "Laptop", price: 60000 }, { name: "Phone", price: 20000 }],
    
//     printReceipt: function() {
//         const self = this;
//         this.items.forEach(function(item) {
//             // console.log(this) //this is pointing to window object here that's why we are getting undefined for (this.currency)
//             // console.log(`${item.name} costs ${item.price} ${this.currency}`);
//             console.log(`${item.name} costs ${item.price} ${self.currency}`);
//         });
//     }
// };
// OrderCart.printReceipt();


//example-5
// const serverConfig = {
//     connection: {
//         host: "localhost",
//         port: 8080
//     },
//     security: null
// };

// // const { connection: { host }, security: { sslEnabled } } = serverConfig;
// const { connection, security} = serverConfig;
// const host = connection.host
// const sslEnabled = security ? security.sslEnabled : false;

// console.log(`Connected to ${host} with SSL: ${sslEnabled}`);


// //example-6
// var appVersion = "";

// (function initializeApp() {
//     const defaultTheme = "dark";
//     // var appVersion = "2.4.0";
//     appVersion = "2.4.0";
// })();

// console.log(`App Version: ${appVersion}`);

