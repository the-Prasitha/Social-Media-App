const express = require("express");
const router = express.Router();
const Comment = require("../models/Comment");


// Create Comment
router.post("/create", async (req, res) => {

    try {

        const comment = new Comment(req.body);

        await comment.save();

        res.json(comment);

    } catch (err) {

        res.status(500).json(err);

    }

});


// Get Comments of Post
router.get("/:postId", async (req, res) => {

    try {

        const comments = await Comment.find({ postId: req.params.postId });

        res.json(comments);

    } catch (err) {

        res.status(500).json(err);

    }

});


module.exports = router;