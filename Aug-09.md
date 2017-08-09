### Aug 09: Sequelize

**Lecture Slides** *(Must be logged into Canvas to see slides)*
 
* [Sequelize](https://canvas.instructure.com/courses/1147990/files/50430176) 

- - - 

### What is an ORM?        

A way to access and manipulate your database without having to write SQL queries
* ORMs generate SQL queries for you based on your JavaScript data model
* Allows you to focus mainly on JavaScript code
* This can cut down on SQL typos and mistakes and speed development

#### [Comparison of Different ORMs for Node](https://npmcompare.com/compare/bookshelf,knex,objection,orm,sequelize)

- - -

## In Class Work  

[Blog: MVC - Sequelize](https://github.com/kodosenshi/express-test-app/tree/mvc-sequelize)   

#### Define Model   

notice the id (PRIMARY KEY) field is not defined as its automatically added.    

```js
const Article = sequelize.define('article', {
    title: { type: Sequelize.STRING, allowNull: false},
    author: { type: Sequelize.STRING, allowNull: true},
    image: Sequelize.STRING,
    description: Sequelize.STRING,
    body: Sequelize.STRING,
    featured: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false},
    showInMenu: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false, field: 'showInMenu'},
    published: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false},
}, {
  timestamps: false,
});
```   

#### Define Model   

sync database to model definition   

```js
Article.sync();
```

#### Find All From Model   

sync database to model definition (callback and promise)  

```js
function findAll(callback) {
  Article.findAll().then(articles => {
      callback(null, articles);
    }, err => {
      callback(err);
    });
}

findAll(function(err, articles) {
  if (err) {
    // do something with error
  } else {
    // do something with article
  }
})
```   

sync database to model definition promise only

```js
function findAll() {
  return Article.findAll();
}

findAll().then(function(articles) {
  // do something with article
}, function(err) {
  // do something with error
})
```
