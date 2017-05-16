### Day 11: Javascript!!

**Bash Git Prompt**  
Sometimes its helpful to see some information about your git state in your shell prompt, there are various tools out there to do this, If you'd like to use this see Fizal for help if you have trouble installing yourself.  

[https://github.com/magicmonty/bash-git-prompt](https://github.com/magicmonty/bash-git-prompt)

![](prompt.png "Git Bash Prompt")

- - -

**Lecture Slides** *(Must be logged into Canvas to see slides)*

* [Intro To Programming](https://canvas.instructure.com/courses/1147990/files/50430147)
* [Javascript Basics](https://canvas.instructure.com/courses/1147990/files/50430148)
- - -
**Some Reference Sites**  

* [Math Order Of Operations](https://www.mathsisfun.com/operation-order-pemdas.html)  
* CodePen vs JSBin vs JSFiddle [Javascript/HTML/CSS Playgrounds](https://css-tricks.com/forums/topic/codepen-jsfiddle-jsbin/)  


- - -
I'll be using Codepen as we start getting into interactive programming using Javascript. Codepen is a collaborative playground where you can quickly add code that can be shared. You'll be able to follow along easier.

For today's class the link is:  

[Codepen](https://codepen.io/kodosenshi/professor/ace7595462fbaff315ebd76e2a0de132) 

- - -   
### Pseudocode
Before coding you should be thinking about the problem you are solving and the solution to that specific problem. Using **Pseudocode** can help you clarifiy your ideas and potential problem areas.

![](pseudocode.png)   

**What is Pseudocode?**  

Pseudocode is an informal high-level description of a computer program or other algorithm. Its a way to define the simple structure of your code before actually writing formal code. For example to open a file and read each line:

```
open file into buffer
for every line in buffer
  read line
  if line is empty
    skip
  else
    print line
end for
close file
```    

Don't be afraid to use paper and pen and jot down your ideas before coding. Its much easier to figure out problems before you start coding than fixing them after coding. Use Pseudocode or whatever techniques you wish to explore ideas.

-  - -


## Data Type:  

A data type, in programming, is a classification that specifies which type of value a variable has and what type of mathematical, relational or logical operations can be applied to it without causing an error. A string, for example, is a data type that is used to classify text and an integer is a data type used to classify whole numbers.  

Can you infer the datatypes for these?:  

* `6`
* `"My string"`
* `[0, 1, 2]`
* `["0", "1", "2"]`

- - -
## In Class Work  

```javascript

// This is a line comment in Javsascript

/*
 * This is a block comment in Javascript
 * It can span as many lines as you need.
 */

// Constant values can only be set once and by convention
// we capitalize them so they're easy to recognize.
// You don't have to follow this 
// capitalization rule, its an old-school convention.
const DEFAULT_MAX_LENGTH = 10;

// This could be a const also but I wanted to show
// both const and var are just placeholders for some data.
// var you can change its value, const you can't.
var defaultMessage = " is not the user";

// this is a generic print function
// we could change this later to print to somewhere else

function print(str) {
  console.log(str);
}

function printUsername(username) {
  if ((username !== "Shaun" ) && (username !== "Bob")) {
    print(username + defaultMessage);
  } else {
    print(username);
  }
}

function truncate(str, maxLength) {
  if (maxLength === undefined) {
    maxLength = DEFAULT_MAX_LENGTH;
  }
  str = str.substr(0, maxLength) + "...";
  return str;
}

printUsername("Shaun");
printUsername("Sally");

// notice that javascript is Case sensitive
// meaning "shaun" !== "Shaun"
printUsername("shaun");
printUsername("Jon");

// Notice How I'm passing the return value
// from one function as the argument for another
// function!
print(truncate("Some really long text", 2));

// notice no 2nd argument in truncate? why?
print(truncate("Some really really really long text"));


```

You can paste this code directly in the developer tools console in Chrome or Try it in your own Codepen!

![](console.png)