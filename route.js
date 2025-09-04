const express=require('express')
const app=express();
app.get('/welcome',(req,res)=>{
    res.send('<h1>Welcome to our libray page</h1>');
})
app.get('/help',(req,res)=>{
    res.send('<h1>We help to you in 24/7</h1><p>gmail:libray@gmail.com</p>');
})
app.get('/catalog',(req,res)=>{
    res.send('<h1>Welcome catalog page </h1><br><h2>Here view and explore more books.</h2>');
    console.log()
})
app.use((req,res)=>{
     res.status(404).send("404 error");
})

app.listen(3000,()=>{
    console.log("running successfully");
});


