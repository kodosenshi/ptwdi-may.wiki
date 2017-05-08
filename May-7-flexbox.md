## Flexbox Example - Fluid Responsive 

This example takes the same simple image gallery and makes it more flexible using the more modern "Flexbox" layout instead of floats. If you're ready for something a bit more advanced, please read up and start using flexbox! Its definitely a more modern approach to layouts than using floats. All modern browsers (that you should care about) support flexbox. There may be some minor quirks between browser implementations so be sure to test in each browser.   

[View Flexbox Example](https://kodosenshi.github.io/ptwdi-may/flexbox.html)   

- - -

**HTML**

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>My Title</title>
    <link href="flexbox.css" rel="stylesheet">
  </head>
  <body>
    <header class="main-header">
      <h1 class="main-header-title">CSS Layout and Positioning</h1>
      <p class="main-header-subtitle">This header has fixed positioning</p>
    </header>
    <section class="main-section">
      <div class="image-gallery">
        <div class="image-gallery-item"></div>
        <div class="image-gallery-item"></div>
        <div class="image-gallery-item"></div>
        <div class="image-gallery-item"></div>
        <div class="image-gallery-item"></div>
        <div class="image-gallery-item"></div>
        <div class="image-gallery-item"></div>
        <div class="image-gallery-item"></div>
        <div class="image-gallery-item"></div>
        <div class="image-gallery-item"></div>
        <div class="image-gallery-item"></div>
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

```css
/*
  We will learn more about this but we want to 
  reset the browser's (user-agent's) default styles
  what styles you reset.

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
  width: 80%;
  margin: 0 auto;
}

.image-gallery {
  display: flex;
  flex-wrap: wrap;
  margin-top: 50px;
}

.image-gallery-item {
  box-shadow: inset 0px 0px 0px 1px rgba(0,0,0,0.75);
  border: 3px solid transparent;
  width: 33.3%;
  background-image: url(computer.png);
  background-repeat: no-repeat;
  background-size: contain;
  background-position: center;
}

.image-gallery-item:after {
  content: '';
  display: block;
  padding-top: 56%;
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
}

@media (max-width: 767px) {
  .main-section {
    width: 60%;
  }

  .image-gallery-item {
    width: 50%;
  }

  .main-header-title {
    font-size: 20px;
    margin-top: 8px;
  }

  .main-header-subtitle {
    font-size: 12px;
  }

}

@media (max-width: 480px) {
  .image-gallery-item {
    width: 100%;
  }

  .main-header-title {
    font-size: 16px;
    margin-top: 12px;
  }

  .main-header-subtitle {
    font-size: 10px;
  }
}
```


[Great Reference for Flexbox](https://css-tricks.com/snippets/css/a-guide-to-flexbox/)   


**CSS Grid**: Is the latest and most powerful layout tool in CSS. Its not quite ready for production but you should start learning it this year!   
[Great Reference for Grid](https://css-tricks.com/snippets/css/complete-guide-grid/)