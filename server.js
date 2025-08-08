//Import modules
const express = require("express");
const cors = require("cors");

//Assign express to a variable
const server = express();

//Middlewares
server.use(cors());
server.use(express.json());

//API Requests
//Get Request
server.get("/" , (req , res)=>{
    res.json({
        message: "Wecome to backend"
    });
});

//Post request
server.post("/register",(req , res)=>{
    const {username , email , password} = req.body;
    res.json({
        message : "Registration successful " + username
    });
})

//Set server listening port
port = 3000
server.listen(port, ()=>{
    console.log("Server running at http://127.0.0.1:" + port);
});