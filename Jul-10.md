### Jul 16: Express / Routing

**Lecture Slides** *(Must be logged into Canvas to see slides)*

* [Callbacks Deep Dive](https://canvas.instructure.com/courses/1147990/files/50430167) 
* [Event Emitter](https://canvas.instructure.com/courses/1147990/files/50430183) 
* [Node File I/O](https://canvas.instructure.com/courses/1147990/files/50430169) 
* [Into To Express](https://canvas.instructure.com/courses/1147990/files/50430158) 
* [Routing](https://canvas.instructure.com/courses/1147990/files/50430174) 


- - - 

## In class examples   

```js
const express = require('express');

//create an express application
cont app = express();

//define a route on `/hello/world`
app.get('/hello/world', function(request, response) {
    console.log('got request for "/hello/world"');
    response.send('hello there!');
});

//have the application listen on a specific port
app.listen(3000, function () {
    console.log('Example app listening on port 3000!');
});

```

## Parameterized Routing Example

```js
const express = require('express');
const app = express();

//define a route to greet someone by name, eg /hello/sally
app.get('/hello/:name', function(request, response) {
    console.log(`got request for "/hello/${request.params.name}"`);
    //in the above example, returns "hello sally!"
    response.send(`hello ${request.params.name}!`);
});

app.listen(3000, function () {
    console.log('Example app listening on port 3000!');
});
```

## Take a word as a parameter and returning the word reversed.

```js
const express = require('express');
const app = express();

app.get('/hello/:word', function(request, response) {

    console.log(`got request for "/hello/${request.params.word}"`);
    //in the above example, returns "hello sally!"

    response.send(`your word reversed: ${request.params.word.split("").reverse().join("")}`);
});

app.listen(3000, function () {
    console.log('Example app listening on port 3000!');
});
```