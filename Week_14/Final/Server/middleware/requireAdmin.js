const User = require("../models/User");

async function requireAdmin(req, res, next) {
  try {
    const user = await User.findById(req.user.id);

    if (!user || user.email !== "admin@email.com") {
      return res.status(403).json({
        message: "Administrator access required.",
      });
    }

    next();
  } catch (error) {
    res.status(500).json({
      message: "Unable to verify permissions.",
    });
  }
}

module.exports = requireAdmin;
