const mongoose = require("mongoose");

module.exports = mongoose.model("Student", {
  usn: { type: String, required: true, unique: true },
  name: String,
  branch: String,
  semester: Number,
});
