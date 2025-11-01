import express from 'express';
import axios from 'axios';
import Search from '../models/Search.js';

const router = express.Router();

// Middleware to check authentication
const isAuthenticated = (req, res, next) => {
  if (req.isAuthenticated()) {
    return next();
  }
  return res.status(401).json({ error: 'Unauthorized. Please log in.' });
};

// POST /api/search - Search images
router.post('/', isAuthenticated, async (req, res) => {
  try {
    const { term } = req.body;
    
    if (!term || typeof term !== 'string' || term.trim().length === 0) {
      return res.status(400).json({ error: 'Search term is required' });
    }

    const searchTerm = term.trim().toLowerCase();
    const userId = req.user._id;

    // Save search to database
    const searchRecord = new Search({
      userId,
      term: searchTerm,
      timestamp: new Date()
    });
    await searchRecord.save();

    // Fetch images from Unsplash API
    const unsplashApiKey = process.env.UNSPLASH_ACCESS_KEY;
    if (!unsplashApiKey) {
      return res.status(500).json({ error: 'Unsplash API key not configured' });
    }

    const unsplashUrl = `https://api.unsplash.com/search/photos`;
    const response = await axios.get(unsplashUrl, {
      params: {
        query: searchTerm,
        per_page: 20,
        client_id: unsplashApiKey
      },
      headers: {
        'Accept-Version': 'v1'
      }
    });

    const images = response.data.results.map(img => ({
      id: img.id,
      url: img.urls.regular,
      thumb: img.urls.thumb,
      full: img.urls.full,
      description: img.description || img.alt_description || 'No description',
      width: img.width,
      height: img.height,
      photographer: img.user.name,
      photographerUrl: img.user.links.html
    }));

    res.json({
      term: searchTerm,
      count: images.length,
      images
    });
  } catch (error) {
    console.error('Search error:', error);
    if (error.response) {
      res.status(error.response.status).json({ 
        error: 'Unsplash API error', 
        message: error.response.data 
      });
    } else {
      res.status(500).json({ error: 'Internal server error' });
    }
  }
});

// Note: Top searches endpoint moved to /api/top-searches in server.js
// Keeping this route for backward compatibility (optional)
router.get('/top-searches', async (req, res) => {
  try {
    const topSearches = await Search.aggregate([
      {
        $group: {
          _id: '$term',
          count: { $sum: 1 }
        }
      },
      {
        $sort: { count: -1 }
      },
      {
        $limit: 5
      },
      {
        $project: {
          term: '$_id',
          count: 1,
          _id: 0
        }
      }
    ]);

    res.json(topSearches);
  } catch (error) {
    console.error('Top searches error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
