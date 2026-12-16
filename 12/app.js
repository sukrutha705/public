
const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const app = express();
app.use(express.json());

let users = [];
const secret = 'abc123';

// Register
app.post('/register', async (req, res) => {
    const password = await bcrypt.hash(req.body.password, 10);
    users.push({ username: req.body.username, password });
    res.json({ message: 'Registered' });
});

// Login
app.post('/login', async (req, res) => {
    const user = users.find(u => u.username === req.body.username);

    if (!user || !(await bcrypt.compare(req.body.password, user.password)))
        return res.json({ message: 'Invalid credentials' });

    const token = jwt.sign({ username: user.username }, secret, { expiresIn: '1h' });
    res.json({ token });
});

// Protected Route
app.get('/profile', (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];
        req.user = jwt.verify(token, secret);
        next();
    } catch {
        res.json({ message: 'Invalid or missing token' });
    }
}, (req, res) => {
    res.json({ message: 'Access granted', user: req.user });
});

app.listen(3000, () => console.log('Server running'));
