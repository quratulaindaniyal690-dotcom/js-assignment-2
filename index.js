// ___________________________________________2nd Chapter___________________________________________




// Question 1
// Declare a variable called username.

var username;

// X ----------------X---------------------------X----------------------------X--------------------------------X

// Question 2
// Declare a variable called myName & assign it a string that represents your Full Name.
var myName = "Quratulain Daniyal"

// X ----------------X---------------------------X----------------------------X--------------------------------X

// Question 3
// a) Declare a JS variable, titled message.
// b) Assign "Hello World" to variable message.
// c) Display the message in alert box.
var message;
message = "Hello World";
alert(message);

// X ----------------X---------------------------X----------------------------X--------------------------------X

// Question 4
// Write a script to save student's bio data in JS variables and show the data in alert boxes.

var studentName = "Jhone Doe";
var studentAge = "15 years old";
var studentCourse = "Certified Mobile Application Development";
alert(studentName);
alert(studentAge);
alert(studentCourse);

// X ----------------X---------------------------X----------------------------X--------------------------------X

// Question 5 
// Write a script to dispay the following alert using one JS variable:

var pizza = "PIZZA\nPIZZ\nPIZ\nPI\nP";
alert(pizza);

// X ----------------X---------------------------X----------------------------X--------------------------------X

// Question 6
//  Declare a variable called email and assign to it a string that represents your Email Address(e.g. example@example.com). Show the below mentioned message in an alert box.(Hint: use string concatenation)

var email = "example@example.com";
alert("My email address is " + email);

// X ----------------X---------------------------X----------------------------X--------------------------------X

// Question 7
// Declare a variable called book & give it the value “A smarter way to learn JavaScript”. Display the following message in an alert box:

var book = "A smarter way to learn JavaScript";
alert("I am trying to learn from the Book " + book);

// X ----------------X---------------------------X----------------------------X--------------------------------X

// Question 8
// Write a script to display this in browser through JS

document.write("Yah! I can write HTML content through JavaScript ");

// X ----------------X---------------------------X----------------------------X--------------------------------X

// Question 9
// Store following string in a variable and show in alert and browser through JS: ▬▬▬▬▬▬▬▬▬ஜ۩۞۩ஜ▬▬▬▬▬▬▬▬▬

var design = "▬▬▬▬▬▬▬▬▬ஜ۩۞۩ஜ▬▬▬▬▬▬▬▬▬";
alert(design);
document.write(design);

// X ----------------X---------------------------X----------------------------X--------------------------------X




// ___________________________________________3rd Chapter___________________________________________




// Question 1
// Declare a variable called age & assign to it your age. Show your age in an alert box.

var age = 15;
alert("I am " + age + " years old");

// X ----------------X---------------------------X----------------------------X--------------------------------X

// Question 2
// Declare & initialize a variable to keep track of how many times a visitor has visited a web page. Show his/her number of visits on your web page. For example: "You have visited this site N times".

var visitCount = 14;
alert("You have visited this site " + visitCount + " times");

// X ----------------X---------------------------X----------------------------X--------------------------------X

//Question 3
// Declare a variable and assign your birth year

var birthYear = 1990;
// Display the messages in the browser
document.write("My birth year is " + birthYear + "<br>");
document.write("Data type of my declared variable is " + typeof birthYear);

// X ----------------X---------------------------X----------------------------X--------------------------------X

//Question 4
// Store visitor's order information in variables
var visitorName = "John Doe";
var productTitle = "T-shirt";
var quantity = 5;
// Display the message in the browser with bold formatting
document.write("<b>" + visitorName + "</b> ordered <b>" + quantity + " " + productTitle + "</b>(s) on XYZ Clothing store");

// X ----------------X---------------------------X----------------------------X--------------------------------X


// ___________________________________________4th Chapter___________________________________________



//Question 1
// 1. Declare 3 variables in one statement
var firstName = "Ali", lastName = "Khan", age = 22;

// 2. Declare 5 legal & 5 illegal variable names
// 5 Legal variable names:
var myVar;
var $price;
var _totalAmount;
var user1;
var first_name;

// 5 Illegal variable names (commented out so the script runs without syntax errors):
// var 1stUser;       // Cannot start with a number
// var my-var;        // Hyphens are not allowed
// var var;           // Cannot use JavaScript reserved keywords
// var user name;     // Spaces are not allowed
// var @email;        // Special characters other than $ and _ are not allowed

// 3. Display the rules in the browser
document.write("<h1>Rules for naming JS variables</h1>");
document.write("Variable names can only contain letters, numbers, $ and _. For example : $my_1stVariable<br>");
document.write("Variables must begin with a letter, $ or _. For example : $name, _name or name<br>");
document.write("Variable names are case sensitive<br>");
document.write("Variable names should not be JS keywords");


// X ----------------X---------------------------X----------------------------X--------------------------------X


// ___________________________________________5th Chapter___________________________________________




// Question 1
//Write a program that take two numbers & add them in a new variable. Show the result in your browser.

// Take two numbers and store them in variables
var num1 = 3;
var num2 = 5;

// Add them in a new variable
var sum = num1 + num2;

// result of the browser
document.write("Sum of " + num1 + " and " + num2 + " is " + sum);

// X ----------------X---------------------------X----------------------------X--------------------------------X

//Question 2 
//Repeat task1 for subtraction, multiplication, division & modulus.

// two numbers
var num1 = 3;
var num2 = 5;

// calculation
var sub = num1 - num2;
var mul = num1 * num2;
var div = num1 / num2;
var mod = num1 % num2;

// show output in browser
document.write("Subtraction of " + num1 + " and " + num2 + " is " + sub + "<br>");
document.write("Multiplication of " + num1 + " and " + num2 + " is " + mul + "<br>");
document.write("Division of " + num1 + " and " + num2 + " is " + div + "<br>");
document.write("Modulus of " + num1 + " and " + num2 + " is " + mod);

// X ----------------X---------------------------X----------------------------X--------------------------------X

// Question 3
// Do the following using JS Mathematic Expressions
//a. Declare a variable.
//b. Show the value of variable in your browser like “Value after variable declaration is: ??”.
////c. Initialize the variable with some number.
//d. Show the value of variable in your browser like “Initial value: 5”.
//e. Increment the variable.
//f. Show the value of variable in your browser like “Value after increment is: 6”.
//g. Add 7 to the variable.
//h. Show the value of variable in your browser like “Value after addition is: 13”.
//i. Decrement the variable.
//j. Show the value of variable in your browser like after decrement is: 12”.
//k. Show the remainder after dividing the variable by 3.
//l. Output : “The remainder is : 0”.

// declare variable
var num;
document.write("Value after variable declaration is " + num + "<br>");

// initialize variable
num = 5;
document.write("Initial value: " + num + "<br>");

// increment
num++;
document.write("Value after increment is: " + num + "<br>");

// add 7
num = num + 7;
document.write("Value after addition is: " + num + "<br>");

// decrement
num--;
document.write("Value after decrement is: " + num + "<br>");

// remainder
var rem = num % 3;
document.write("The remainder is: " + rem);

// X ----------------X---------------------------X----------------------------X--------------------------------X

// Question 4
// Cost of one movie ticket is 600 PKR. Write a script to store ticket price in a variable & calculate the cost of buying 5 tickets to a movie. Example output:

// ticket price
var ticketPrice = 600;

// total cost for 5 tickets
var totalCost = ticketPrice * 5;

// show result
document.write("Total cost to buy 5 tickets to a movie is " + totalCost + "PKR");

// X ----------------X---------------------------X----------------------------X--------------------------------X

// Question 5
// Write a script to display multiplication table of any number in your browser. E.g

// table of 4
var num = 4;

document.write("Table of " + num + "<br>");
document.write(num + "x1=" + (num * 1) + "<br>");
document.write(num + "x2=" + (num * 2) + "<br>");
document.write(num + "x3=" + (num * 3) + "<br>");
document.write(num + "x4=" + (num * 4) + "<br>");
document.write(num + "x5=" + (num * 5) + "<br>");
document.write(num + "x6=" + (num * 6) + "<br>");
document.write(num + "x7=" + (num * 7) + "<br>");
document.write(num + "x8=" + (num * 8) + "<br>");
document.write(num + "x9=" + (num * 9) + "<br>");
document.write(num + "x10=" + (num * 10));

// X ----------------X---------------------------X----------------------------X--------------------------------X

// Question 6
//The Temperature Converter: It’s hot out! Let’s make a converter based on the steps here.
// a. Store a Celsius temperature into a variable.
// b. Convert it to Fahrenheit & output “NNoC is NNoF”.
// c. Now store a Fahrenheit temperature into a variable.
// d. Convert it to Celsius & output “NNoF is NNoC”.

// celsius to fahrenheit
var celsius = 25;
var fahrenheitResult = (celsius * 9 / 5) + 32;
document.write(celsius + "°C is " + fahrenheitResult + "°F<br>");

// fahrenheit to celsius
var fahrenheit = 70;
var celsiusResult = (fahrenheit - 32) * 5 / 9;
document.write(fahrenheit + "°F is " + celsiusResult + "°C");

// X ----------------X---------------------------X----------------------------X--------------------------------X

// Question 7
//  Write a program to implement checkout process of a shopping cart system for an e-commerce website. Store the following in variables
//a. Price of item 1
//b. Price of item 2
//c. Ordered quantity of item 1
//d. Ordered Quantity of item 2
//e. Shipping charges
// Compute the total cost & show the receipt in your browser.

// item prices and quantities
var priceItem1 = 650;
var priceItem2 = 100;
var qtyItem1 = 3;
var qtyItem2 = 7;
var shippingCharges = 100;

// calculate total cost
var totalCost = (priceItem1 * qtyItem1) + (priceItem2 * qtyItem2) + shippingCharges;

// show receipt in browser
document.write("<h1>Shopping Cart</h1>");
document.write("Price of item 1 is " + priceItem1 + "<br>");
document.write("Quantity of item 1 is " + qtyItem1 + "<br>");
document.write("Price of item 2 is " + priceItem2 + "<br>");
document.write("Quantity of item 2 is " + qtyItem2 + "<br>");
document.write("Shipping Charges " + shippingCharges + "<br><br>");
document.write("Total cost of your order is " + totalCost);




















