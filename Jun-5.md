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