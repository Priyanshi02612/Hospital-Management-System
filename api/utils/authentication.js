const jwt = require('jsonwebtoken');

const verifyToken = async (req, res, next) => {
  const token = req.body.token;
  
  if (!token) {
    res.status(401).json({
      success: false,
      message: 'You are not authenticated!',
    });
  }

  jwt.verify(token, process.env.JWT_SECRET_KEY, (error, user) => {
    if (error) {
      res.status(409).json({
        success: false,
        message: 'Token is not valid!',
      });
    }
    req.user = user;
    next();
  });
};

const verifyUser = async (req, res, next) => {
  verifyToken(req, res, next, () => {
    if (req.user.id === req.params.id || req.user.isAdmin) {
      next();
    } else {
      return res.status(403).json({
        success: false,
        message: 'Sorry, You are not authorized!',
      });
    }
  });
};

const verifyAdmin = async (req, res, next) => {
  verifyToken(req, res, () => {
    if (req.user.isAdmin) {
      next();
    } else {
      return res.status(403).json({
        success: false,
        message: 'Sorry, You are not authorized!',
      });
    }
  });
};

module.exports = { verifyToken, verifyUser, verifyAdmin };
