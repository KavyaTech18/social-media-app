const express = require("express");
const router = express.Router();
const User = require("../models/User");

router.get("/profile/:id", async (req, res) => {

    const user = await User.findById(req.params.id);

    res.render("profile", { user });
});

router.post("/follow/:id", async (req, res) => {

    const currentUser = await User.findById(
        req.session.user._id
    );

    const targetUser = await User.findById(
        req.params.id
    );

    currentUser.following.push(targetUser._id);

    targetUser.followers.push(currentUser._id);

    await currentUser.save();
    await targetUser.save();

    res.redirect("/posts");
});

module.exports = router;