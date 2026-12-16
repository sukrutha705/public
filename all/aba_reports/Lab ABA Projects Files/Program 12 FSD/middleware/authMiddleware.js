const jwt = require("jsonwebtoken");
const SECRET_KEY = "mySecretKeyVVCE";

module.exports = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token)
    return res.status(401).json({
      message: "Access denied. Token missing.",
    });

  try {
    req.user = jwt.verify(token, SECRET_KEY);
    next();
  } catch (err) {
    res.status(403).json({
      message: "Invalid or expired token",
    });
  }
};
