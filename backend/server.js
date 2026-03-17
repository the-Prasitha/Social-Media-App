const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const userRoutes = require("./routes/users");
const postRoutes = require("./routes/posts");
const commentRoutes = require("./routes/comments");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/socialmedia")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.use("/users", userRoutes);
app.use("/posts", postRoutes);
app.use("/comments", commentRoutes);

app.get("/", (req,res)=>{
    res.send("Social Media API Running");
});

app.listen(5000,()=>{
    console.log("Server running on port 5000");
});