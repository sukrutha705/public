
const express = require('express');
const session = require('express-session');

const app = express();

app.use(express.urlencoded({ extended: true }));

app.use(session({
    secret: 'mySecretKey',
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 60000 }
}));

// Login Page
app.get('/', (req, res) => {
    res.send(`
        <form method="POST" action="/login">
            <input name="username" placeholder="Username">
            <input name="password" placeholder="Password">
            <button>Login</button>
        </form>
    `);
});

// Login
app.post('/login', (req, res) => {
    if (req.body.username === 'admin' && req.body.password === '1234') {
        req.session.username = 'admin';
        req.session.visits = 0;
        res.redirect('/dashboard');
    } else {
        res.send('Invalid Login');
    }
});

// Dashboard
app.get('/dashboard', (req, res) => {
    if (!req.session.username)
        return res.send('Please login first');

    req.session.visits++;

    res.send(`
        Welcome ${req.session.username}<br>
        Visits: ${req.session.visits}<br>
        <a href="/dashboard">Refresh</a><br>
        <a href="/logout">Logout</a>
    `);
});

// Logout
app.get('/logout', (req, res) => {
    req.session.destroy(() => {
        res.send('Logged out successfully');
    });
});

app.listen(3000, () => console.log('Server running on port 3000'));
