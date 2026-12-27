const express = require("express");
const router = express.Router();

const User = require("../models/User");

// Get all users
router.get("/", async (req, res) => {
    try {
        const users = await User.find().select("-password");
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get user profile
router.get("/:id", async (req, res) => {
    try {
        const user = await User.findById(req.params.id)
            .select("-password");

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Follow or unfollow a user
router.post("/:id/follow", async (req, res) => {
    try {
        const { currentUserId } = req.body;

        if (currentUserId === req.params.id) {
            return res.status(400).json({
                message: "You cannot follow yourself"
            });
        }

        const currentUser = await User.findById(currentUserId);
        const targetUser = await User.findById(req.params.id);

        if (!currentUser || !targetUser) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const alreadyFollowing = currentUser.following
            .some(id => id.toString() === targetUser._id.toString());

        if (alreadyFollowing) {
            currentUser.following.pull(targetUser._id);
            targetUser.followers.pull(currentUser._id);
        } else {
            currentUser.following.addToSet(targetUser._id);
            targetUser.followers.addToSet(currentUser._id);
        }

        await currentUser.save();
        await targetUser.save();

        res.json({
            message: alreadyFollowing ? "Unfollowed" : "Following"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;