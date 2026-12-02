import React from "react";
import SessionCard from "./SessionCard";

function SessionList({ sessions, currentUser, onJoin, onLeave }) {
  // Conditional rendering with if/else outside JSX (Lesson 4)
  if (sessions.length === 0) {
    return (
      <div className="empty-state">
        <h3>No matching sessions found</h3>
        <p>Try clearing your filters or post a new court booking!</p>
      </div>
    );
  }

  return (
    <div className="sessions-grid">
      {sessions.map((session) => (
        <SessionCard
          key={session.id}
          session={session}
          currentUser={currentUser}
          onJoin={onJoin}
          onLeave={onLeave}
        />
      ))}
    </div>
  );
}

export default SessionList;