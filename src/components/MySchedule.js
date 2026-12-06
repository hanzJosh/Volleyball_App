import React from "react";
import SessionList from "./SessionList";

function MySchedule({
  currentUser,
  mySessions,
  onJoin,
  onLeave
}) {
  return (
    <div className="schedule-container">
      <div className="section-header">
        <h2>My Upcoming Bookings ({mySessions.length})</h2>
      </div>

      <SessionList
        sessions={mySessions}
        currentUser={currentUser}
        onJoin={onJoin}
        onLeave={onLeave}
      />
    </div>
  );
}

export default MySchedule;