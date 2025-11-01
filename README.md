# Image Search Application - MERN Stack Project

A full-stack image search application built with MongoDB, Express.js, React.js, and Node.js. Features OAuth authentication, Unsplash API integration, search history tracking, and top searches analytics.

## 🚀 Features

- **OAuth Authentication**: Login with Google, Facebook, or GitHub using Passport.js
- **Image Search**: Search images using Unsplash API
- **Top Searches**: View the top 5 most frequent search terms across all users
- **Multi-Select Grid**: Select multiple images with checkboxes
- **Search History**: Personal search history with timestamps for each user
- **Responsive Design**: Modern, mobile-friendly UI

## 📁 Project Structure

```
img-search/
├── client/                 # React frontend
│   ├── src/
│   │   ├── App.jsx        # Main application component
│   │   ├── App.css        # Application styles
│   │   ├── main.jsx       # React entry point
│   │   └── index.css      # Global styles
│   ├── index.html         # HTML template
│   ├── package.json       # Frontend dependencies
│   └── vite.config.js     # Vite configuration
│
├── server/                # Express backend
│   ├── models/
│   │   ├── User.js        # User model (MongoDB)
│   │   └── Search.js      # Search model (MongoDB)
│   ├── routes/
│   │   ├── auth.js        # OAuth authentication routes
│   │   ├── search.js      # Search and top searches routes
│   │   └── history.js     # Search history routes
│   ├── server.js          # Express server setup
│   └── package.json       # Backend dependencies
│
└── README.md              # This file
```

## 🛠️ Setup Instructions

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (local installation or MongoDB Atlas)
- Unsplash API access key
- OAuth credentials for Google, Facebook, and/or GitHub

### 1. Clone the Repository

```bash
git clone <repository-url>
cd img-search
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file in the `server/` directory:

```env
# Server Configuration
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
SESSION_SECRET=your-super-secret-session-key-change-this-in-production

# MongoDB
MONGODB_URI=mongodb://localhost:27017/img-search
# OR for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/img-search

# Unsplash API
UNSPLASH_ACCESS_KEY=your-unsplash-access-key

# Google OAuth
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# Facebook OAuth
FACEBOOK_APP_ID=your-facebook-app-id
FACEBOOK_APP_SECRET=your-facebook-app-secret

# GitHub OAuth
GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret
```

**Note**: You can use any combination of OAuth providers. If you don't provide credentials for a provider, that login option won't be available.

### 3. Frontend Setup

```bash
cd ../client
npm install
```

### 4. Starting the Application

**Terminal 1 - Backend:**
```bash
cd server
npm start
# or for development with auto-reload:
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## 🔑 Getting API Keys

**📖 For detailed step-by-step instructions with screenshots guidance, see [SETUP_CREDENTIALS.md](./SETUP_CREDENTIALS.md)**

### Quick Reference:

**Unsplash API (Required):**
1. Go to [Unsplash Developers](https://unsplash.com/developers)
2. Register and create a new application
3. Copy your Access Key
4. Add it to `server/.env` as `UNSPLASH_ACCESS_KEY`

**Google OAuth (Optional):**
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable Google People API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URI: `http://localhost:5000/api/auth/google/callback`
6. Copy Client ID and Client Secret to `server/.env`

**Facebook OAuth (Optional):**
1. Go to [Facebook Developers](https://developers.facebook.com/)
2. Create a new app
3. Add Facebook Login product
4. Set Valid OAuth Redirect URI: `http://localhost:5000/api/auth/facebook/callback`
5. Copy App ID and App Secret to `server/.env`

**GitHub OAuth (Optional):**
1. Go to GitHub Settings → Developer settings → OAuth Apps
2. Create a new OAuth App
3. Set Authorization callback URL: `http://localhost:5000/api/auth/github/callback`
4. Copy Client ID and Client Secret to `server/.env`

## 📡 API Endpoints

### Authentication

#### GET `/api/auth/google`
Initiate Google OAuth login

#### GET `/api/auth/google/callback`
Google OAuth callback (handled automatically)

#### GET `/api/auth/facebook`
Initiate Facebook OAuth login

#### GET `/api/auth/facebook/callback`
Facebook OAuth callback (handled automatically)

#### GET `/api/auth/github`
Initiate GitHub OAuth login

#### GET `/api/auth/github/callback`
GitHub OAuth callback (handled automatically)

#### GET `/api/auth/user`
Get current authenticated user

**Response:**
```json
{
  "authenticated": true,
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "avatar": "https://...",
    "provider": "google"
  }
}
```

#### POST `/api/auth/logout`
Logout current user

**Response:**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

### Search

#### POST `/api/search`
Search for images (requires authentication)

**Request Body:**
```json
{
  "term": "nature"
}
```

**Response:**
```json
{
  "term": "nature",
  "count": 20,
  "images": [
    {
      "id": "image_id",
      "url": "https://images.unsplash.com/...",
      "thumb": "https://images.unsplash.com/...",
      "full": "https://images.unsplash.com/...",
      "description": "Beautiful nature scene",
      "width": 4000,
      "height": 3000,
      "photographer": "Photographer Name",
      "photographerUrl": "https://unsplash.com/@..."
    }
  ]
}
```

#### GET `/api/top-searches`
Get top 5 most frequent search terms (no authentication required)

**Response:**
```json
[
  {
    "term": "nature",
    "count": 45
  },
  {
    "term": "mountains",
    "count": 32
  }
]
```

### History

#### GET `/api/history`
Get user's search history (requires authentication)

**Query Parameters:**
- `limit` (optional): Maximum number of results (default: 50)

**Response:**
```json
[
  {
    "term": "nature",
    "timestamp": "2024-01-15T10:30:00.000Z",
    "count": 3
  },
  {
    "term": "mountains",
    "timestamp": "2024-01-14T15:20:00.000Z",
    "count": 1
  }
]
```

## 📋 cURL Examples

### Check Authentication Status
```bash
curl -X GET http://localhost:5000/api/auth/user \
  -H "Cookie: connect.sid=<session_cookie>" \
  -c cookies.txt
```

### Search Images (after login)
```bash
curl -X POST http://localhost:5000/api/search/search \
  -H "Content-Type: application/json" \
  -H "Cookie: connect.sid=<session_cookie>" \
  -d '{"term":"nature"}' \
  -b cookies.txt
```

### Get Top Searches
```bash
curl -X GET http://localhost:5000/api/search/top-searches
```

### Get Search History (after login)
```bash
curl -X GET http://localhost:5000/api/history/history \
  -H "Cookie: connect.sid=<session_cookie>" \
  -b cookies.txt
```

### Logout
```bash
curl -X POST http://localhost:5000/api/auth/logout \
  -H "Cookie: connect.sid=<session_cookie>" \
  -b cookies.txt
```

## 🗄️ Database Schema

### User Collection
```javascript
{
  _id: ObjectId,
  provider: String,      // 'google', 'facebook', or 'github'
  providerId: String,    // OAuth provider's user ID
  name: String,
  email: String,
  avatar: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Search Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId,      // Reference to User
  term: String,          // Search term (lowercase)
  timestamp: Date,
  createdAt: Date,
  updatedAt: Date
}
```

## 🎨 Features in Detail

### Top Searches Banner
- Displays top 5 most searched terms across all users
- Shows search count for each term
- Clickable - clicking a term triggers a search
- Updates automatically after new searches

### Multi-Select Grid
- 4-column responsive grid layout
- Each image has a checkbox overlay
- Selected images are highlighted
- Dynamic counter shows selected image count
- Click anywhere on image to toggle selection

### Search History
- Personal search history for each user
- Shows search term, timestamp, and frequency
- Clickable items to re-search
- Displays in sidebar (desktop) or below results (mobile)

## 🚨 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running: `mongod` (local) or check Atlas connection string
- Verify `MONGODB_URI` in `.env` is correct

### OAuth Login Not Working
- Check callback URLs match exactly (including http vs https)
- Verify OAuth credentials are correct in `.env`
- Check browser console for errors

### Unsplash API Errors
- Verify `UNSPLASH_ACCESS_KEY` is set correctly
- Check API rate limits (50 requests per hour for demo apps)
- Ensure the key has proper permissions

### CORS Issues
- Ensure `CLIENT_URL` in server `.env` matches your frontend URL
- Check that credentials are being sent with requests

## 📝 Notes

- Session-based authentication is used (cookies)
- All search terms are stored in lowercase for consistency
- Images are fetched from Unsplash API (20 results per search)
- The application uses Passport.js for OAuth strategies
- Frontend uses Vite for fast development and building

## 🛡️ Security Considerations

- Never commit `.env` files to version control
- Use strong `SESSION_SECRET` in production
- Enable HTTPS in production
- Validate and sanitize all user inputs
- Use environment-specific configurations

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Built as a full-stack MERN project demonstration.

---

**Happy Searching! 🔍**