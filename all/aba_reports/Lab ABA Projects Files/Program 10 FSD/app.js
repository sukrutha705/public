const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const passport = require("passport");
const bcrypt = require("bcrypt");

const User = require("./models/User");
const Student = require("./models/Student");
const authorize = require("./middleware/authorize");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// MongoDB
mongoose
  .connect("mongodb://127.0.0.1:27017/Program10")
  .then(() => console.log("MongoDB Connected"));

// Session
app.use(
  session({
    secret: "collegeSecret123",
    resave: false,
    saveUninitialized: false,
  }),
);

// Passport
require("./config/passport")(passport);
app.use(passport.initialize());
app.use(passport.session());

// Register
app.post("/register", async (req, res) => {
  try {
    const user = new User({
      username: req.body.username,
      password: await bcrypt.hash(req.body.password, 10),
      role: "user",
    });

    await user.save();
    res.json({ message: "User registered successfully" });
  } catch (err) {
    res.status(400).json({ message: "Registration failed" });
  }
});

// Login
app.post("/login", passport.authenticate("local"), (req, res) => {
  res.json({
    message: "Login successful",
    username: req.user.username,
    role: req.user.role,
  });
});

// Public route
app.get("/", (req, res) => {
  res.send("Welcome to College Management System");
});

// Admin only
app.get("/admin", authorize("admin"), (req, res) => {
  res.json({ message: "Welcome Admin. You can manage student records." });
});

// Add student - Admin only
app.post("/students", authorize("admin"), async (req, res) => {
  try {
    const student = await Student.create(req.body);

    res.json({
      message: "Student added successfully",
      student,
    });
  } catch (err) {
    res.status(400).json({ message: "Student insertion failed" });
  }
});

// View students - Admin and User
app.get("/students", authorize("admin", "user"), async (req, res) => {
  try {
    res.json({
      message: "Student records retrieved successfully",
      students: await Student.find(),
    });
  } catch (err) {
    res.status(500).json({ message: "Error retrieving student records" });
  }
});

// Delete student - Admin only
app.delete("/students/:id", authorize("admin"), async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) return res.status(404).json({ message: "Student not found" });

    res.json({
      message: "Student record deleted successfully",
      deletedStudent: student,
    });
  } catch (err) {
    res.status(500).json({ message: "Error deleting student record" });
  }
});

// Logout
app.post("/logout", (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);

    req.session.destroy(() => {
      res.json({ message: "Logged out successfully" });
    });
  });
});

// Start server
app.listen(3000, () => console.log("Server running at http://localhost:3000"));
