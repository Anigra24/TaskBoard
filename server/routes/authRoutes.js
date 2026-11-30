
const express = require('express');

const {
  register,
  login,
  getMe
} = require('../controllers/authController');

const authMiddleware = require('../middleware/authMiddleware');

const {
  registerValidator,
  loginValidator,
  validateRequest
} = require('../validators/authValidator');

const router = express.Router();

router.post('/register', registerValidator, validateRequest, register);

router.post('/login', loginValidator, validateRequest, login);

router.get('/me', authMiddleware, getMe);

module.exports = router;
