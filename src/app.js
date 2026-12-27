const express= require('express');

const app=express();// here  we create the express application

app.use((req,res)=>{
    res.send("this is  from server");
}) // this is the req res handler function...that means server can responsd you on this port with the help of this function for eg, if we put our port on browser then we get this msg on the browser

app.listen(3000,()=>{
    console.log('server created')
});// here we created the web server on port no 3000 
