require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
const corsOptions = {
  origin: "https://devconnect-client.vercel.app",
  methods: ["GET", "POST"],
  credentials: true
};

app.use(cors(corsOptions));

mongoose.connect(process.env.MONGO_URI).then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB error:', err));

const Post = mongoose.model('Post', { name: String, message: String });

app.get('/posts', async (req, res) => {
    try {
        const posts = await Post.find().sort({ _id: 1 });
        res.json(posts);
    } catch (err) {
        console.error('GET /posts failed:', err);
        res.status(500).json({ error: 'Could not load posts' });
    }
});

app.post('/posts', async (req, res) => {
    const { name, message } = req.body || {};
    if (typeof name !== "string" || typeof message !== "string" || !name.trim() || !message.trim()) {
        return res.status(400).json({ error: "name and message are required" });
    }
    if (name.length > 80 || message.length > 1000) {
        return res.status(400).json({ error: "name max 80 chars, message max 1000 chars" });
    }
    const post = new Post({ name: name.trim(), message: message.trim() });
    try {
        await post.save();
        res.status(201).json(post);
    } catch (err) {
        console.error('POST /posts failed:', err);
        res.status(500).json({ error: 'Could not save post' });
    }
});

app.get('/health', (req, res) => res.json({ ok: true }));

const PORT = process.env.PORT || 5050;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

