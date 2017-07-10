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

## Installation Steps
1. Go to [https://nodejs.org](https://nodejs.org)
2. Click the LTS download button
3. Open Installer
4. Follow prompts to complete the installation

- - - 

## In class examples   

**Normal Sum function (synchronous)**   

```js
function sum(n1, n2) {
  return n1 + n2;
}

sum(5, 6); // 11
```

**Asynchronous like Sum function: utilizing callback**   

```js
function sum(n1, n2, callback) {
  callback(n1 + n2);
}

sum(5, 6, function(val) {
  console.log(val); // 11
});
```

**Error First callback function examples**   

I call for cable installation. This takes some time to process. So it accepts 1 argument, a function to callback sometime later. When finished, it calls the callback function with an Error as the first argument and it gives me a status message as the 2nd argument.  If no Error you can pass null instead

```js
function cableInstallation(func) {
  func(null, 'Friday at 2: 400 dollars')
  // example with error
  // func(new Error('Unable to setup a time for installation'));
}
```

***USAGE:*** since `cableInstallation` takes time, I pass it a function as the first argument. That function takes 2 arguments an error if there was one as the first argument and a message as the 2nd argument.

```js
cableInstallation(function(err, priceMessage){
   if(err) {
	  console.log(err)
      return;
   }
   console.log(priceMessage)
})
```

- - - 
```js
function logistics(n1, n2, callback) {
   // calculate shipping
   try {
    throw new Error('strike');
	callback(null, n1 + n2);
   } catch (err) {
	callback(err);
   } 
}

logistics(3, 9, function(err, data) {
   if(err) {
    throw err;
   }
   console.log(data)
})
```
- - - 
```js
function logistics(type, callback) {
  try {
   if(type !== 'fedex') {
     throw new Error('Dont accept: ' + type)
   }
   callback(null, 'shipped');
  } catch (err) {
    callback(err)
  }
}

logistics('dhl', function(err, status) {
   if(err) {
    throw err;
   }
   console.log(status)
})

logistics('fedex', function(err, status) {
   if(err) {
    throw err;
   }
   console.log(status)
})
```