require("dotenv").config();

const express = require("express");
const session = require("express-session");
const cookieParser = require("cookie-parser");

const app = express();

app.use(express.json());

app.use(cookieParser());

app.use(session({
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: false,
    cookie:{
        maxAge:1000*60*60
    }
}));

const userRoutes = require("./routes/users");

app.use("/users", userRoutes);

app.listen(3000,()=>{
    console.log("Servidor rodando.");
});