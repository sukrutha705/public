const express = require("express");
const session = require("express-session");

const app = express();

app.use(express.urlencoded({ extended: true }));

// Session configuration
app.use(
  session({
    secret: "mySecretKey",
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 60000, httpOnly: true },
  }),
);

// Login page
app.get("/", (req, res) => {
  res.send(`
        <h2>Login</h2>
        <form method="POST" action="/login">
            <input name="username" placeholder="Username" required>
            <input name="password" type="password" placeholder="Password" required>
            <button>Login</button>
        </form>
    `);
});

// Login
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === "admin" && password === "1234") {
    req.session.regenerate((err) => {
      if (err) return res.send("Session error");

      req.session.username = username;
      req.session.visits = 0;
      res.redirect("/dashboard");
    });
  } else {
    res.send("Invalid username or password");
  }
});

// Dashboard
app.get("/dashboard", (req, res) => {
  if (!req.session.username)
    return res.send('Please login first. <a href="/">Login</a>');

  req.session.visits++;

  res.send(`
        <h2>Welcome ${req.session.username}</h2>
        <p>Visits: ${req.session.visits}</p>
        <a href="/dashboard">Refresh</a>
        <a href="/logout">Logout</a>
    `);
});

// Logout
app.get("/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) return res.send("Unable to logout");

    res.clearCookie("connect.sid");
    res.send("Logged out successfully");
  });
});

app.listen(3000, () => console.log("Server running on port 3000"));
