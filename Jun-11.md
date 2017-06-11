### Day 16: JQuery / HTTP / JSON - Ajax

**Lecture Slides** *(Must be logged into Canvas to see slides)*

* [JQuery](https://canvas.instructure.com/courses/1147990/files/50430153) 
* [HTTP](https://canvas.instructure.com/courses/1147990/files/50430200) 
* [JSON - Ajax](https://canvas.instructure.com/courses/1147990/files/50430198) 

Download Postman:   
[https://www.getpostman.com/docs/install_native](https://www.getpostman.com/docs/install_native)   

- - -

[Codepen for this class](https://codepen.io/kodosenshi/professor/d79dc051c9d1fc00c7cd81fd01dac174) 

[Repl.it for this class](https://repl.it/IgKr/0)  
- - -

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

### Function.bind vs Function.call vs Function.apply
**Yes you'll likely be asked about this in a job interview**   

All 3 of these can change the context (owner) object   

* [https://www.w3schools.com/js/js_function_call.asp](https://www.w3schools.com/js/js_function_call.asp)   

* [http://gitmeet.com/post/this-keyword-in-javascript-and-call-vs-apply-vs-bind-concept](http://gitmeet.com/post/this-keyword-in-javascript-and-call-vs-apply-vs-bind-concept)   

* [https://codequs.com/p/r1OEfXPY/javascript-call-apply-vs-bind/](https://codequs.com/p/r1OEfXPY/javascript-call-apply-vs-bind/)