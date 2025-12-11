//  1

// a: 

alert("Welcome to JavaScript!");

// // b:

var userName = prompt("What is your name?");
alert(userName);

// // c: 

var color = prompt("What is your favorite color?");
alert(color);

// // 2

// // a:

var firstName = "Huma";
var lastName = "Shahid";
alert(firstName + " " + lastName);

// // b:

var city = "Karachi";
alert("I live in " + city);

// // c:

var hobby = "Shopping";
alert("Your hobby is " + hobby);

// // 3

// // a:

var a = 20;
var b = 10;
alert(a + b);

// // b:

var marks = 80;
if (marks >= 50) {
  alert("Pass");
}
 else {
  alert("Fail");
}

// // c:

var age = 25;
if (age > 18) {
  alert("You are an adult");
}

// // 4

// // a:

var myName = "Huma";
var age_1 = 20;
var $city = "Karacjhi";
alert("Legal variable names created");

// // b:

alert("Examples of illegal names: 1name, user-name, my variable");

// // c:

var a = ["myName", "age_1", "$city"];
alert(a);

// // 5

// // a:

var x = 30;
var y = 40;
alert("Sum: " + (x + y));
alert("Difference: " + (x - y));

// // b:

var a = 15;
var b = 6;

alert("Product: " + (a * b));
alert("Quotient: " + (a / b));
alert("Remainder: " + (a % b));

// // c:

var num = 10;
num++;
alert(num);

// //  6

// // a:

var num = 12;
num++
num--
alert("Value: " + num);

// // b:

var x = 30;
x += 5
x -= 10
alert("Value: " + x);

// // c:

var a = 8;
a *= 3
a /= 4
alert("Final result: " + a);

// //  7

// // a:

var a = 5;
var b = 10;
var c = 2;
var result = (a + b) * c;
alert("Result: " + result);

// // b:

var x = 4;
var y = 6;
var z = 3;

var answer = x + y * z - 2;
alert("Final result: " + answer);


// // c:

var a = 2;
var b = 5;
var c = 3;

var result = (a + b) * (c - 1) / (a);
alert("Calculated result: " + result);

// // 8

// // a:
var firstName = "Huma";
var lastName = "Shahid";

alert("Full Name: " + firstName + " " + lastName);

// // b:

var city = "Karachi";

alert("Welcome! You live in " + city);

// // c

var a = "Hello, ";
var b = "welcome to ";
var c = "JavaScript learning!";

alert(a + b + c);

// //  9

// // a

var color = prompt("What is your favorite color?");
alert("Your favorite color is " + color);


// //  b

var age = prompt("What is your age?");
alert("Your age " + age);

// //  c

var fruit = prompt("What is your favorite fruit?");
alert("Your favorite fruit is " + fruit);

// //  10

// // a

var num = 15;
if(num >10){
  alert("Number is greater than 10")
}

// // b

var marks = 80;
if (marks >= 50) {
  alert("Pass");

}

// // c:

var age = 15;
if (age < 18) {
  alert("Minor");
}

// // 11

// // a

var a = 10;
var b = 5;

alert(a > b);

// // b

var c = 8;
var d = 8;

if (c == d) {
    alert("Numbers are equal");
} else {
    alert("Numbers are not equal");
}

// //  c

var e = 3;
var f = 7;

alert(e <= f);

// // 12

// // a

var marks = 65;

if (marks >= 90) {
    alert("A");
} 
else if (marks >= 70) {
    alert("B");
} 
else {
    alert("C");
}

// //  b

var age = 10;

if (age < 12) {
    alert("Child");
} 
else if (age < 18) {
    alert("Teen");
} 
else {
    alert("Adult");
}

// //  c

var temp = 32;

if (temp >= 35) {
    alert("Hot");
} 
else if (temp >= 20) {
    alert("Warm");
} 
else {
    alert("Cold");
}

// //  13

// // a

var num = 8;

if (num > 0 && num % 2 === 0) {
    alert("Positive and Even");
}

// // b

var marks = 65;

if (marks >= 50 && marks <= 100) {
    alert("Valid Marks");
}

// // c

var number = 15;

if (number % 3 === 0 && number % 5 === 0) {
    alert("Divisible by 3 and 5");
}

// //  14

// // a

var age = 20;
var hasID = true;

if (age >= 18) {
    if (hasID === true) {
        alert("Allowed");
    } else {
        alert("Not Allowed");
    }
} else {
    alert("Not Allowed");
}


// // b

var num = 6;

if (num > 0){
    if (num % 2 === 0) {
        alert("Positive and Even");
    } else {
        alert("Positive but Odd");
    }
} else {
    alert("Not Positive");
}

// //  c

var marks = 60;
var extraCredit = true;
if (marks >= 50){
    if (extraCredit === true){
        alert("Pass with Extra Credit");
} 
else {
      alert("Pass");
    }
} 
else {
    alert("Fail");
// }

// // 15

// // a

var fruits = ["Apple", "Banana", "Mango", "Strawberry", "Orange"];
alert(fruits);

// // b

var numbers = [10, 20, 30, 40, 50];
alert("First: " + numbers[0]);
alert("Last: " + numbers[numbers.length - 1]);

// // c

var colors = ["Black", "Orange", "Red", "Yellow"];
alert(colors);

// //  16

// // a

var fruits = ["Apple", "Banana", "Mango"];
fruits.push("Strawberry");
alert(fruits);


// // b

var fruits = ["Apple", "Banana", "Mango"];
fruits.pop();
alert(fruits);

// // c

var h = ["B", "C", "D"];

h.unshift("A");
h.shift();    
alert(h);

// 17

// a:

var arr = ["a","c","d"]
arr.splice(1,0,"b")
console.log(arr)

// b:

var arr = ["a","b","c","d"]
arr.splice(2,1)
console.log(arr)

// c:

var arr = ["a","b","c","d"]
var array = arr.slice (0,2)
console.log(array)

// 18

// a:

for(let h=1; h<=5; h++)
alert(h)

// b:

var arr = ["Apple","Banana","Mango","Strawberry"];
for(let h=0; h<=arr.length; h++)
alert(arr[h])

// c:

for(let h=1; h<=10; h++){
if(h % 2 !== 0){
    alert(h)
}
}

// 19

// a:

var num = [3, 5, -2, 7];

for (let i = 0; i < num.length; i++) {
  if (num[i] < 0) {
    alert("Negative value: " + " " + num[i]);
    break;
  }
  alert(num[i]);
}

// b

var num = [5, 9, 13, 4];
var flag = false;

for (let i = 0; i < num.length; i++) {
  if (num[i] % 2 === 0) {
    flag = true;
  }
}
alert(flag);



// // c:

var num = [10, 25, 48, 60, 12];

for (let i = 0; i < num.length; i++) {
  if (num[i] > 50) {
    alert("Value >50: " + " " +  num[i]);
    break;
  }
}


// 20

// a:

for (let i = 1; i <= 3; i++) {
  for (let j = 1; j <= 10; j++) {
    alert(i + " x " + j + " = " + i * j);
  }
}

// b:

var num = [
  [1, 2, 3],
  [4, 5, 6]
];

for (let i = 0; i < num.length; i++) {
  for (let j = 0; j < num[i].length; j++) {
    alert(num[i][j]);
  }
}



// c:

var num1 = [1, 2];
var num2 = [10, 20];

for (let i = 0; i < num1.length; i++) {
  for (let j = 0; j < num2.length; j++) {
    alert(num1[i] + num2[j]);
  }
}


// 21

// a:

var h = "hello world";
alert(h.toUpperCase());

// // b:

var h = "HELLO WORLD";
alert(h.toLowerCase);

// // c:

var w = "hello world";
var t = w[0].toUpperCase() + w.slice(1);
alert(t);



// 22

// a:
var a = "Hello";
alert(a.length);

// b:

var b = "abcdef";
alert(b.slice(0, 3));

// c:

var c = "abcdef";
alert(c.slice(-3));

//  24



















