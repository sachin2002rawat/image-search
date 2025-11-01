# Step-by-Step Guide: Getting API Keys and OAuth Credentials

This guide will walk you through getting all the credentials you need for the Image Search app. Follow each section step by step.

---

## 📋 What You Need

You'll need to get:
1. **Unsplash API Key** - For searching images
2. **Google OAuth Credentials** (optional but recommended)
3. **Facebook OAuth Credentials** (optional)
4. **GitHub OAuth Credentials** (optional)

**Note:** You only need one OAuth provider to test the app, but you can set up all three if you want.

---

## 1. Get Unsplash API Key (Required)

Unsplash provides free API access for developers.

### Step 1: Create Unsplash Account
1. Go to [Unsplash Developers](https://unsplash.com/developers)
2. Click **"Register as a developer"** or **"Sign in"** if you already have an account
3. Sign in or create a free account

### Step 2: Create an Application
1. After logging in, click **"Your apps"** or **"New Application"**
2. Click **"New Application"** button
3. Fill in the form:
   - **Application name:** `Image Search App` (or any name you like)
   - **Description:** `MERN stack image search application`
   - Accept the terms and click **"Accept terms"** or **"Create application"**

### Step 3: Get Your Access Key
1. Once your app is created, you'll see your **"Access Key"**
2. **Copy this key** - you'll need it in the next steps
3. The key looks like: `abc123def456ghi789jkl012mno345pqr678`

### Step 4: Add to Your App
Open the file `server/.env` and add:
```env
UNSPLASH_ACCESS_KEY=your-access-key-here
```
Replace `your-access-key-here` with the key you copied.

**✅ Done!** Your Unsplash setup is complete.

---

## 2. Get Google OAuth Credentials (Optional)

Google OAuth lets users log in with their Google account.

### Step 1: Go to Google Cloud Console
1. Visit [Google Cloud Console](https://console.cloud.google.com/)
2. Sign in with your Google account

### Step 2: Create a New Project
1. Click the **project dropdown** at the top (next to "Google Cloud")
2. Click **"New Project"**
3. Enter project name: `Image Search App`
4. Click **"Create"**
5. Wait a few seconds, then select your new project from the dropdown

### Step 3: Enable Google+ API
1. In the left menu, go to **"APIs & Services"** → **"Library"**
2. Search for **"Google+ API"** or **"People API"**
3. Click on **"Google People API"** (this is the newer version)
4. Click **"Enable"**
5. Wait for it to enable

### Step 4: Create OAuth Credentials
1. Go to **"APIs & Services"** → **"Credentials"**
2. Click **"+ CREATE CREDENTIALS"** at the top
3. Select **"OAuth client ID"**
4. If prompted, configure the consent screen:
   - Choose **"External"** (unless you have a Google Workspace)
   - Click **"Create"**
   - Fill in:
     - **App name:** `Image Search App`
     - **User support email:** Your email
     - **Developer contact:** Your email
   - Click **"Save and Continue"** through the steps
   - On "Scopes", click **"Save and Continue"**
   - On "Test users", click **"Save and Continue"**
   - Click **"Back to Dashboard"**

### Step 5: Create OAuth Client
1. Click **"+ CREATE CREDENTIALS"** → **"OAuth client ID"** again
2. Select **"Web application"** as application type
3. Give it a name: `Image Search Web Client`
4. Under **"Authorized redirect URIs"**, click **"ADD URI"**
5. Add: `http://localhost:5000/api/auth/google/callback`
6. Click **"Create"**

### Step 6: Get Your Credentials
1. A popup will show your **Client ID** and **Client Secret**
2. **Copy both** values (you can't see the secret again later!)
3. If you missed it, go to **"Credentials"** and click the edit icon (pencil) next to your OAuth client

### Step 7: Add to Your App
Open `server/.env` and add:
```env
GOOGLE_CLIENT_ID=your-client-id-here
GOOGLE_CLIENT_SECRET=your-client-secret-here
```
Replace with your actual values.

**✅ Done!** Google OAuth is set up.

---

## 3. Get Facebook OAuth Credentials (Optional)

Facebook OAuth lets users log in with their Facebook account.

### Step 1: Go to Facebook Developers
1. Visit [Facebook Developers](https://developers.facebook.com/)
2. Log in with your Facebook account
3. Click **"My Apps"** in the top right
4. Click **"Create App"**

### Step 2: Choose App Type
1. Select **"Consumer"** or **"None"** (for testing)
2. Click **"Next"**
3. Fill in:
   - **App display name:** `Image Search App`
   - **App contact email:** Your email
4. Click **"Create App"**
5. Complete the security check if prompted

### Step 3: Add Facebook Login
1. In the dashboard, find **"Add a product"**
2. Find **"Facebook Login"** and click **"Set Up"**
3. Choose **"Web"** as platform
4. Enter your site URL: `http://localhost:5173`
5. Click **"Save"**

### Step 4: Configure Settings
1. In the left menu, go to **"Settings"** → **"Basic"**
2. Note your **App ID** and **App Secret**
   - Click **"Show"** next to App Secret to reveal it
   - **Copy both values**
3. Go to **"Settings"** → **"Advanced"**
4. Make sure **"Require App Secret"** is enabled
5. Go to **"Facebook Login"** → **"Settings"** in left menu
6. Under **"Valid OAuth Redirect URIs"**, add:
   ```
   http://localhost:5000/api/auth/facebook/callback
   ```
7. Click **"Save Changes"**

### Step 5: Add to Your App
Open `server/.env` and add:
```env
FACEBOOK_APP_ID=your-app-id-here
FACEBOOK_APP_SECRET=your-app-secret-here
```
Replace with your actual values.

**✅ Done!** Facebook OAuth is set up.

**Note:** Facebook apps start in "Development Mode". Only you (and users you add as testers) can log in. For production, you'll need to submit your app for review.

---

## 4. Get GitHub OAuth Credentials (Optional)

GitHub OAuth lets users log in with their GitHub account.

### Step 1: Go to GitHub Settings
1. Visit [GitHub.com](https://github.com/) and log in
2. Click your **profile picture** (top right)
3. Click **"Settings"**

### Step 2: Go to Developer Settings
1. Scroll down in the left sidebar
2. Click **"Developer settings"** (at the bottom)

### Step 3: Create OAuth App
1. Click **"OAuth Apps"** in the left menu
2. Click **"New OAuth App"** or **"Register a new application"**
3. Fill in the form:
   - **Application name:** `Image Search App`
   - **Homepage URL:** `http://localhost:5173`
   - **Authorization callback URL:** `http://localhost:5000/api/auth/github/callback`
4. Click **"Register application"**

### Step 4: Get Your Credentials
1. After creating, you'll see your **Client ID**
2. Click **"Generate a new client secret"**
3. **Copy the Client Secret** immediately (you can't see it again!)
4. **Copy both** Client ID and Client Secret

### Step 5: Add to Your App
Open `server/.env` and add:
```env
GITHUB_CLIENT_ID=your-client-id-here
GITHUB_CLIENT_SECRET=your-client-secret-here
```
Replace with your actual values.

**✅ Done!** GitHub OAuth is set up.

---

## 5. Get MongoDB Connection String

You need MongoDB to store user data and search history.

### Option A: Local MongoDB (If you have it installed)
1. Make sure MongoDB is running on your computer
2. Use this in `server/.env`:
   ```env
   MONGODB_URI=mongodb://localhost:27017/img-search
   ```

### Option B: MongoDB Atlas (Free Cloud Database - Recommended)

#### Step 1: Create MongoDB Atlas Account
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Click **"Try Free"** or **"Sign Up"**
3. Create an account (it's free!)

#### Step 2: Create a Cluster
1. After signing up, select **"Build a Database"**
2. Choose **"Free"** tier (M0)
3. Choose a cloud provider and region (closest to you)
4. Click **"Create"** (it takes 1-3 minutes)

#### Step 3: Create Database User
1. Under **"Database Access"** (left menu)
2. Click **"Add New Database User"**
3. Choose **"Password"** authentication
4. Enter username and password (save these!)
5. Set user privileges: **"Read and write to any database"**
6. Click **"Add User"**

#### Step 4: Whitelist Your IP
1. Go to **"Network Access"** (left menu)
2. Click **"Add IP Address"**
3. Click **"Add Current IP Address"** (for development)
4. Or click **"Allow Access from Anywhere"** (for testing: `0.0.0.0/0`)
5. Click **"Confirm"**

#### Step 5: Get Connection String
1. Go to **"Database"** (left menu)
2. Click **"Connect"** on your cluster
3. Choose **"Connect your application"**
4. Copy the connection string
   - It looks like: `mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/`
5. Replace `<password>` with your database user password
6. Add database name at the end: `/img-search`

#### Step 6: Add to Your App
In `server/.env`:
```env
MONGODB_URI=mongodb+srv://yourusername:yourpassword@cluster0.xxxxx.mongodb.net/img-search
```

**✅ Done!** MongoDB is set up.

---

## 6. Complete .env File Setup

Now let's put everything together in one file.

### Step 1: Create .env File
1. Navigate to the `server` folder
2. Create a new file named `.env` (note the dot at the beginning)

### Step 2: Add All Your Credentials

Copy and paste this template, then fill in your values:

```env
# Server Configuration
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
SESSION_SECRET=your-random-secret-key-here-make-it-long-and-random

# MongoDB
# For local MongoDB:
# MONGODB_URI=mongodb://localhost:27017/img-search
# For MongoDB Atlas:
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/img-search

# Unsplash API (REQUIRED)
UNSPLASH_ACCESS_KEY=your-unsplash-access-key-here

# Google OAuth (Optional - remove if not using)
GOOGLE_CLIENT_ID=your-google-client-id-here
GOOGLE_CLIENT_SECRET=your-google-client-secret-here

# Facebook OAuth (Optional - remove if not using)
FACEBOOK_APP_ID=your-facebook-app-id-here
FACEBOOK_APP_SECRET=your-facebook-app-secret-here

# GitHub OAuth (Optional - remove if not using)
GITHUB_CLIENT_ID=your-github-client-id-here
GITHUB_CLIENT_SECRET=your-github-client-secret-here
```

### Step 3: Important Notes
- **SESSION_SECRET:** Generate a random string. You can use:
  - An online generator: [Random Key Generator](https://randomkeygen.com/)
  - Or just type a long random string like: `my-super-secret-key-12345-xyz-abc`
- **Don't share your .env file!** It contains secrets.
- **Don't commit .env to Git!** It should be in `.gitignore` (it already is).

---

## 7. Quick Start Checklist

✅ **Minimum Required (to get started):**
- [ ] Unsplash API Key
- [ ] MongoDB URI (local or Atlas)
- [ ] Session Secret

✅ **Optional (for full functionality):**
- [ ] At least one OAuth provider (Google, Facebook, or GitHub)
- [ ] All three OAuth providers (for multiple login options)

---

## 8. Test Your Setup

After adding all credentials:

1. **Start MongoDB** (if using local):
   ```bash
   mongod
   ```

2. **Start the backend:**
   ```bash
   cd server
   npm install  # (if not done already)
   npm run dev
   ```

3. **Start the frontend** (in a new terminal):
   ```bash
   cd client
   npm install  # (if not done already)
   npm run dev
   ```

4. **Visit the app:**
   - Open http://localhost:5173
   - Try logging in with one of your OAuth providers
   - Search for images!

---

## Troubleshooting

### "Unsplash API key not configured"
- Check that `UNSPLASH_ACCESS_KEY` is in your `.env` file
- Make sure there are no extra spaces around the `=` sign
- Restart your server after adding it

### "MongoDB connection error"
- Check your MongoDB URI is correct
- If using Atlas, make sure your IP is whitelisted
- Verify your username and password are correct

### "OAuth login not working"
- Verify callback URLs match exactly:
  - Google: `http://localhost:5000/api/auth/google/callback`
  - Facebook: `http://localhost:5000/api/auth/facebook/callback`
  - GitHub: `http://localhost:5000/api/auth/github/callback`
- Make sure you saved credentials in `.env`
- Restart your server after adding credentials

### "Cannot read property '_id' of undefined"
- Make sure you're logged in before searching
- Check that sessions are working (check browser cookies)

---

## Need Help?

- **Unsplash:** [Unsplash API Docs](https://unsplash.com/documentation)
- **Google OAuth:** [Google OAuth Docs](https://developers.google.com/identity/protocols/oauth2)
- **Facebook:** [Facebook Login Docs](https://developers.facebook.com/docs/facebook-login/)
- **GitHub:** [GitHub OAuth Docs](https://docs.github.com/en/apps/oauth-apps)

---

## Security Reminders

⚠️ **Important:**
- Never share your `.env` file
- Never commit `.env` to version control
- Use strong, random session secrets
- In production, use environment variables from your hosting provider
- Keep your API keys secure

---

**You're all set! 🎉**

Now you can run your app and test all the features!
