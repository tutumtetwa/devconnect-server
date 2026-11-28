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

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB error:', err));

const Post = mongoose.model('Post', { name: String, message: String });

app.get('/posts', async (req, res) => {
    const posts = await Post.find();
    res.json(posts);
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
    await post.save();
    res.status(201).send(post);
});

const PORT = process.env.PORT || 5050;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

