const express = require('express');
const router = express.Router();
const Post = require('../models/Post');

const app = express();

router.get('', async (req, res) => {
    const locals = {
        title: "My Blog",
        description: "This is the home page description"
    };

    try {
        const data = await Post.find();
        res.render('index', { locals, data });
    } catch (error) {
        console.error(error);
    }

    res.render('index', { locals });
});




router.get('/about', (req, res) => {
  res.render('about', { title: 'About' });
});

module.exports = router;