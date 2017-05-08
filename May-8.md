### Day 4: Advanced CSS

**Lecture Slides** *(Must be logged into Canvas to see slides)*

* [CSS Media Queries](https://canvas.instructure.com/courses/1147990/files/50430135)
* [CSS Grid Systems](https://canvas.instructure.com/courses/1147990/files/50430134)  
- - -
**Some Reference Sites**  

**[Bootstrap CSS](http://getbootstrap.com/css/)**  

What is this Bootstrap CDN used for??  
**[Bootstrap CDN](https://www.bootstrapcdn.com/)**  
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

* [Add Image Gallery To Personal Website](https://canvas.instructure.com/courses/1147990/assignments/6123592)   
Enhance the image gallery we started in class and add to your personal website. 

- - -
## In Class Work  

[Bootstrap Example Grids](http://getbootstrap.com/examples/grid/)

[Instructor Bootstrap Example](https://kodosenshi.github.io/ptwdi-may/bootstrap.html)

```html
<!DOCTYPE html>
<html lang="en">

<head>
    <title>Starting to Get Fancy! Bootstrap</title>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <link href="https://maxcdn.bootstrapcdn.com/bootstrap/3.3.7/css/bootstrap.min.css" rel="stylesheet">
    <link href="css/bootstrap.css" rel="stylesheet">
</head>

<body>
    <div class="wrapper">
        <div class="row">
            <div class="col col-md-12">.col-md-12</div>
        </div>
        <div class="row">
            <div class="col col-md-8">.col-md-8</div>
            <div class="col col-md-4">.col-md-4</div>
        </div>
        <div class="row">
            <div class="col col-md-4 col-md-offset-4">.col-md-4</div>
        </div>
        <div class="row">
            <div class="col col-md-4">.col-md-4</div>
            <div class="col col-md-4">.col-md-4</div>
            <div class="col col-md-4">.col-md-4</div>
        </div>
        <div class="row">
            <div class="col col-md-6">.col-md-6 no offset</div>
        </div>
        <div class="row">
            <div class="col col-md-6 col-md-offset-1">.col-md-6 .col-md-offset-1</div>
        </div>
        <div class="row">
            <div class="col col-md-6 col-md-offset-2">.col-md-6 .col-md-offset-2</div>
        </div>
        <div class="row">
            <div class="col 
                    col-sm-6
                    col-sm-offset-0
                    col-md-6 
                    col-md-offset-3 
                    col-lg-12 
                    col-lg-offset-0">.col-md-6 .col-md-offset-3</div>
        </div>
    </div>

</body>

</html>
```

**CSS**  
```css
.wrapper {
  width: 80%;
  margin: 0 auto;
  margin-top: 50px;
  transform: translateX(-2%);
}

.row {
  background: lightgray;
  margin-bottom: 40px;
}

.col {
  font-size: 20px;
  border: 1px solid;
  padding: 15px;
}
```