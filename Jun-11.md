### Day 16: JQuery / HTTP / JSON - Ajax

**Lecture Slides** *(Must be logged into Canvas to see slides)*

* [JQuery](https://canvas.instructure.com/courses/1147990/files/50430153) 
* [HTTP](https://canvas.instructure.com/courses/1147990/files/50430200) 
* [JSON - Ajax](https://canvas.instructure.com/courses/1147990/files/50430198) 

Download Postman:   
[https://www.getpostman.com/docs/install_native](https://www.getpostman.com/docs/install_native)   

- - -

[Codepen for this class](https://codepen.io/kodosenshi/professor/d79dc051c9d1fc00c7cd81fd01dac174) 

[Example: Class Methods](https://repl.it/IgLL/1)   
[Example: AJAX Repl.it for this class](https://repl.it/IgKr/0)  
- - -

## Class Methods vs Instance Methods

So far we have been creating methods that are added to an instance of our objects. for instance the move method below is an instance methods, every instance has this function and we call this method from an instance of Car not Car itself:      

```
function Car() {
    this.move = function() {

    }
}

var toyota = new Car();
toyota.move();
```    

But we can add methods directly to Car and we call these Class Methods. This is different from instance methods in that they have no relationship to the created instances. Since everything is javascript is an Object, a class method is just a property of the Car object but it can not reference the `this` property since it has no relationship to the created instances.  

```
function Car() {
    if(!Car.cars || !Car.cars.length) {
        Car.cars = [];
    }
    this.getNumCars = function() {
        console.log(Car.getNumberOfCars()) // 1, YES!! Why?
    }
    Car.cars.push(this);
}

Car.getNumberOfCars = function() {
    return Car.cars.length;
}

Car.printCars = function() {
    console.log(this.cars) // NO - ERROR!! Why?
}

var toyota = new Car();
Car.getNumberOfCars() // 1
```  

## jQuery

A page can't be manipulated safely until the document is "ready." jQuery detects this state of readiness for you. Code included inside $( document ).ready() will only run once the page Document Object Model (DOM) is ready for JavaScript code to execute. Code included inside $( window ).on( "load", function() { ... }) will run once the entire page (images or iframes), not just the DOM, is ready.   

```
$( document ).ready(function() {
    console.log( "ready!" );
});

// Shorthand for $( document ).ready()
$(function() {
    console.log( "ready!" );
});

```

### Handling events with JQuery
[https://learn.jquery.com/events/introduction-to-events/](https://learn.jquery.com/events/introduction-to-events/)   

```
$('body').on('click', function() {
    console.log(this);
});
```

### Delegating   
[https://learn.jquery.com/events/introduction-to-events/#event-delegation](https://learn.jquery.com/events/introduction-to-events/#event-delegation)    

When you have a large number of elements you want to add click events to say a large list of items, then its most efficient to "delegate" the event to a parent element. Here we want the `p` tag elements to have a click event, but there might be many dozens on the page. Therefore we delegate that to the `body` tag element. This works because of event bubbling, which simply means events 'bubble' up to their parents and each is able to recieve and cancel the event. 

For the example below, when a user clicks a `p` element the event bubbles up through the dom eventually making its way to the body which is the parent of all content elements on the page. We're able to get both the `body` and `p` tag that was clicked through 

```
$('body').on('click', 'p', function(e) {
    console.log(e.target); // what is the difference between target and currentTarget??
    console.log(e.currentTarget);
});

```

### AJAX
AJAX is a client-side script that communicates to and from a server/database without the need for a postback or a complete page refresh. Or the method of exchanging data with a server, and updating parts of a web page – without reloading the entire page.

![Ajax Image From Wikipedia](https://www.w3schools.com/xml/ajax.gif)   

Ajax is based on **XMLHttpRequest**   
[https://developer.mozilla.org/en-US/docs/Web/API/XMLHttpRequest](https://developer.mozilla.org/en-US/docs/Web/API/XMLHttpRequest)   

> "Use XMLHttpRequest objects to interact with servers. You can retrieve data from a URL without having to do a full page refresh. This enables a Web page to update just part of a page without disrupting what the user is doing.  XMLHttpRequest is used heavily in AJAX programming."

### AJAX with JQuery
[https://learn.jquery.com/ajax/jquery-ajax-methods/](https://learn.jquery.com/ajax/jquery-ajax-methods/)     

One of the most frequent usages for JQuery is handling AJAX. JQuery does this very well, abstracting away the differences in how browsers implement this functionality.   

```
$.ajax({
  type: "GET",
  url: 'http://www.omdbapi.com/',
  data: {
    apiKey: '1a18ddb3',
    t: 'top gun'
  },
  success: function (response) {
      console.log(response);
  }, 
  error: function (xhr, status) {
      console.log(status);
  }
});
```

- - -

## AJAX Movie Example
[https://repl.it/IgKr/33](https://repl.it/IgKr/33)

#### HTML

```html
<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width">
    <title>repl.it</title>
    <link href="index.css" rel="stylesheet" type="text/css" />
  </head>
  <body>
    <script src="index.js"></script>
    <input name="q">
    <button class="searchbtn">Search</button>
    <div id="playlist">
      <div class="movie">
        <h4></h4>
        <p></p>
      </div>
    </div>
  </body>
</html>
```

#### CSS

```css
#playlist {
  max-width: 80%;
  border: 1px solid #efefef;
  padding: 10px;
  margin-top: 30px;
  display: none;
}

#playlist.hasMovies {
  display: block;
}

.movie {
  border-bottom: 1px solid;
  padding-bottom: 30px;
}

.movie:after {
  content: "";
  display: table;
  clear: both;
}

.movie img {
  float: left;
  margin-right: 10px;
  max-width: 50%;
}
```

#### JS

```js
var $ = require('jquery');

$(function(){
  
  // THIS SEARCH DOES 2 MAIN THINGS!! IT SEARCHES AND IT RENDERS THE RESULTS
  // SHOULDN'T OUR FUNCTION DO 1 THING??
  // WE SHOULD MOVE THE RENDER PART INTO ITS OWN FUNCTION.
  // OUR RENDER FUNCTION SHOULD TAKE AN OBJECT AS AN ARGUMENT WITH THESE PROPERTIES
  /* 
    render({
       title,
       plot,
       poster
    });
  */
  
  function search(title) {
      $.ajax({
        type: "GET",
        url: 'https://www.omdbapi.com/',
        data: {
          apiKey: '1a18ddb3',
          t: title
        },
        success: function (response) {
          
          // if no movie found
          if(typeof response.Title === 'undefined') {
            $("#playlist").removeClass('hasMovies');
            return;
          }
          var playlist = document.getElementById('playlist');
          var movieElem = playlist.querySelector('.movie');
          var titleElem = playlist.querySelector('h4');
          var copyElem = playlist.querySelector('p');
          titleElem.innerText = response.Title;
          copyElem.innerText = response.Plot;
          
          $("#playlist").addClass('hasMovies');
          
          // remove the old image before adding a new one
          // you could just update the src of the old image too!
          // this is something you should test to see which way you
          // prefer
          
          $("#playlist img").remove();
          
          if(typeof response.Poster !== 'undefined') {
            var img = document.createElement('img');
            img.src = response.Poster;
            $(movieElem).prepend($(img));
          }
          
        }, 
        error: function (xhr, status) {
            console.log(status);
        }
      });
  }
  
  // these both do the same thing! Can't we move have both of these
  // call the same function??
  
  $('.searchbtn').on('click', function(){
    search($('[name=q]').val())
  })
  
  $('[name=q]').on('keyup', function(){
    search($('[name=q]').val())
  })
})
```