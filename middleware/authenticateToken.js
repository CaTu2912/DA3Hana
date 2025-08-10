const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
  const authHeader = req.headers['authorization'];
  let token = authHeader && authHeader.split(' ')[1];

  if (!token && req.cookies) {
    token = req.cookies.token;
    console.log("Token from cookie:", token);
  }

  if (!token) {
    console.log("No token found in request");
    return res.status(401).json({ error: 'Unauthorized' });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      console.log("Token verification error:", err.message);
      return res.status(403).json({ error: 'Forbidden' });
    }
    console.log("User decoded:", user);
    req.user = user;
    next();
  });
};