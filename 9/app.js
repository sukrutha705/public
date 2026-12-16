
const express = require('express');
const mongoose = require('mongoose');
const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const session = require('express-session');
const bcrypt = require('bcrypt');
const User = require('./models/user');

const app = express();
app.use(express.json());
mongoose.connect('mongodb://127.0.0.1:27017/PassportDB')
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.log(err));
app.use(session({
    secret: 'collegeSecret123',
    resave: false,
    saveUninitialized: false
}));

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(async (username, password, done) => {
    try {
        const user = await User.findOne({ username });
        if (!user || !(await bcrypt.compare(password, user.password)))
            return done(null, false);
        done(null, user);
    } catch (err) {
        done(err);
    }
}));
passport.serializeUser((user, done) => done(null, user.id));

passport.deserializeUser(async (id, done) => {
    try {
        done(null, await User.findById(id));
    } catch (err) {
        done(err);
    }
});
app.post('/register', async (req, res) => {
    try {
        const { username, password } = req.body;

        if (await User.findOne({ username }))
            return res.json({ message: 'Username already exists' });

        const user = new User({
            username,
            password: await bcrypt.hash(password, 10)
        });

        await user.save();
        res.json({ message: 'Registration successful' });

    } catch (err) {
        res.json({ message: 'Registration failed' });
    }
});
app.post('/login', passport.authenticate('local'), (req, res) => {
    res.json({ message: 'Login successful' });
});
app.get('/home', (req, res) => {
    if (req.isAuthenticated())
        return res.json({ message: 'Welcome to Home Page' });

    res.json({ message: 'Please login first' });
});
app.post('/logout', (req, res) => {
    req.logout(() => {
        res.json({ message: 'Logout successful' });
    });

});

app.listen(3001, () => console.log('Server running on port 3001'));
