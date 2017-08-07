### Jul 31: Express / MVC - Simple Blog

**Lecture Slides** *(Must be logged into Canvas to see slides)*
 
* [Templating](https://canvas.instructure.com/courses/1147990/files/50430163) 
* [MVC](https://canvas.instructure.com/courses/1147990/files/50430170) 


- - - 

We should be careful when working with MVC and geting stuck on a specific definition. There are many variations from the traditional MVC architecture and what we use in Express is a variation. This is OK. We adapt theories to modern usage and needs. But when searching for articles on MVC don't be confused by the differences. The main purpose is to structure our application and separate concerns - and while learning, minor variations are ok as long as you're staying consistent in how you separate those concerns.  

In our variation our model does not update the view, on the controller can do that.   

#### Our simple MVC structure: 
![MVC](https://basicsofwebdevelopment.files.wordpress.com/2015/01/mvc_role_diagram.png)

If you would allow the model to update the view it would NEVER be directly but by some other means such as through events.

#### Traditional MVC and MVP using Events:   
As you can see in a traditional MVC archictecture, the model updates the view using events. Again the variation we use the view gets its data via the controller.    

![MVC - MVP Events](https://nirajrules.files.wordpress.com/2009/07/mvcmvp2.jpg?w=630)    

**Nice Article On the Google Chrome Developer site - this is closer to the pattern we've started with:    
[MVC](https://developer.chrome.com/apps/app_frameworks)**    

Think about separation of concerns when you want to use MVC and don't get bogged down in whether you are using the "right" variation of MVC.

- - - 

## In class examples   

[Blog Test App - MVC](https://github.com/kodosenshi/express-test-app/tree/mvc)   

This branch refactors the original Blog Test App using a MVC architecture.