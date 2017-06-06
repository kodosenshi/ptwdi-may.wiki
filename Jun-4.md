### Day 13: Object Oriented Programming / JQuery

**Lecture Slides** *(Must be logged into Canvas to see slides)*

* [Object-Oriented JavaScript](https://canvas.instructure.com/courses/1147990/files/50430152) 
* [JQuery](https://canvas.instructure.com/courses/1147990/files/50430153) 

- - -

[Codepen for this class](https://codepen.io/kodosenshi/professor/c734ad569e7957587d8ef594ff8177bc/)   
- - -

## Object Oriented Javascript - Constructor Functions
```
var Person = function(name) {
  var age;

  this.name = name;
  this.type = 'human';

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

Person.prototype.info = function(){
  console.log("Name:", this.name, "Type:", this.type);
}

// How can we "extend" an Object to create new objects based on another

var Robot = function(name) {
  Person.apply(this, arguments);
  this.name = name;
  this.type = 'robot';
}

Robot.prototype = Object.create(Person.prototype); // Set prototype to Person's
Robot.prototype.constructor = Robot;   // Set constructor back to Robot

person = new Person("Bob");
robot = new Robot("Boutros");

person.info(); // Name: Bob Type: human
robot.info();
```

## Using Object.create to create new objects
```
var skywalker = Object.create(Person.prototype);
skywalker.name = 'Anakin Skywalker';

// why doesn't this work?
skywalker.info();
```
