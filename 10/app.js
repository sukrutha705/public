
const express = require('express');
const mongoose = require('mongoose');
const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const session = require('express-session');
const bcrypt = require('bcrypt');

const app = express();
app.use(express.json());

const User = mongoose.model('User', {
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['admin', 'user'], default: 'user' }
});

const Student = mongoose.model('Student', {
    usn: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    branch: { type: String, required: true },
    semester: { type: Number, required: true }
});

mongoose.connect('mongodb://127.0.0.1:27017/CollegeDB')
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.log(err));

// Session
app.use(session({
    secret: 'collegeSecret123',
    resave: false,
    saveUninitialized: false
}));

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

app.use(passport.initialize());
app.use(passport.session());

function authorize(...roles) {
    return (req, res, next) => {
        if (!req.isAuthenticated())
            return res.status(401).json({ message: 'Please login first' });

        if (!roles.includes(req.user.role))
            return res.status(403).json({ message: 'Access denied' });

        next();
    };
}

app.post('/register', async (req, res) => {
    try {
        const user = new User({
            username: req.body.username,
            password: await bcrypt.hash(req.body.password, 10),
            role: req.body.role || 'user'
        });

        await user.save();
        res.json({ message: 'Registration successful' });
    } catch (err) {
        res.json({ message: 'Registration failed' });
    }
});

app.post('/login', passport.authenticate('local'), (req, res) => {
    res.json({ message: 'Login successful', role: req.user.role });
});

app.get('/', (req, res) => {
    res.send('Welcome to College Management System');
});

app.get('/admin', authorize('admin'), (req, res) => {
    res.json({ message: 'Welcome Admin' });
});

app.post('/students', authorize('admin'), async (req, res) => {
    try {
        await new Student(req.body).save();
        res.json({ message: 'Student added successfully' });
    } catch (err) {
        res.json({ message: 'Student insertion failed' });
    }
});

app.get('/students', authorize('admin', 'user'), async (req, res) => {
    try {
        const students = await Student.find();
        res.json({ students });
    } catch (err) {
        res.json({ message: 'Error retrieving students' });
    }
});
app.delete('/students/:id', authorize('admin'), async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student)
            return res.json({ message: 'Student not found' });

        res.json({ message: 'Student deleted successfully' });
    } catch (err) {
        res.json({ message: 'Error deleting student' });
    }
});

app.post('/logout', (req, res) => {
    req.logout(() => res.json({ message: 'Logout successful' }));
});

app.listen(3000, () => console.log('Server running on port 3000'));
