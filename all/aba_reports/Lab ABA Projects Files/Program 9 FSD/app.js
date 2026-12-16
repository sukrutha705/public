const express = require("express");
const mongoose = require("mongoose");
const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const session = require("express-session");
const bcrypt = require("bcrypt");
const User = require("./models/User");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

mongoose
  .connect("mongodb://127.0.0.1:27017/PassportDB")
  .then(() => console.log("MongoDB Connected"));

app.use(
  session({
    secret: "secret",
    resave: false,
    saveUninitialized: false,
  }),
);

app.use(passport.initialize());
app.use(passport.session());

// Local Strategy
passport.use(
  new LocalStrategy(async (username, password, done) => {
    const user = await User.findOne({ username });

    if (!user || !(await bcrypt.compare(password, user.password)))
      return done(null, false);

    done(null, user);
  }),
);

// Session
passport.serializeUser((user, done) => done(null, user.id));

passport.deserializeUser(async (id, done) => {
  done(null, await User.findById(id));
});

// Register
app.post("/register", async (req, res) => {
  const { username, password } = req.body;

  if (await User.findOne({ username }))
    return res.status(409).json({ message: "Username already exists" });

  await new User({
    username,
    password: await bcrypt.hash(password, 10),
  }).save();

  res.status(201).json({ message: "User registered successfully" });
});

// Login
app.post("/login", (req, res, next) => {
  passport.authenticate("local", (err, user) => {
    if (err) return next(err);
    if (!user) return res.status(401).json({ status: "Unauthorized" });

    req.logIn(user, (err) => {
      if (err) return next(err);
      res.json({
        message: "Login successful",
        username: user.username,
      });
    });
  })(req, res, next);
});

// Protected Home
app.get("/home", (req, res) => {
  if (!req.isAuthenticated())
    return res.status(401).json({
      message: "Unauthorized. Please login first.",
    });

  res.json({
    message: "Welcome to Home Page",
    username: req.user.username,
  });
});

// Logout
app.post("/logout", (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);
    res.json({ message: "Logout successful" });
  });
});

app.listen(3001, () => console.log("Server running on port 3001"));
