
import React, { useState } from "react";
import "./App.css";

function App() {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const searchUser = async (e) => {
    e.preventDefault();

    // Empty username validation
    if (!username.trim()) {
      setUser(null);
      setError("Please enter a GitHub username.");
      return;
    }

    // Clear previous data and errors
    setUser(null);
    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        `https://api.github.com/users/${encodeURIComponent(username.trim())}`
      );

      if (response.status === 404) {
        throw new Error("User not found. Please enter a valid GitHub username.");
      }

      if (!response.ok) {
        throw new Error("Something went wrong. Please try again.");
      }

      const data = await response.json();

      setUser(data);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <div className="search-card">

        <h1>GitHub User Finder</h1>

        <p className="subtitle">
          Search a GitHub username to see profile details.
        </p>

        {/* Search Form */}
        <form onSubmit={searchUser} className="search-form">

          <input
            type="text"
            name="username"
            placeholder="e.g. facebook, google, octocat"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <button type="submit" disabled={loading}>
            {loading ? "Searching..." : "Search"}
          </button>

        </form>

        {/* Initial Message */}
        {!user && !error && !loading && (
          <p className="initial-message">
            No user yet. Try searching for 'octocat'
          </p>
        )}

        {/* Loading */}
        {loading && (
          <p className="loading-message">
            Loading user details...
          </p>
        )}

        {/* Error Message */}
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {/* GitHub User Details */}
        {user && (
          <div className="profile-section">

            <img
              src={user.avatar_url}
              alt={user.login}
              className="avatar"
            />

            <div className="profile-info">

              <div className="profile-heading">
                <h2>{user.name || user.login}</h2>
                <span>@{user.login}</span>
              </div>

              {/* User Statistics */}
              <div className="stats">

                <div className="stat-item">
                  <span>♧ Repos</span>
                  <strong>{user.public_repos}</strong>
                </div>

                <div className="stat-item">
                  <strong>{user.followers}</strong>
                  <span>Followers</span>
                </div>

                <div className="stat-item">
                  <strong>{user.following}</strong>
                  <span>Following</span>
                </div>

              </div>

              {/* Additional Information */}
              <div className="additional-info">

                {user.location && (
                  <span>📍 {user.location}</span>
                )}

                {user.company && (
                  <span>🏢 {user.company}</span>
                )}

                {user.blog && (
                  <a
                    href={
                      user.blog.startsWith("http")
                        ? user.blog
                        : `https://${user.blog}`
                    }
                    target="_blank"
                    rel="noreferrer"
                  >
                    🔗 {user.blog}
                  </a>
                )}

                <a
                  href={user.html_url}
                  target="_blank"
                  rel="noreferrer"
                >
                  🔗 View on GitHub
                </a>

              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;
