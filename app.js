// //chapter:8

// //Q.1

// var ch = prompt("Enter a character:");  
// var code = ch.charCodeAt(1);            

// if (code >= 48 && code <= 57) {
//     alert("This is a Number");
// } else if (code >= 65 && code <= 90) {
//     alert("This is an Uppercase Letter");
// } else if (code >= 97 && code <= 122) {
//     alert("This is a Lowercase Letter");
// } else {
//     alert("Other character");
// }


// //Q.2

// var num1 = (prompt("Enter first number:"));
// var num2 = (prompt("Enter second number:"));


// if (num1 > num2) {
//     alert("Larger number is: " + num1);
// } else if (num2 > num1) {
//     alert("Larger number is: " + num2);
// } else {
//     alert("Both numbers are equal");
// }
// //Q.3


// var num = parseInt(prompt("Enter a number:"));  // user input

// if (num > 10) {
//     alert("The number is Positive");
// } else if (num <=9) {
//     alert("The number is Negative");
// } else {
//     alert("this is lower number");
// }

// //Q.4
// var ch = prompt("Enter a character:");  // user input

// ch = ch.toLowerCase();

// if (ch === "a" || ch === "e" || ch === "i" || ch === "o" || ch === "u") {
//     alert(true);       
// } else {
//     alert(false);      
// }

//Q.5
// var correctPassword = "shehroz";


// var userPassword = prompt("Enter your password:");


// if (!userPassword) {

//     alert("Please enter your password");
// } else if (userPassword === correctPassword) {

//     alert("welcome");
// } else {

//     alert("Incorrect password");
// }

//Q.6


//chapter.9

//Q.1
var  studentNames = [];

//Q.2

var studentNames = new Array();

//Q.3
var stringsArray = ["Ali", "Ahmed", "Sara", "Ayesha"];

//Q.4
var numbersArray = [10, 20, 30, 40, 50];

//Q.5
var booleanArray = [true, false, true, false];

//Q.6
var mixedArray = ["Ali", 25, true, 99, "Pakistan"];
//Q.7
var qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];

document.write("<h3>Qualifications in Pakistan:</h3>");
for (var i = 0; i < qualifications.length; i++) {
    document.write((i+1) + ") " + qualifications[i] + "<br>");
}


//Q.8
var students = ["Ali", "Ahmed", "Sara"];
var scores = [400, 350, 450];
var totalMarks = 500;

for (var i = 0; i < students.length; i++) {
    var percentage = (scores[i] / totalMarks) * 100;
    document.write("Score of " + students[i] + " is " + scores[i] +
                   ". Percentage: " + percentage + "%<br>");
}


//Q.9
var colors = ["Red", "Green", "Blue"];
document.write("Colors: " + colors + "<br>");

// a
var addStart = prompt("Which color do you want to add at the beginning?");
colors.unshift(addStart);
document.write("After adding at start: " + colors + "<br>");

// b
var addEnd = prompt("Which color do you want to add at the end?");
colors.push(addEnd);
document.write("After adding at end: " + colors + "<br>");

// c
colors.unshift("Orange", "Pink");
document.write("After adding two colors at start: " + colors + "<br>");

// d
colors.shift();
document.write("After deleting first color: " + colors + "<br>");

// e
colors.pop();
document.write("After deleting last color: " + colors + "<br>");

// f
var indexAdd = prompt("At which index do you want to add a color?");
var colorName = prompt("Enter the color name:");
colors.splice(indexAdd, 0, colorName);
document.write("After adding color at index: " + colors + "<br>");

// g
var indexDel = prompt("At which index do you want to delete color(s)?");
var delCount = prompt("How many colors do you want to delete?");
colors.splice(indexDel, delCount);
document.write("After deleting colors: " + colors + "<br>");


//Q.10
var scores = [320, 230, 480, 120];
document.write("Scores of Students: " + scores + "<br>");
scores.sort();
document.write("Ordered Scores of Students: " + scores);

//Q.11
var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
var selectedCities = cities.slice(1, 4);
document.write("Cities List: " + cities + "<br>");
document.write("Selected Cities: " + selectedCities);

//Q.12
var arr = ["This", "is", "my", "cat"];
var singleString = arr.join(" ");
document.write("Array: " + arr + "<br>");
document.write("String: " + singleString);


//Q.13
var fifoArray = [];
fifoArray.push("Keyboard");
fifoArray.push("Mouse");
fifoArray.push("Printer");
fifoArray.push("Monitor");

document.write("FIFO Array:<br>");
document.write(fifoArray.shift() + "<br>");
document.write(fifoArray.shift() + "<br>");
document.write(fifoArray.shift() + "<br>");
document.write(fifoArray.shift() + "<br>");

//Q.14
var lifoArray = [];
lifoArray.push("Keyboard");
lifoArray.push("Mouse");
lifoArray.push("Printer");
lifoArray.push("Monitor");

document.write("LIFO Array:<br>");
document.write(lifoArray.pop() + "<br>");
document.write(lifoArray.pop() + "<br>");
document.write(lifoArray.pop() + "<br>");
document.write(lifoArray.pop() + "<br>");


//Q.15
var phone = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];

document.write("<select>");
for (var i = 0; i < phone.length; i++) {
    document.write("<option>" + phone[i] + "</option>");
}
document.write("</select>");
