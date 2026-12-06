import React from "react";

function ProfilePage({ currentUser, onUpdateUser, skillLevels, positions, mySessions, allSessions }) {
  const today = new Date().toISOString().slice(0, 10);
  const hostedCount = allSessions.filter((session) => session.hostName === currentUser.name).length;
  const upcomingCount = mySessions.filter((session) => session.date >= today).length;
  const initials = currentUser.name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  function updateField(field, value) {
    onUpdateUser({ ...currentUser, [field]: value });
  }

  return (
    <div className="profile-page">
      <div className="section-header">
        <h2>My Player Profile</h2>
        <p>Manage your player details and keep track of your volleyball activity.</p>
      </div>

      <section className="profile-hero">
        <div className="profile-avatar" aria-label={`${currentUser.name} profile initials`}>{initials}</div>
        <div className="profile-identity">
          <h2>{currentUser.name}</h2>
          <span className={`badge badge-${currentUser.skillLevel.toLowerCase()}`}>
            {currentUser.skillLevel}
          </span>
          <p>{currentUser.preferredPosition}</p>
        </div>
      </section>

      <section className="stats-grid" aria-label="Player statistics">
        <div className="stat-card">
          <span className="stat-icon">🏐</span>
          <strong>{mySessions.length}</strong>
          <span>Games joined</span>
        </div>
        <div className="stat-card">
          <span className="stat-icon">📣</span>
          <strong>{hostedCount}</strong>
          <span>Games hosted</span>
        </div>
        <div className="stat-card">
          <span className="stat-icon">📅</span>
          <strong>{upcomingCount}</strong>
          <span>Upcoming games</span>
        </div>
      </section>

      <section className="profile-edit-card">
        <h3>Player Information</h3>
        <p className="subtitle">Update your playing level, position and short introduction.</p>
        <div className="profile-fields">
          <label>
            Skill Level
            <select value={currentUser.skillLevel} onChange={(e) => updateField("skillLevel", e.target.value)}>
              {skillLevels.map((level) => <option key={level} value={level}>{level}</option>)}
            </select>
          </label>
          <label>
            Preferred Position
            <select value={currentUser.preferredPosition} onChange={(e) => updateField("preferredPosition", e.target.value)}>
              {positions.filter((position) => position !== "Any").map((position) => (
                <option key={position} value={position}>{position}</option>
              ))}
            </select>
          </label>
          <label className="profile-bio-field">
            About Me
            <textarea
              rows="3"
              maxLength="180"
              placeholder="Tell other players a little about yourself..."
              value={currentUser.bio || ""}
              onChange={(e) => updateField("bio", e.target.value)}
            />
            <span className="character-count">{(currentUser.bio || "").length}/180</span>
          </label>
        </div>
      </section>
    </div>
  );
}

export default ProfilePage;
