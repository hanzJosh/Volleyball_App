import React from "react";

function Navbar({ activeTab, onSelectTab, currentUser, joinedCount }) {
  return (
    <header className="navbar">
      <div className="nav-brand">
        <span className="logo-icon">🏐</span>
        <div>
          <h1>CourtSync</h1>
          <span className="tagline">Volleyball Matchmaking &amp; Court Finder</span>
        </div>
      </div>

      <nav className="nav-links">
        <button
          className={activeTab === "browse" ? "nav-btn active" : "nav-btn"}
          onClick={() => onSelectTab("browse")}
        >
          Find Games
        </button>
        <button
          className={activeTab === "host" ? "nav-btn active" : "nav-btn"}
          onClick={() => onSelectTab("host")}
        >
          + Post Booking
        </button>
        <button
          className={activeTab === "schedule" ? "nav-btn active" : "nav-btn"}
          onClick={() => onSelectTab("schedule")}
        >
          My Schedule ({joinedCount})
        </button>
        <button
          className={activeTab === "profile" ? "nav-btn active" : "nav-btn"}
          onClick={() => onSelectTab("profile")}
        >
          My Profile
        </button>
      </nav>

      <div className="user-pill">
        <span>{currentUser.name}</span>
        <span className={`badge badge-${currentUser.skillLevel.toLowerCase()}`}>
          {currentUser.skillLevel}
        </span>
      </div>
    </header>
  );
}

export default Navbar;