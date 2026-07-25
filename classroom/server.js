const express = require("express");
const app = express();
const users = require("./routes/user.js");
const posts = require("./routes/post.js");
const session = require("express-session");
// const cookieParser = require("cookie-parser");
const flash = require("connect-flash");
const path = require("path");




const sessionOptions = { secret: "mysupersecretsession", resave: false, saveUninitialized: true };
app.use(session(sessionOptions));



app.use(flash());

app.use((req, res, next) => {
    res.locals.successMsg = req.flash("success");
    res.locals.errorMsg = req.flash("error");
    next()
});

app.get("/register", (req, res) => {
    let { name = "ananymous" } = req.query;

    req.session.name = name;
    

    if(name === "ananymous") {
        req.flash("error", "user not registered");
    } else {
        req.flash("success", "user registered successfully!");
    }
    
    res.redirect("/hello");
});

app.get("/hello", (req, res) => {
    res.render("page.ejs", {name: req.session.name});
});

app.listen(3000, () => {
    console.log("Server is listening to 3000");
});