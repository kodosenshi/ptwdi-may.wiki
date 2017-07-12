const EventEmitter = require('events');

const myEmitter = new EventEmitter();

function Person() {
}

function Crowd() {
  this.run = 2;
}

Crowd.prototype.run = function(){}

EventEmitter.call(Person.prototype)
Crowd.call(Person.prototype)
EventEmitter.call(Crowd.prototype)

// const shaun = new Person(myEmitter);
// const ptwdi = new Crowd(myEmitter);

// ptwdi.on('listen', function(word) {
//   console.log('what was said?', word);
// });

// shaun.emit('listen', 'Welcome!');

console.log(Person.prototype)