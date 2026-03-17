const express = require("express");
const router = express.Router();
const User = require("../models/User");


// Register User
router.post("/register", async (req, res) => {

    try {

        const user = new User(req.body);
        await user.save();

        res.json(user);

    } catch (err) {

        res.status(500).json(err);

    }

});


// Get User
router.get("/:id", async (req, res) => {

    try {

        const user = await User.findById(req.params.id);
        res.json(user);

    } catch (err) {

        res.status(500).json(err);

    }

});


// Follow User
router.put("/follow/:id", async (req, res) => {

    try {

        const user = await User.findById(req.params.id);

        if (!user.followers.includes(req.body.userId)) {

            user.followers.push(req.body.userId);

        }

        await user.save();

        res.json(user);

    } catch (err) {

        res.status(500).json(err);

    }

});


module.exports = router;