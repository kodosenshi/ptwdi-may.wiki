
var fs = require('fs');
//does the second parameter to `fs.readFile` look familiar?
fs.readFile('./my-file.txt', function(err, fileContents){
    console.log(err);
})
