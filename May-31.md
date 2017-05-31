### Day 12: Dom Manipulation / Events / Object Oriented Programming

**Lecture Slides** *(Must be logged into Canvas to see slides)*

* [JS DOM Manipulation](https://canvas.instructure.com/courses/1147990/files/50430212)  
* [Object-Oriented JavaScript](https://canvas.instructure.com/courses/1147990/files/50430152) 

- - -

Constructor Functions
```
var Person = function() {
  var age;

  this.setAge = function(val) {
    age = val;
  };

  this.getAge = function() {
    return age;
  };

  this.isValid = function() {
    return !!age;
  };
}; 

// what is the purpose of setting a property
// on the prototype vs this?
Person.prototype.setName = function(name) {
  this.name = name;
}
```