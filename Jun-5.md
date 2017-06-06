### Day 14: Object Oriented Programming / JQuery / HTTP / JSON - Ajax

**Lecture Slides** *(Must be logged into Canvas to see slides)*

* [Object-Oriented JavaScript](https://canvas.instructure.com/courses/1147990/files/50430152) 
* [JQuery](https://canvas.instructure.com/courses/1147990/files/50430153) 
* [HTTP](https://canvas.instructure.com/courses/1147990/files/50430200) 
* [JSON - Ajax](https://canvas.instructure.com/courses/1147990/files/50430198) 

Download Postman:   
[https://www.getpostman.com/docs/install_native](https://www.getpostman.com/docs/install_native)   

- - -

[Codepen for this class](https://codepen.io/kodosenshi/professor/c734ad569e7957587d8ef594ff8177bc/)   
- - -

## Object Oriented Javascript - Constructor Functions
```
function User(fname, lname, email){
  this.fname = fname;
  this.lname = lname;
  this.email = email;
  this.name = function(){
    return this.fname + " " + this.lname;
  } 
}

User.prototype.printName = function() {
  console.log(this.name());
}

function Admin(){
  this.admin = true
  User.apply(this, arguments); // Call parent constructor with admin prototype context.
}

Admin.prototype = new User();
//Admin now has all of the traits of a User as well as its
//own admin boolean flag

bob = new Admin();
bob.admin // true

```

### Admin.prototype = new User();

```
/*
 *
 * There is some question whey we need to use
 *
 *    Admin.prototype = new User();
 *
 * well although new instances of Admin will get
 * all the properties defined in constructor of User:
 *
 *    this.fname = fname;
 *    this.lname = lname;
 *    this.email = email;
 *    this.name = function(){
 *      return this.fname + " " + this.lname;
 *    } 
 * 
 * it will not inherit any of User's properties from the prototype chain, 
 * so instance.__proto__ will be equal to 
 * Admin instance prototype and NOT User instance prototype
 * like we'd expect.
 * __proto__ is supposed to be a reference to its parent's prototype not itself
 * unless it parent doesn't exist.
 * this means its unable to look up the prototype chain for its parents
 * properties beyond Object which is its parent.
 *
 *
 * Admin.prototype = new User();
 * 
 * var bob = new Admin();
 *
 * this does the following:
 * bob.__proto__ is equal to Admin.prototype which is equal to new User();
 * bob.__proto__ = Admin.prototype = new User()
 *
 * it can now access all of User prototype properties
 * and its ancestors prototype properties

 ```
You  can test this!. Try removing the line   

```Admin.prototype = new User();```

```
var bob = new Admin('bob', 'barker');
bob.printName() // printName is undefined
```

but with that line:

```Admin.prototype = new User();```

```
var bob = new Admin('bob', 'barker');
bob.printName() // bob barker
```

#### Remember javascript uses an object instances `__proto__` property to search for properties in its parent if it doesn't find that property. Without correctly setting its prototype it will only inherit from Object!

- - -

### Function.bind vs Function.call vs Function.apply
**Yes you'll likely be asked about this in a job interview**   

All 3 of these can change the context (owner) object   

* [https://www.w3schools.com/js/js_function_call.asp](https://www.w3schools.com/js/js_function_call.asp)   

* [http://gitmeet.com/post/this-keyword-in-javascript-and-call-vs-apply-vs-bind-concept](http://gitmeet.com/post/this-keyword-in-javascript-and-call-vs-apply-vs-bind-concept)   

* [https://codequs.com/p/r1OEfXPY/javascript-call-apply-vs-bind/](https://codequs.com/p/r1OEfXPY/javascript-call-apply-vs-bind/)