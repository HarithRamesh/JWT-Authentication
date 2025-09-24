const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const jwt = require("jsonwebtoken");

const app = express();

const posts = [
    {
        username: "Hari",
        title: "First Post",
    },
    {
        username: "Dheeru",
        title: "Second Post",
    }
]

app.get("/posts",authenticateToken,(req,res) => {
    const usersPost = posts.filter(post => post.username === req.user.name);
    res.json(usersPost);
})

function authenticateToken(req, res, next) {
   const authHeader = req.headers['authorization'];
   const token = authHeader && authHeader.split(' ')[1];

   if(token == null) 
    return res.status(401).json({ message: "No token provided" });

   jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, user) => {
    if(err) return res.status(403).json({ message: "Invalid token" });
    req.user = user;
    next();
   })


}

app.listen(2000, () => {
    console.log("Server is running on port 2000");
})