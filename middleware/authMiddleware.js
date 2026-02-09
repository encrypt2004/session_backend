const jwt = require("jsonwebtoken");

const verifyAccessToken = (req, res, next) => {
  // console.log("Auth Header:", req.headers.authorization); // ✅ yahan req valid hai

  const authHeader = req.headers["authorization"];
  if (!authHeader) return res.status(401).json({ msg: "No token" });

  const token = authHeader.split(" ")[1];

  jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, user) => {
    if (err) return res.status(403).json({ msg: "Invalid token" });
    req.user = user;
    next();
  });
};

module.exports = verifyAccessToken;
