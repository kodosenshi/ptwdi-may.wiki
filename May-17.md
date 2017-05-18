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

<span style="color:#d94c4c">**Create a function that adds 5 to a number, return that value**</span>   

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

<span style="color:#d94c4c">**Create a function that adds two numbers and return that value**</span>   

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
<span style="color:#d94c4c">**Create a function that has a loop that displays 0 to 20 in the console**</span>   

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
<span style="color:#d94c4c">**Create a function that takes 2 arguments to loop through a range between those two numbers and displays in the console**</span>   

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
<span style="color:#d94c4c">**Create function that iterates through the string "Web Development" and displays each character in the console**</span>    

Notice `str.length - 1` (Why?)

```javascript

function loopString() {
  var str = "Web Development";
  for(var i = 0; i < str.length - 1; i++) {
    console.log(str[i]);
  }
}
```   
<span style="color:#d94c4c">usage:</span>  

```
loopString();
```
- - -
<span style="color:#d94c4c">**Create function that has one argument (a string), that you iterate and displays each character in the console**</span>

Notice `string.length - 1` (Why?)

```javascript

function loopString(str) {
  for(var i = 0; i < str.length - 1; i++) {
    console.log(str[i]);
  }
}
```   
<span style="color:#d94c4c">usage:</span>

```
loopString("Not very long string");
```
- - -
<span style="color:#d94c4c">**Create an array with the numbers 0 - 9**</span>  
```javascript
var a = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
```   
- - -
<span style="color:#d94c4c">**Create an array with the numbers 0 - 9 and show how to retrieve from the array where the value is 3**</span>  

```javascript
var a = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

a[4];
```   
- - -

<span style="color:#d94c4c">**Create an object which has a property color with a value of red, a property speed with a value of 5 and a function setSpeed with an argument to set the speed**</span>  

```javascript
var obj = {
  color: "red",
  speed: 5,
  setSpeed: function(speed) {
    // you can access properties of an object
    // from within its method
    // using the 'this' keyword.
    // 'this' is a reference to the object
    this.speed = speed;
  }
}
```   
usage:

```javascript
obj.color; // "red"
obj.speed; // 5
obj.setSpeed(20);
obj.speed; // now its 20
```
PREFER to use dot syntax but you can use literal syntax when needed.

```javascript
obj['color']; // "red"
obj['speed']; // 5
obj['setSpeed'](20);
obj['speed']; // now its 20
```

You can also substitue a variable instead of using a string directly.
```javascript

var key = 'color';
obj[key]; // "red"
```

<span style="color:#d94c4c">Why do this? **ADVANCED:** Cause sometimes you want to dynamically retrieve or set the values. For instance this loop prints the list of properties and values from the `obj` object, listed in the keys array. Say I have a huge object and I only want to display some of the properties, not all of them, this could be a way.</span>
```javascript

var keys = ['color', 'speed']; // loop through these properties
for(var i=0; i < keys.length; i++) {
  console.log(keys[i], "=", obj[keys[i]]);
}
```

![](loop.png)

- - -
## When to use `for` vs. `while` vs. `do while`

* **use for loop when you know the number of iterations**;
```
for (var i; i < 10; i++) {
  
}
```   
* **use while loop when you don't know the number of iterations**;  
```
while (!false) {

}
``` 
* **use do while loop when you must execute at least 1 loop**
```
do {

} while (!false)
``` 
