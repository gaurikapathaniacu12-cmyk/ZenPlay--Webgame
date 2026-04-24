const express = require("express");
const app = express();
const cors = require("cors");

app.use(cors());
app.use(express.json());

let users = [];
let scores = [];

app.post("/signup", (req, res) => {
    users.push(req.body);
    res.send("Signup success");
});

app.post("/login", (req, res) => {
    const user = users.find(u =>
        u.username === req.body.username &&
        u.password === req.body.password
    );
    res.send(user ? "Login success" : "Invalid user");
});

app.post("/score", (req, res) => {
    scores.push(req.body);
    res.send("Score saved");
});

app.get("/leaderboard", (req, res) => {
    res.json(scores);
});

app.listen(3000, () => console.log("Server running"));