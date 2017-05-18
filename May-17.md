### Day 11: More Javascript!!

**Lecture Slides** *(Must be logged into Canvas to see slides)*

* [Programming Problem Solving](https://canvas.instructure.com/courses/1147990/files/50430145)  
* [Logic & Loops](https://canvas.instructure.com/courses/1147990/files/50430149)  

- - -
Everything in Javascript is an Object. What is an Object? An Object is just something that has some properties, and maybe some "methods". Methods are just functions that belong to an Object. For instance the String. ```"Web Dev Class"``` is a String Object. It has both properties and Methods (Remember these are just functions but since they belong to an Object we call them methods). So we can find the length of that String using ```"Web Dev Class".length``` and it would return 13.  

![](string-length.png)   

Javascript has a lot of built-in Object types (Global Objects) that we work with, some common ones are String, Number, Date, Array. You can find all of these along with their available properies and methods here.   

* [String](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String)   
* [Number](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number)   
* [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)   
* [Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number)  
* [Complete List](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects)  

**How would I get today's Date?**     
![](new-date.png)  

For today's class the link is:  

[Codepen](https://codepen.io/kodosenshi/professor/3e762e29f721d8f4c4a3bc966c82ee57) 

- - -

## In Class Work  

**Create a function that adds 5 to a number, return that value**;

```javascript

function add5(num) {
  return num + 5;
}
```   
usage:

```
var sum = add5(10);
```
- - -

**Create a function that adds two numbers and return that value**;

```javascript

function addNum(numA, numB) {
  return numA + numB;
}
```   
usage:

```
var sum = addNum(5, 10);
```
- - -
**Create a function that has a loop that displays 0 to 20 in the console**;

```javascript

function loop() {
  for(var i = 0; i <= 20; i++) {
    console.log(i);
  }
}
```   
usage:

```
loop();
```
- - -
**Create a function that takes 2 arguments to loop through a range between those number and displays in the console**;

```javascript

function loopRange(start, end) {
  for(var i = start; i <= end; i++) {
    console.log(i);
  }
}
```   
usage:

```
loopRange(5, 20);
```
- - -
**Create a loop that iterates through the string "Web Development" and displays it in the console**;

```javascript

function loopString() {
  var string = "Web Development";
  for(var i = 0; i <= string.length; i++) {
    console.log(i, string[i]);
  }
}
```   
usage:

```
loopString(5, 20);
```
- - -
