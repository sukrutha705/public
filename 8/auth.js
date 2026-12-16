const express = require('express');
const bcrypt = require('bcrypt');

const User = require('../models/User');
const router = express.Router();

router.post('/register', async (req, res) => {
    try {
        const { username, password } = req.body;
        if (await User.findOne({ username }))
            return res.json({ message: 'Username already exists' });
        const user = new User({
            username,
            password: await bcrypt.hash(password, 10)
        });
        await user.save();
        res.json({ message: 'User registered Successfully' });

    } catch (err) {
        res.json({ message: 'Registration failed' });
    }
});

router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        const user =await User.findOne({ username });
        if (!user || !await (bcrypt.compare(password, user.password)))
            return res.json({ message: 'Invalid Credentials' });

        res.json({ message: 'Login Successful' });
    } catch (err) {
        res.json({ message: 'Login failed' });
    }
})

module.exports = router;