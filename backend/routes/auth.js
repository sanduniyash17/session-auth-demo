const express = require("express");
const bcrypt = require("bcrypt");
const User = require("../models/User");
const auth = require("../middleware/auth");

const router = express.Router();

/* REGISTER (one-time use) */
router.post("/register", async (req, res) => {
  const hashed = await bcrypt.hash(req.body.password, 10);
  await User.create({ email: req.body.email, password: hashed });
  res.sendStatus(201);
});

/* LOGIN */
router.post("/login", async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user) return res.sendStatus(401);

  const ok = await bcrypt.compare(req.body.password, user.password);
  if (!ok) return res.sendStatus(401);

  req.session.userId = user._id;
  res.json({ message: "Logged in" });
});

/* PROFILE (protected) */
router.get("/profile", auth, async (req, res) => {
  const user = await User.findById(req.session.userId).select("-password");
  res.json(user);
});

/* LOGOUT */
router.post("/logout", (req, res) => {
  req.session.destroy(() => res.sendStatus(200));
});

module.exports = router;
