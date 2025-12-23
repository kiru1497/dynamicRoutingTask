const express = require("express"); 

const app = express(); 
const port = 3000; 


app.get("/welcome/:username",(req,res)=>{
    const userName = req.params.username; 
    const role= req.query.role; 
    res.send(`Welcome ${userName}, your role is ${role} `)
})


app.listen(port,()=>{
    console.log("server is running"); 
})