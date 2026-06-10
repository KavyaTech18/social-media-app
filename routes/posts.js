const express = require("express");
const router = express.Router();
const Post = require("../models/Post");

router.get("/", async (req, res) => {

    const posts = await Post.find()
        .populate("user");

    res.render("home", { posts });
});

router.post("/create", async (req, res) => {

    if (!req.session.user) {
        return res.redirect("/login");
    }

    await Post.create({
        content: req.body.content,
        user: req.session.user._id
    });

    res.redirect("/posts");
});

router.post("/like/:id", async (req, res) => {

    const post = await Post.findById(req.params.id);

    post.likes.push(req.session.user._id);

    await post.save();

    res.redirect("/posts");
});

router.post("/comment/:id", async (req, res) => {

    const post = await Post.findById(req.params.id);

    post.comments.push({
        user: req.session.user.username,
        text: req.body.comment
    });

    await post.save();

    res.redirect("/posts");
});

module.exports = router;