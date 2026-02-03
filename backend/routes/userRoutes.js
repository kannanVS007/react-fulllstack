const express = require('express');
const router = express.Router();
const { authUser, registerUser, refreshAccessToken, getUserProfile } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', registerUser);
router.post('/login', authUser);
router.post('/refresh', refreshAccessToken);
router.get('/profile', protect, getUserProfile);

module.exports = router;
