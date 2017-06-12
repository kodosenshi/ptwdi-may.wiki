### Day 18: HTTP / JSON - Ajax / Promises

**Lecture Slides** *(Must be logged into Canvas to see slides)*

* [JQuery](https://canvas.instructure.com/courses/1147990/files/50430153) 
* [HTTP](https://canvas.instructure.com/courses/1147990/files/50430200) 
* [JSON - Ajax](https://canvas.instructure.com/courses/1147990/files/50430198) 
* [Promises](https://canvas.instructure.com/courses/1147990/files/50430210) 

Download Postman:   
[https://www.getpostman.com/docs/install_native](https://www.getpostman.com/docs/install_native)   

- - -

[Codepen for this class](https://codepen.io/kodosenshi/professor/d79dc051c9d1fc00c7cd81fd01dac174) 

[Example: Class Method or Object Static Methods](https://repl.it/IgLL/1)   
[Example: AJAX Repl.it for this class](https://repl.it/IgKr/0)  
[Example Updated!!: AJAX Repl.it for this class](https://repl.it/Ihh4/1)  

Follow Eric Elliot on Medium!   
[Great Article on Promises](https://medium.com/javascript-scene/master-the-javascript-interview-what-is-a-promise-27fc71e77261)
- - -

```javascript

function fetch(url) {
  return new Promise(function(resolve){
     setTimeout(function(){ 
        console.log('fetch');
		resolve('fetch');
 	 }, 2000);
  });
}

function process(previous) {
  return new Promise(function(resolve){
     setTimeout(function(){ 
        console.log(previous, 'process');
		resolve('process');
 	 }, 2000);
  });
}

function save(previous) {
  return new Promise(function(resolve){
     setTimeout(function(){ 
        console.log(previous, 'save');
		resolve('save');
 	 }, 2000);
  });
}

function handleErrors(error) {
  console.error(error);
}

fetch('test')
  .then(process)
  .then(save)
  .catch(handleErrors)
```

