### Day 3: Basic CSS Recap, CSS Fundamentals Part 2

**Lecture Slides** *(Must be logged into Canvas to see slides)*

* [CSS Layout](https://canvas.instructure.com/courses/1147990/modules/items/12258747)
* [CSS Resets](https://canvas.instructure.com/courses/1147990/modules/items/12258748)  
- - -
**Some Reference Sites**  

**[Liquid / Adapative Layouts](http://www.liquidapsive.com/)**  
**[This is Responsive Site](http://bradfrost.github.io/this-is-responsive/)**  
**[9 Gifs about Responsive](https://www.fastcodesign.com/3038367/9-gifs-that-explain-responsive-design-brilliantly)**    
**[Eric Myer Reset](http://meyerweb.com/eric/tools/css/reset/index.html)**  
- - -
Which is a fluid layout? Which is an adaptive layout?   
![Fluid/Adaptive Layouts](https://cdn.css-tricks.com/wp-content/uploads/2015/11/rwd-vs-adapt-example.gif "Fluid/Adaptive Layouts")

- - -
There is some discussion in the definition of Responsive vs Adapative Design. Please do some research to figure out what you think the differences are, or if there are any differences.
- - -
**Homework** 

* [Continue News Article](https://canvas.instructure.com/courses/1147990/assignments/6123602)
Use skills learned from CSS Layouts and Resets to enhance News Article  

* [Continue Personal Website: About Page](https://canvas.instructure.com/courses/1147990/assignments/6123605)
Use skills learned from CSS Layouts and Resets to enhance About Page  

* [Instructor's News Article Example](https://github.com/kodosenshi/ptwdi-may/wiki/May-7-news)

- - -
## In Class Work  

I've added a complete example of what we talked about today. The code for this example is below, you can also find the code in this repo! Start to poke around, we'll be getting into git and github this week!! This example includes a fixed header, using floats for an image gallery, media queries for responsive/adaptive layouts and a couple other tricks. Be sure to read the comments in the code!! Also resize the window and pay attention to how the layout changes at different sizes (these are called Breakpoints). 

[https://kodosenshi.github.io/ptwdi-may/css-layout.html](https://kodosenshi.github.io/ptwdi-may/css-layout.html)  

**Advanced Layout using Flexbox**   
[https://github.com/kodosenshi/ptwdi-may/wiki/May-7-flexbox](https://github.com/kodosenshi/ptwdi-may/wiki/May-7-flexbox)

- - -
Below is an screenshot of an example for iPhone 5 taken from Chrome in emulation mode. Learn how to use this! Its great for simple responsive debugging when you don't have a device or a simulator.    

![Adaptive Layouts - with 3 Breakpoints](gallery-layout.png "Fluid/Adaptive Layouts")
- - -
**HTML**


```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>My Title</title>
    <link href="css-layout.css" rel="stylesheet">
  </head>
  <body>
    <header class="main-header">
      <h1 class="main-header-title">CSS Layout and Positioning</h1>
      <p class="main-header-subtitle">This header has fixed positioning</p>
    </header>
    <section class="main-section">
      <div class="image-gallery">
        <img class="image-gallery-item" src="computer.png" alt="Computer">
        <img class="image-gallery-item" src="computer.png" alt="Computer">
        <img class="image-gallery-item" src="computer.png" alt="Computer">
        <img class="image-gallery-item" src="computer.png" alt="Computer">
        <img class="image-gallery-item" src="computer.png" alt="Computer">
        <img class="image-gallery-item" src="computer.png" alt="Computer">
        <img class="image-gallery-item" src="computer.png" alt="Computer">
        <img class="image-gallery-item" src="computer.png" alt="Computer">
        <img class="image-gallery-item" src="computer.png" alt="Computer">
        <img class="image-gallery-item" src="computer.png" alt="Computer">
        <img class="image-gallery-item" src="computer.png" alt="Computer">
      </div>
      <div class="info">
        <p>Sed ut unde omnis iste natus error sit voluptatem 
        accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae 
        ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
        
        <p>Sed ut unde omnis iste natus error sit voluptatem 
        accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae 
        ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
        
        <p>Sed ut unde omnis iste natus error sit voluptatem 
        accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae 
        ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
      </div>
    </div>
  </body>
</html>

```

**CSS**  
Please read through this source code and notice comments on "resets" and "clearfix". I've also added some media queries for Responsive/Adaptive Layouts, this specific approach is called "Desktop first" we'll discuss this in the next class - but please read up before then. There is also a trick for "box-sizing", do some research to determine what this does. Resize the browser to see how the layout "adapts" to those size changes and think how this might affect how the layout looks on tablet and mobile devices.

```css
/*
  We will learn more about this but we want to 
  reset the browser's (user-agent's) default styles
  You determine what styles you reset, but below is a starting point.

  https://canvas.instructure.com/courses/1147990/files/50430132
*/

html, body, div, span, h1, h2, h3, h4, h5, h6,
section, img, audio, video {
  margin: 0;
  padding: 0;
}

footer, header, section {
  display: block;
}

body {
  line-height: 1;
}

/* END RESET */

* {
  box-sizing: inherit;
}

body {
  margin: 0;
  padding: 0;
  padding-top: 75px;
  box-sizing: border-box;
}

.main-header {
  font-family: Arial, sans-serif;
  position: fixed;
  top: 0;
  width: 100%;
  height: 75px;
  padding: 10px;
  background-color: rgba(0, 0, 0, 0.9);
  color: #ffffff;
  text-align: center;
}

.main-header-title {
  margin: 5px;
}

.main-header-subtitle {
  font-size: 14px;
  font-weight: bolder;
  margin: 0;
}

.main-section {
  width: 962px;
  margin: 0 auto;
}

.image-gallery {
  clear: both;
  margin-top: 50px;
}

/* 
  This uses a self clearing trick 
  https://css-tricks.com/snippets/css/clear-fix/
  Because this container contains floated items,
  If we want this contain to maintain its height
  we need to clear it. This trick is called a "clearfix".
  Without this trick .image-gallery would have no height.
*/
.image-gallery:after {
  content: "";
  display: table;
  clear: both;
}

.image-gallery-item {
  float: left;
  border: 1px solid #aaaaaa;
  margin: 0 10px 10px 0;
}

/* What am I doing here!! Ask Myself, Fizal or Baba if you can't figure it out */
.image-gallery-item:nth-child(3n) {
  margin-right: 0;
}

.info {
  font-size: 20px;
  padding: 20px;
  margin: 0 auto;
}

@media (min-width: 768px) and (max-width: 979px) {
  .main-header-title {
    font-size: 30px;
  }
  .main-section {
    width: 600px;
  }

  .image-gallery-item {
    width: 193px;
  }
}

@media (max-width: 767px) {
  .main-header-title {
    font-size: 20px;
    margin-top: 8px;
  }

  .main-header-subtitle {
    font-size: 12px;
  }

  .main-section {
    width: 400px;
  }

  .image-gallery-item {
    width: 123px;
  }
}

@media (max-width: 480px) {
  .main-header-title {
    font-size: 16px;
    margin-top: 12px;
  }

  .main-header-subtitle {
    font-size: 10px;
  }

  .main-section {
    width: 320px;
  }

  .image-gallery-item {
    width: 100px;
  }
}
```