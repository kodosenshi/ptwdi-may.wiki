### Day 14: Object Oriented Programming / JQuery / HTTP / JSON - Ajax

**Lecture Slides** *(Must be logged into Canvas to see slides)*

* [Object-Oriented JavaScript](https://canvas.instructure.com/courses/1147990/files/50430152) 
* [JQuery](https://canvas.instructure.com/courses/1147990/files/50430153) 
* [HTTP](https://canvas.instructure.com/courses/1147990/files/50430200) 
* [JSON - Ajax](https://canvas.instructure.com/courses/1147990/files/50430198) 

Download Postman:   
[https://www.getpostman.com/docs/install_native](https://www.getpostman.com/docs/install_native)   

- - -

[Codepen for this class](https://codepen.io/kodosenshi/professor/461dd62ade49e73172bc098748073b9d/)   
- - -

## Object Oriented Javascript - Constructor Functions
```
// MoviePlayer with a simple API
// play(), pause(), rewind(), toString(), getId()

// For More info: https://github.com/kodosenshi/ptwdi-may/wiki/Jun-5

function MoviePlayer(name) {
  this.name = name;
  
  // give each MoviePlayer instance a unique id
  // maybe you have multiple players on a page like Youtube
  // you need to be able to target each one separately
  // having a unique id is one of the most common ways
  // you might do this.
  // WHY DID I PUT THIS IN A var???
  // remember data that is exposed to the public
  // can be mutated (changed)
  // you can hide access to data in your object this way
  // now the public interfaces with getId() but can directly
  // access id - its now private.
  var id = new Date().getTime();
  
  this.getId = function() {
    return id;
  }
  
  // give me some basic info about this player
  this.toString = function() {
    return this.name + ": " + this.getId();
  }
  this.play = function() {
    console.log(this.toString(), 'play clicked');
  }
  this.pause = function() {
    console.log(this.toString(), 'pause clicked');
  }
  this.rewind = function() {
    console.log(this.toString(), 'rewind clicked');
  }
}

var player = new MoviePlayer("Shaun's Player");

var getActionBtn = function(type) {
  return document.querySelector('[data-action="' + type + '"]');
}

// We're repeating ourselves here and we always
// want our code "DRY" - Don't Repeat Yourself
// so how can we "DRY" up this code below ??
// We are using "bind" to change context what does this mean??
// Every function has bind, call and apply methods for changing context
// make sure you read up on this! It is a common question employers 
// ask in an interview.
getActionBtn('play').addEventListener('click', player.play.bind(player));
getActionBtn('pause').addEventListener('click', player.pause.bind(player));

// I can also use an anonymous function to interface with the player
// how is this way different than the above way? 
// And why don't we have to change context through bind?
getActionBtn('rewind').addEventListener('click', function(){
  player.rewind();
});


```


- - -

### Function.bind vs Function.call vs Function.apply
**Yes you'll likely be asked about this in a job interview**   

All 3 of these can change the context (owner) object   

* [https://www.w3schools.com/js/js_function_call.asp](https://www.w3schools.com/js/js_function_call.asp)   

* [http://gitmeet.com/post/this-keyword-in-javascript-and-call-vs-apply-vs-bind-concept](http://gitmeet.com/post/this-keyword-in-javascript-and-call-vs-apply-vs-bind-concept)   

* [https://codequs.com/p/r1OEfXPY/javascript-call-apply-vs-bind/](https://codequs.com/p/r1OEfXPY/javascript-call-apply-vs-bind/)