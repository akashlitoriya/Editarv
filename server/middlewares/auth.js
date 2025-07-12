const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  let token = null;

  // Check for token in header
  if (req.headers['authorization']) {
    const authHeader = req.headers['authorization'];
    if (authHeader.startsWith('Bearer ')) {
      token = authHeader.split(' ')[1];
    } else {
      token = authHeader;
    }
  }

  // Check for token in body
  if (!token && req.body && req.body.token) {
    token = req.body.token;
  }

  // Check for token in cookies
  if (!token && req.cookies && req.cookies.token) {
    token = req.cookies.token;
  }

  if (!token) {
    return res.status(401).json({ message: 'No token provided.' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    console.log('ERROR in auth middleware : ', err);
    return res.status(401).json({ message: 'Invalid or expired token.' });
  }
};
