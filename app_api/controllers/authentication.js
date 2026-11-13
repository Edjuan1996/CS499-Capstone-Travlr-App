const passport = require('passport');
const authService = require('../services/authService');

/**
 * POST /api/register
 * Registers a new user and returns a JWT.
 */
const register = async (req, res) => {
  if (!req.body.name || !req.body.email || !req.body.password) {
    return res.status(400).json({ message: 'All fields required' });
  }

  try {
    const user = await authService.createUser(
      req.body.name,
      req.body.email,
      req.body.password
    );
    const token = authService.generateToken(user);
    return res.status(200).json({ token });
  } catch (err) {
    return res.status(400).json(err);
  }
};

/**
 * POST /api/login
 * Authenticates a user and returns a JWT.
 */
const login = (req, res) => {
  if (!req.body.email || !req.body.password) {
    return res.status(400).json({ message: 'All fields required' });
  }

  passport.authenticate('local', (err, user, info) => {
    if (err) {
      return res.status(404).json(err);
    }
    if (user) {
      const token = authService.generateToken(user);
      return res.status(200).json({ token });
    } else {
      return res.status(401).json(info);
    }
  })(req, res);
};

/**
 * Middleware that verifies a JWT and attaches the user to the request.
 * Used to protect routes that require authentication.
 */
const authenticate = (req, res, next) => {
  passport.authenticate('jwt', { session: false }, (err, user, info) => {
    if (err) return next(err);
    if (!user) {
      return res.status(401).json({ message: 'Unauthorized' });
    }
    req.user = user;
    next();
  })(req, res, next);
};

module.exports = {
  register,
  login,
  authenticate
};