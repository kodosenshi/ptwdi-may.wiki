### Jul 05: RECAP: EventEmitter and File I/O

**Lecture Slides** *(Must be logged into Canvas to see slides)*

* [Callbacks Deep Dive](https://canvas.instructure.com/courses/1147990/files/50430167) 
* [Event Emitter](https://canvas.instructure.com/courses/1147990/files/50430183) 
* [Node File I/O](https://canvas.instructure.com/courses/1147990/files/50430169) 
* [Countries Info App](https://canvas.instructure.com/courses/1147990/files/50430214) 
* [Elevator App](https://canvas.instructure.com/courses/1147990/files/50430213) 

## Workshop Files   
[Countries Info App PDF](Country_Info_App.pdf)   
[Countries Info Data (countries.json)](countries.json)   
[Elevator App PDF](Elevator_App.pdf)

## Additional Resources
**[Tutorial Teachers: Node.js Module Exports](http://www.tutorialsteacher.com/nodejs/nodejs-module-exports)**  
This article provides a great explanation of module exports and comparison of module.exports and exports  

**[JavaScript Modules: A Beginner's Guide](https://medium.freecodecamp.com/javascript-modules-a-beginner-s-guide-783f7d7a5fcc#.rlk8e8n0g)**  
Good article on what modules are, what they are used for and a comparison of different module loaders.  

- - - 

## In class examples   

Events allow objects to communicate without necessarily knowing about each other, all the examples below show that none of the objects know of the existence of the other objects, for example the cat doesn't know of the dog, there is no `cat.dog` propery, or we don't pass the dog into a method of the cat like `cat.run(dog)`. So a single emitter can have as many listeners as needed and not know of the existence of those that are listening. The emitter can pass whatever data is needed to any function thats listening for a specific event. 

What are some common use cases for emitting events? Well you've already seen that in action! In the browser when you click on an element an event is emitted and you create functions that listen like such. This says when the button is clicked execute the anonymous function. The btn is an emitter that emits the `click` event when clicked and using addEventListener adds a function to listen to that event and do something when it gets that `click`.     

```js
btn.addEventListener('click', function() {
 // handle btn clicked
})
```

```js
const EventEmitter = require('events');

const myEmitter = new EventEmitter();

function Person(emitter) {
  this.emitter = emitter;
}

const pj = new Person(myEmitter);
const andre = new Person(myEmitter);

pj.emitter.on('askQuestion', function(questionAsked){
  console.log(questionAsked)
})
andre.emitter.emit('askQuestion', 'this is my question')

```

```js
const EventEmitter = require('events');

const myEmitter = new EventEmitter();

function Person(emitter) {
  this.emitter = emitter;

}

const pj = new Person(myEmitter);
const andre = new Person(myEmitter);

const instructor = new Person(myEmitter);

pj.emitter.on('doHomework', function(ref) {
 console.log('pj will do homework using', ref);
})

instructor.emitter.emit('doHomework', 'referenceHomeworkMaterial')
```

```js
const EventEmitter = require('events');

const myEmitter = new EventEmitter();

function Cat(emitter) {
  this.emitter = emitter;
  this.run = function() {
    console.log('Im running')
  }
}

function Dog(emitter) {
  this.emitter = emitter;
}

const woof = new Dog(myEmitter);
const meow = new Cat(myEmitter);

meow.emitter.on('bark', function() {
  console.log('I should run');
  meow.run();
})

meow.emitter.on('bark', function() {
  console.log('stand and scratch');
})

woof.emitter.emit('bark');
```

We have an AC and a remote for the AC. When the remote is clicked have the AC change temp. The remote or the AC don't know of each other they communicate through the **SAME!** emitter. They must communicate through the same emitter. So all though you can create as many emitters as you want, only objects that use the same emitter can listen for the events it emits. For instance there are thousands of radio stations emitting over the radio waves but you can only **listen** to a station if you tune into the frequency it emits on. This is akin to having the same emitter in code. Otherwise it would be notice noise if you could listen to all radio stations or tv stations at the same time!

```js

const EventEmitter = require('events');

const myEmitter = new EventEmitter();

const remote = {
  emitter: myEmitter,
}

const ac = {
  emitter: myEmitter,
  changTemp: function(temp) {
    console.log(`change temp to ${temp}`);
  }
}

ac.on('changeTemp', function(temp) {
  ac.changeTemp(temp);
});

remote.emitter.emit('changeTemp', 100)
remote.emitter.emit('changeTemp', 80)

```   

Here is an example when using an emitter.   
[https://repl.it/JXlf/1](https://repl.it/JXlf/1)    

```js
const EventEmitter = require('events');

const myEmitter = new EventEmitter();

function Person(emitter) {
  this.on = emitter.on.bind(emitter);
  this.emit = emitter.emit.bind(emitter);
}

function Crowd(emitter) {
  this.on = emitter.on.bind(emitter);
  this.emit = emitter.emit.bind(emitter);
}

const shaun = new Person(myEmitter);
const ptwdi = new Crowd(myEmitter);

ptwdi.on('listen class', function(word) {
  console.log('what was said?', words);
});

shaun.emit('listen class', 'Welcome!');

```