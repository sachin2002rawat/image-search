# API Examples - Postman Collection

This document provides examples for testing all API endpoints. You can import these into Postman or use them with cURL.

## Setup

Before testing, ensure:
1. Server is running on `http://localhost:5000`
2. You have a valid session cookie (obtained after OAuth login)
3. For authenticated endpoints, include the session cookie in requests

## Authentication Flow

### 1. Login with Google
```
GET http://localhost:5000/api/auth/google
```
Redirects to Google OAuth. After approval, redirects back to client.

### 2. Check Authentication Status
```bash
curl -X GET http://localhost:5000/api/auth/user \
  -H "Cookie: connect.sid=<your_session_cookie>" \
  --cookie-jar cookies.txt
```

**Response:**
```json
{
  "authenticated": true,
  "user": {
    "id": "65f1234567890abcdef12345",
    "name": "John Doe",
    "email": "john@example.com",
    "avatar": "https://lh3.googleusercontent.com/...",
    "provider": "google"
  }
}
```

### 3. Logout
```bash
curl -X POST http://localhost:5000/api/auth/logout \
  -H "Cookie: connect.sid=<your_session_cookie>" \
  --cookie cookies.txt
```

## Search Endpoints

### Search Images
```bash
curl -X POST http://localhost:5000/api/search \
  -H "Content-Type: application/json" \
  -H "Cookie: connect.sid=<your_session_cookie>" \
  -d '{"term":"mountains"}' \
  --cookie cookies.txt
```

**Response:**
```json
{
  "term": "mountains",
  "count": 20,
  "images": [
    {
      "id": "LJD6U920zVo",
      "url": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4",
      "thumb": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4&w=200",
      "full": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4&w=4000",
      "description": "Mountain landscape",
      "width": 4000,
      "height": 2667,
      "photographer": "Photo by John Doe",
      "photographerUrl": "https://unsplash.com/@johndoe"
    }
  ]
}
```

### Get Top Searches
```bash
curl -X GET http://localhost:5000/api/top-searches
```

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
  },
  {
    "term": "ocean",
    "count": 28
  },
  {
    "term": "forest",
    "count": 21
  },
  {
    "term": "sunset",
    "count": 18
  }
]
```

## History Endpoints

### Get Search History
```bash
curl -X GET "http://localhost:5000/api/history?limit=20" \
  -H "Cookie: connect.sid=<your_session_cookie>" \
  --cookie cookies.txt
```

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
  },
  {
    "term": "ocean",
    "timestamp": "2024-01-13T09:15:00.000Z",
    "count": 2
  }
]
```

## Postman Collection JSON

You can import this into Postman:

```json
{
  "info": {
    "name": "Image Search API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Authentication",
      "item": [
        {
          "name": "Check User",
          "request": {
            "method": "GET",
            "header": [],
            "url": {
              "raw": "{{base_url}}/api/auth/user",
              "host": ["{{base_url}}"],
              "path": ["api", "auth", "user"]
            }
          }
        },
        {
          "name": "Logout",
          "request": {
            "method": "POST",
            "header": [],
            "url": {
              "raw": "{{base_url}}/api/auth/logout",
              "host": ["{{base_url}}"],
              "path": ["api", "auth", "logout"]
            }
          }
        }
      ]
    },
    {
      "name": "Search",
      "item": [
        {
          "name": "Search Images",
          "request": {
            "method": "POST",
            "header": [
              {
                "key": "Content-Type",
                "value": "application/json"
              }
            ],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"term\": \"nature\"\n}"
            },
            "url": {
              "raw": "{{base_url}}/api/search",
              "host": ["{{base_url}}"],
              "path": ["api", "search"]
            }
          }
        },
        {
          "name": "Top Searches",
          "request": {
            "method": "GET",
            "header": [],
            "url": {
              "raw": "{{base_url}}/api/top-searches",
              "host": ["{{base_url}}"],
              "path": ["api", "top-searches"]
            }
          }
        }
      ]
    },
    {
      "name": "History",
      "item": [
        {
          "name": "Get History",
          "request": {
            "method": "GET",
            "header": [],
            "url": {
              "raw": "{{base_url}}/api/history?limit=50",
              "host": ["{{base_url}}"],
              "path": ["api", "history"],
              "query": [
                {
                  "key": "limit",
                  "value": "50"
                }
              ]
            }
          }
        }
      ]
    }
  ],
  "variable": [
    {
      "key": "base_url",
      "value": "http://localhost:5000"
    }
  ]
}
```

## Error Responses

### Unauthorized (401)
```json
{
  "error": "Unauthorized. Please log in."
}
```

### Bad Request (400)
```json
{
  "error": "Search term is required"
}
```

### Server Error (500)
```json
{
  "error": "Internal server error"
}
```

## Testing Tips

1. **Session Management**: Use `--cookie-jar` and `--cookie` flags in cURL to maintain session
2. **Browser Testing**: Use browser DevTools Network tab to see actual requests/responses
3. **Postman**: Import the collection and set up environment variables for `base_url`
4. **Authentication**: OAuth endpoints redirect, so test them in a browser rather than Postman/cURL
