
## New Example

This is a simple example of an Onion news article. It uses a mobile first approach.

[View Example](https://kodosenshi.github.io/ptwdi-may/onion.html)   

- - -

**HTML**
```html
<!DOCTYPE html>
<html lang="en">
  <head>
		<title>CIA Realizes It's Been Using Black Highlighters All These Years</title>
    <link rel="stylesheet" type="text/css" href="css/onion.css" />
  </head>
  <body>
    <article>
      <header>
        <h1>CIA Realizes It's Been Using Black Highlighters All These Years</h1>
        <h2>Director Demands Investigation</h2>
        <h3>Adapted from The Onion</h3>
      </header>
      
      <div class="content">
        <img class="main-image" src="http://o.onionstatic.com/images/articles/article/1848/CIA-Realizes-C_jpg_250x1000_q85.jpg"/>

        <p>
          LANGLEY, VA report released Tuesday by the CIA's Office of the Inspector General revealed that the CIA has mistakenly obscured hundreds of thousands of pages of critical intelligence information with black highlighters.

          According to the report, sections of the documents— "almost invariably the most crucial passages"—are marred by an indelible black ink that renders the lines impossible to read, due to a top-secret highlighting policy that began at the agency's inception in 1947.

          CIA Director Porter Goss lamented the fact that the public will probably never know the particulars of several historic events, such as:
        </p>
        <ul>
          <li>The Cold War.</li>
          <li>The Civil Rights Movement.</li>
          <li>The Growth of the international drug trade.</li>
        </ul>
      </div>

      <footer>
        <h4>You might also like</h4>
        <a target="_blank" href="http://www.theonion.com/articles/cia-to-shift-focus-to-greeting-cards,4312/"> CIA To Shift Focus To Greeting Cards </a>
      </footer>
      
    </article>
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

a {
  color: #ff3300;
}

a:hover {
  color: #000000;
}

article {
  font-size: 0.8em;
  line-height: 1.5;
  padding: 0.5em;
  width: 90%;
  margin: 0 auto; /* center */
}

h1, h2, h3 {
  margin: 3px 0;
}

h1 {
  line-height: 1;
  margin-bottom: 10px;
}

h2 {
  font-size: 1em;
}

h3 {
  font-size: 0.7em;
}

.main-image {
  display: none;
  float: left;
  margin: 5px 20px 20px 0;
}

.main-image:hover {
  opacity: 0.8;
}

footer {
  clear: left;
}

/* 
  why overflow hidden here?? 
  http://stackoverflow.com/questions/710158/why-do-my-list-item-bullets-overlap-floating-elements
*/

ul {
  overflow: hidden;
}

ul li {
  line-height: 1.2;
}

p {
  line-height: 1.3;
}

@media (min-width: 469px) {
  h1 {
    font-size: 3em;
    margin-bottom: 20px;
  }

  h2 {
    font-size: 1.5em;
  }

  h3 {
    font-size: 1.17em;
  }

  article {
    font-size: 1em;
    padding: 1.5em;
    width: 80%;
  }

  .main-image {
    display: block;
  }
}

```


[Great Reference for Flexbox](https://css-tricks.com/snippets/css/a-guide-to-flexbox/)   


**CSS Grid**: Is the latest and most powerful layout tool in CSS. Its not quite ready for production but you should start learning it this year!   
[Great Reference for Grid](https://css-tricks.com/snippets/css/complete-guide-grid/)