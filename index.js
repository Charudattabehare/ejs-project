import express from "express";
import ejs from "ejs"; // Import ejs

const app = express();
const port = 3000;

// Set EJS as the view engine
app.set("view engine", "ejs");

app.get("/", (req, res) => {
    const today = new Date();
    const day = today.getDay();

    let daytype, advice;

    if (day === 0 || day === 6) {
        daytype = "the weekend";
        advice = "enjoy your time!";
    } else {
        daytype = "a weekday";
        advice = "it's time to work hard";
    }

    res.render("index", { daytype, advice }); // Ensure 'views/index.ejs' exists
});

app.listen(port, () => {
    console.log(`Server running on port ${port}.`);
});


import express from "express";

const app = express();
const port = 3000;

app.get("/", (req, res) => {
    res.send("hello world");

});
app.listen (port, ()=> {
    console.log (`Server running on port ${port}.`);
})
