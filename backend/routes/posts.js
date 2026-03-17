const express = require("express");
const router = express.Router();
const Post = require("../models/post");

// Create Post
router.post("/create", async (req, res) => {
    try {
        const post = new Post(req.body);
        const savedPost = await post.save();
        res.json(savedPost);
    } catch (err) {
        res.status(500).json(err);
    }
});

// Get All Posts
router.get("/", async (req, res) => {
    try {
        const posts = await Post.find().sort({ createdAt: -1 });
        res.json(posts);
    } catch (err) {
        res.status(500).json(err);
    }
});

// Like / Unlike Post
router.put("/like/:id", async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);

        if (!post.likes.includes(req.body.userId)) {
            // Like
            post.likes.push(req.body.userId);
        } else {
            // Unlike
            post.likes = post.likes.filter(
                (id) => id !== req.body.userId
            );
        }

        await post.save();
        res.json(post);

    } catch (err) {
        res.status(500).json(err);
    }
});

module.exports = router;