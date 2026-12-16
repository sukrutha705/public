const LocalStrategy = require("passport-local").Strategy;
const bcrypt = require("bcrypt");
const User = require("../models/User");

module.exports = (passport) => {
  passport.use(
    new LocalStrategy(async (username, password, done) => {
      const user = await User.findOne({ username });

      if (!user || !(await bcrypt.compare(password, user.password)))
        return done(null, false);

      done(null, user);
    }),
  );

  passport.serializeUser((user, done) => done(null, user.id));

  passport.deserializeUser(async (id, done) => {
    done(null, await User.findById(id));
  });
};
