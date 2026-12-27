const express = require("express");
const router = express.Router();

const Post = require("../models/Post");

// Create a post
router.post("/", async (req, res) => {
    try {
        const { user, caption, image } = req.body;

        const post = await Post.create({
            user,
            caption,
            image
        });

        res.status(201).json(post);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get all posts
router.get("/", async (req, res) => {
    try {
        const posts = await Post.find()
            .populate("user", "username profileImage")
            .sort({ createdAt: -1 });

        res.json(posts);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Like or unlike a post
router.post("/:id/like", async (req, res) => {
    try {
        const { userId } = req.body;

        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        const alreadyLiked = post.likes
            .some(id => id.toString() === userId);

        if (alreadyLiked) {
            post.likes.pull(userId);
        } else {
            post.likes.addToSet(userId);
        }

        await post.save();

        res.json({
            message: alreadyLiked ? "Like removed" : "Post liked",
            likes: post.likes.length
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Delete a post
router.delete("/:id", async (req, res) => {
    try {
        const post = await Post.findByIdAndDelete(req.params.id);

        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        res.json({ message: "Post deleted successfully" });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;