### Day 11: More Javascript Recap and Workshop!!

**Lecture Slides** *(Must be logged into Canvas to see slides)*

* [Programming Problem Solving](https://canvas.instructure.com/courses/1147990/files/50430145)  
* [Logic & Loops](https://canvas.instructure.com/courses/1147990/files/50430149)  

## PRACTICE PRACTICE PRACTICE!

- - -
Everything in Javascript is an Object. What is an Object? An Object is just something that has some properties, and maybe some "methods". Methods are just functions that belong to an Object. For instance the String. ```"Web Dev Class"``` is a String Object. It has both properties and Methods (Remember these are just functions but since they belong to an Object we call them methods). So we can find the length of that String using ```"Web Dev Class".length``` and it would return 13.  

Javascript has a lot of built-in Object types (Global Objects) that we work with, some common ones are String, Number, Date, Array. You can find all of these along with their available properies and methods here.   

* [String](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String)   
* [Number](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number)   
* [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)   
* [Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number)  
* [Complete List](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects)  

For today's class the link is:  

[Codepen](https://codepen.io/kodosenshi/professor/3e762e29f721d8f4c4a3bc966c82ee57) 

- - -

## In Class Work  

```
function add(n1, n2) {
  return n1 + n2;
}

function subtract(n1, n2) {
  return n1 - n2;
}

function multiply(n1, n2) {
  return n1 * n2;
}

function print(str) {
  console.log(str);
}

function divide(n1, n2) {
  if (n2 === 0) {
    console.error('Division by zero not allowed');
    return null;
  }
  return n1 / n2;
}

var Calculator = {
  add: add,
  subtract: subtract,
  multiply: function(n1, n2) {
    return n1 * n2;
  },
  divide: function(n1, n2) {
    return n1 / n2;
  }
};

Calculator.add(2, 2); // 4
Calculator.subtract(2, 2); // 0
Calculator.multiply(2, 2); // 4
Calculator.divide(2, 2); // 1

print(Calculator.add(2, 2));
print(add(multiply(5, 2), multiply(2, 3)));
```