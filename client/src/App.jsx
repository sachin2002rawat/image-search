import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API_BASE_URL = 'http://localhost:5000/api';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState(null);
  const [searching, setSearching] = useState(false);
  const [selectedImages, setSelectedImages] = useState(new Set());
  const [topSearches, setTopSearches] = useState([]);
  const [history, setHistory] = useState([]);
  const [error, setError] = useState(null);

  // Configure axios to send credentials
  axios.defaults.withCredentials = true;

  // Check authentication status
  useEffect(() => {
    checkAuth();
    fetchTopSearches();
  }, []);

  // Fetch history when user logs in
  useEffect(() => {
    if (user) {
      fetchHistory();
    }
  }, [user]);

  const checkAuth = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/auth/user`);
      if (response.data.authenticated) {
        setUser(response.data.user);
      }
    } catch (error) {
      console.error('Auth check failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchTopSearches = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/top-searches`);
      setTopSearches(response.data);
    } catch (error) {
      console.error('Failed to fetch top searches:', error);
    }
  };

  const fetchHistory = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/history`);
      setHistory(response.data);
    } catch (error) {
      console.error('Failed to fetch history:', error);
    }
  };

  const handleSearch = async (term) => {
    if (!term || term.trim().length === 0) return;
    
    setSearching(true);
    setError(null);
    setSelectedImages(new Set());

    try {
      const response = await axios.post(`${API_BASE_URL}/search`, {
        term: term.trim()
      });
      setSearchResults(response.data);
      // Refresh history and top searches
      fetchHistory();
      fetchTopSearches();
    } catch (error) {
      setError(error.response?.data?.error || 'Search failed. Please try again.');
      setSearchResults(null);
    } finally {
      setSearching(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSearch(searchTerm);
  };

  const handleTopSearchClick = (term) => {
    setSearchTerm(term);
    handleSearch(term);
  };

  const handleHistoryClick = (term) => {
    setSearchTerm(term);
    handleSearch(term);
  };

  const toggleImageSelection = (imageId) => {
    const newSelected = new Set(selectedImages);
    if (newSelected.has(imageId)) {
      newSelected.delete(imageId);
    } else {
      newSelected.add(imageId);
    }
    setSelectedImages(newSelected);
  };

  const handleLogout = async () => {
    try {
      await axios.post(`${API_BASE_URL}/auth/logout`);
      setUser(null);
      setSearchResults(null);
      setHistory([]);
      setSelectedImages(new Set());
      setSearchTerm('');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  if (loading) {
    return (
      <div className="app">
        <div className="loading">Loading...</div>
      </div>
    );
  }

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <h1>🔍 Image Search</h1>
          <div className="auth-section">
            {user ? (
              <>
                <div className="user-info">
                  {user.avatar && (
                    <img 
                      src={user.avatar} 
                      alt={user.name} 
                      className="user-avatar"
                      onError={(e) => {
                        e.target.style.display = 'none';
                      }}
                    />
                  )}
                  <span>{user.name}</span>
                </div>
                <button className="btn btn-logout" onClick={handleLogout}>
                  Logout
                </button>
              </>
            ) : (
              <div className="auth-buttons">
                <a 
                  href={`${API_BASE_URL}/auth/google`}
                  className="btn btn-primary"
                >
                  Login with Google
                </a>
                <a 
                  href={`${API_BASE_URL}/auth/facebook`}
                  className="btn btn-primary"
                >
                  Login with Facebook
                </a>
                <a 
                  href={`${API_BASE_URL}/auth/github`}
                  className="btn btn-primary"
                >
                  Login with GitHub
                </a>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Top Searches Banner */}
      {topSearches.length > 0 && (
        <div className="top-searches">
          <div className="top-searches-content">
            <h3>🔥 Top Searches</h3>
            <div className="top-searches-list">
              {topSearches.map((item, index) => (
                <span
                  key={index}
                  className="top-search-item"
                  onClick={() => handleTopSearchClick(item.term)}
                >
                  {item.term}
                  <span className="count">({item.count})</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="main-container">
        <div className="content-area">
          {user ? (
            <>
              {/* Search Section */}
              <div className="search-section">
                <form onSubmit={handleSubmit} className="search-form">
                  <input
                    type="text"
                    className="search-input"
                    placeholder="Search for images..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    disabled={searching}
                  />
                  <button 
                    type="submit" 
                    className="search-btn"
                    disabled={searching || !searchTerm.trim()}
                  >
                    {searching ? 'Searching...' : 'Search'}
                  </button>
                </form>
              </div>

              {/* Error Message */}
              {error && (
                <div className="error">{error}</div>
              )}

              {/* Results Section */}
              {searchResults && (
                <div className="results-section">
                  <div className="results-header">
                    <div className="results-info">
                      You searched for <strong>'{searchResults.term}'</strong> — {searchResults.count} results
                    </div>
                    {selectedImages.size > 0 && (
                      <div className="selected-counter">
                        Selected: {selectedImages.size} {selectedImages.size === 1 ? 'image' : 'images'}
                      </div>
                    )}
                  </div>

                  <div className="image-grid">
                    {searchResults.images.map((image) => (
                      <div
                        key={image.id}
                        className={`image-item ${selectedImages.has(image.id) ? 'selected' : ''}`}
                        onClick={() => toggleImageSelection(image.id)}
                      >
                        <img 
                          src={image.url} 
                          alt={image.description}
                          loading="lazy"
                        />
                        <input
                          type="checkbox"
                          className="image-checkbox"
                          checked={selectedImages.has(image.id)}
                          onChange={() => toggleImageSelection(image.id)}
                          onClick={(e) => e.stopPropagation()}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {!searchResults && !searching && (
                <div className="empty-state">
                  <p>Start searching for images above 👆</p>
                </div>
              )}
            </>
          ) : (
            <div className="search-section">
              <div className="empty-state">
                <h2>Please log in to search images</h2>
                <p>Use one of the authentication methods above to get started</p>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar - Search History */}
        {user && (
          <aside className="sidebar">
            <h3>📜 Search History</h3>
            {history.length > 0 ? (
              <div className="history-list">
                {history.map((item, index) => (
                  <div
                    key={index}
                    className="history-item"
                    onClick={() => handleHistoryClick(item.term)}
                  >
                    <div className="history-term">{item.term}</div>
                    <div className="history-time">
                      {new Date(item.timestamp).toLocaleString()}
                      {item.count > 1 && ` • ${item.count} times`}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state" style={{ padding: '1rem', fontSize: '0.9rem' }}>
                No search history yet
              </div>
            )}
          </aside>
        )}
      </div>
    </div>
  );
}

export default App;
