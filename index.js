//Short basic review

// window.alert("this is an alert pop-up")

// document.getElementById("myH1").textContent = "Hello";
// document.getElementById("para").textContent = "It's a paragraphe";

// let price = 10;
// console.log(typeof price);
// console.log(`The price is ${price}€`)

// let online = true;
// console.log(`is online: ${online}`);

//Variable review

// let fullName = `Bro code`;
// let age = 25;
// let student = false;

// document.getElementById(`p1`).textContent = `Name: ${fullName}`;
// document.getElementById(`p2`).textContent = `age: ${age}`;
// document.getElementById(`p3`).textContent = `is a student ${student}`;

// arithmetic operator

//let student = 30;
// student = student + 2;
// student = student - 4;
// student = student ** 2; //exponent
// student = student % 2;

// student += 1;
// student *= 2;

//student++; //increment operator
//student--; //decrement operator
//console.log(student)


//How to accept user input

let username;
// username = window.prompt("What's your username?")
// console.log(username)

//Accept input pro way
document.getElementById("submit").onclick = function() {
    username = document.getElementById("userName").value
    document.getElementById("myH1").textContent = `Hello ${username}`
} 