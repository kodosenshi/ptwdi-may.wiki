### Jul 02: Modules and Packages

**Lecture Slides** *(Must be logged into Canvas to see slides)*

* [Node Modules and Packages](https://canvas.instructure.com/courses/1147990/files/50430166) 
* [NPM Cheatsheet](https://canvas.instructure.com/courses/1147990/files/50430182) 

## Additional Resources
**[Tutorial Teachers: Node.js Module Exports](http://www.tutorialsteacher.com/nodejs/nodejs-module-exports)**  
This article provides a great explanation of module exports and comparison of module.exports and exports  

**[JavaScript Modules: A Beginner's Guide](https://medium.freecodecamp.com/javascript-modules-a-beginner-s-guide-783f7d7a5fcc#.rlk8e8n0g)**  
Good article on what modules are, what they are used for and a comparison of different module loaders.  


- - -

## Installation Steps
1. Go to [https://nodejs.org](https://nodejs.org)
2. Click the LTS download button
3. Open Installer
4. Follow prompts to complete the installation
    
- - -

**utils/math.js**

```js
module.exports = {
  add: function(n1, n2) {
    return n1 + n2;
  },
  subtract: function(n1, n2) {
    return n1 - n2;
  }
}
```

**index.js**

```js
const math = require('./utils/math');

console.log(math.add(2, 3)) // 4

```