const express = require('express');
const { body, validationResult } = require('express-validator');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

// All routes require authentication
router.use(auth);

// Save typing result
router.post('/save', [
  body('wpm').isNumeric().withMessage('WPM must be a number'),
  body('accuracy').isNumeric().withMessage('Accuracy must be a number'),
  body('testText').notEmpty().withMessage('Test text is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { wpm, accuracy, testText } = req.body;

    const result = {
      wpm: parseFloat(wpm),
      accuracy: parseFloat(accuracy),
      testText
    };

    await User.findByIdAndUpdate(
      req.user._id,
      { $push: { typingHistory: result } },
      { new: true }
    );

    res.json({ message: 'Result saved successfully' });
  } catch (error) {
    console.error('Save result error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user's typing history
router.get('/history', async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('typingHistory');
    res.json({ history: user.typingHistory });
  } catch (error) {
    console.error('Get history error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user's best results
router.get('/best', async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('typingHistory');
    
    if (!user.typingHistory || user.typingHistory.length === 0) {
      return res.json({ 
        bestWpm: 0, 
        bestAccuracy: 0, 
        totalTests: 0 
      });
    }

    const bestWpm = Math.max(...user.typingHistory.map(result => result.wpm));
    const bestAccuracy = Math.max(...user.typingHistory.map(result => result.accuracy));
    const totalTests = user.typingHistory.length;

    res.json({
      bestWpm,
      bestAccuracy,
      totalTests
    });
  } catch (error) {
    console.error('Get best results error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
