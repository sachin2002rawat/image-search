import express from 'express';
import Search from '../models/Search.js';

const router = express.Router();

// Middleware to check authentication
const isAuthenticated = (req, res, next) => {
  if (req.isAuthenticated()) {
    return next();
  }
  return res.status(401).json({ error: 'Unauthorized. Please log in.' });
};

// GET /api/history - Get user's search history
router.get('/', isAuthenticated, async (req, res) => {
  try {
    const userId = req.user._id;
    const limit = parseInt(req.query.limit) || 50;
    
    const history = await Search.find({ userId })
      .sort({ timestamp: -1 })
      .limit(limit)
      .select('term timestamp')
      .lean();

    // Group by term and get the latest timestamp for each
    const groupedHistory = history.reduce((acc, search) => {
      if (!acc[search.term] || new Date(search.timestamp) > new Date(acc[search.term].timestamp)) {
        acc[search.term] = {
          term: search.term,
          timestamp: search.timestamp,
          count: (acc[search.term]?.count || 0) + 1
        };
      } else {
        acc[search.term].count += 1;
      }
      return acc;
    }, {});

    const result = Object.values(groupedHistory)
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

    res.json(result);
  } catch (error) {
    console.error('History error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
