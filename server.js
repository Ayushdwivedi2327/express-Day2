const express = require("express");
const app = express(); // serever create hua hai
app.get('/',(req,res)=>{
    res.send("Hello World")
})
app.get('/about1',(req,res)=>{
    res.send("Hello ayush")
})
app.listen(3000);