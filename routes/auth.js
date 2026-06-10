const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const User = require("../models/User");

router.get("/register", (req, res) => {
    res.render("register");
});

router.post("/register", async (req, res) => {
    try {
        const { username, email, password } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.send("User already exists");
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await User.create({
            username,
            email,
            password: hashedPassword
        });

        res.redirect("/login");

    } catch (err) {
        console.log(err);
        res.send("Error registering user");
    }
});

router.get("/login", (req, res) => {
    res.render("login");
});

router.post("/login", async (req, res) => {
    try {
        const user = await User.findOne({
            email: req.body.email
        });

        if (!user) {
            return res.send("User not found");
        }

        const match = await bcrypt.compare(
            req.body.password,
            user.password
        );

        if (!match) {
            return res.send("Wrong password");
        }

        req.session.user = user;

        res.redirect("/posts");

    } catch (err) {
        console.log(err);
        res.send("Login error");
    }
});

module.exports = router;