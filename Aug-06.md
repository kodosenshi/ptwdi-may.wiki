### Aug 06: Database Theory

**Lecture Slides** *(Must be logged into Canvas to see slides)*
 
* [Database Theory](https://canvas.instructure.com/courses/1147990/files/50430178) 

- - - 

***A database management system is important because it manages data efficiently and allows users to perform multiple tasks with ease. A database management system stores, organizes and manages a large amount of information within a single software application. Use of this system increases efficiency of business operations and reduces overall costs.***   

[What is the importance of a database management system](https://www.linkedin.com/pulse/what-importance-database-management-system-scott-aveda) 

- - - 

We'll begin to update our blog to use a database instead of an array or flat-file. What are some of the reasons we might want to do this? A quick search on Stack Exchange revealed this answer, I've added some of the responses...     

#### [Why use a database instead of just saving your data to disk?](https://softwareengineering.stackexchange.com/questions/190482/why-use-a-database-instead-of-just-saving-your-data-to-disk)

* You can query data in a database (ask it questions).
* You can look up data from a database relatively rapidly.
* You can relate data from two different tables together using JOINs.
* You can create meaningful reports from data in a database.
* Your data has a built-in structure to it.
* Information of a given type is always stored only once.
* Databases are ACID.
* Databases are fault-tolerant.
* Databases can handle very large data sets.
* Databases are concurrent; multiple users can use them at the same time without corrupting the data.
* Databases scale well.   

- - -

## In Class Work  

[Blog: MVC - Postgres](https://github.com/kodosenshi/express-test-app/tree/mvc-postgres)   

#### Create our database for our blog   

```sql
CREATE DATABASE blog;
```   

#### Tell MySQL to use our `blog` database, so sql commands we enter going forward will automatically apply just to the database `blog` until we tell MySQL to use a different database.

```sql
use blog;
```   

#### MYSQL: Create an Articles table that represents the articles defined in my/your blog  

![Articles](articles.png)

```sql
CREATE TABLE `articles` (
  `id` int(11) unsigned NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL DEFAULT '',
  `author` varchar(255) NOT NULL DEFAULT '',
  `featured` tinyint(1) NOT NULL DEFAULT '0',
  `showInMenu` tinyint(1) NOT NULL DEFAULT '0',
  `published` tinyint(1) NOT NULL DEFAULT '0',
  `image` varchar(255) DEFAULT NULL,
  `description` varchar(255) DEFAULT '',
  `body` text,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;
```

#### Now lets add Comments to our Articles

```sql
CREATE TABLE `comments` (
  `id` int(11) unsigned NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `name` varchar(255) NOT NULL DEFAULT '',
  `comment` text NOT NULL,
  `article_id` int(11) unsigned,
  FOREIGN KEY (article_id) REFERENCES articles(id) ON DELETE CASCADE
);
```   

The key part here is we've created an `article_id` column that references `articles.id`. This is called a `foreign key`. Allows us to find all comments related to a specific article. Note also `ON DELETE CASCADE `, this means when an article is deleted it will also delete the related comments. This is really important as we don't want comments not associated with an article in our database.  

Note I'm using whitespace to make the SQL statements easier to read, they don't affect the query.   

#### Add (Insert) a couple of articles

```sql
INSERT INTO articles (title, author, description, body) 
  VALUES ('My First Blog Article', 'Shaun', 'This is my first blog', 'some long html here');

INSERT INTO articles (title, author, description, body) 
  VALUES ('My Second Blog Article', 'Shaun', 'This is my first blog', 'some long html here');
```

#### Add a comment to an article

```sql
INSERT INTO comments (name, comment, article_id) 
  VALUES ('Anonymous Bill', 'This is the best blog', 1);
```

#### Select all articles with all columns   

```sql
select * from articles;
```

#### Select only 1 article with all columns   

```sql
select * from articles limit 1;
```

#### Select only 1 article with all columns by start (offset) from the 2nd article. Note: This is how we page through thousands of records. We don't return all records we return a small set, for instance 50 at a time.

```sql
select * from articles limit 1 offset 1;
```

#### Select An article by its ID with all columns (*)

```sql
select * from articles 
  where id = 1;
```

#### Select An article by its ID with only id and title columns

```sql
select id, title from articles 
  where id = 1;
```

#### Select An article by its ID with only id and title columns and all comments related to that article. 
We `join` two tables together by using the ***join*** statement.   

[Read More about Joins!!!](https://www.w3schools.com/sql/sql_join.asp)

```sql
select articles.id, articles.title, comments.name, comments.comment from articles 
  inner join comments 
  on (comments.article_id = articles.id) 
  where articles.id = 1;
```   

![Joins](joins2.png)   

