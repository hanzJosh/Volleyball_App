import React from "react";
import SessionList from "./SessionList";

function MySchedule({
  skillLevels,
  positions,
  currentUser,
  onUpdateUser,
  mySessions,
  onJoin,
  onLeave
}) {
  return (
    <div className="schedule-container">
      <div className="profile-box">
        <h2>Player Profile &amp; Skill Level</h2>
        <p className="subtitle">
          Update your skill tier and preferred role to match with the right courts.
        </p>

        <div className="form-row">
          <label>
            My Skill Level
            <select
              value={currentUser.skillLevel}
              onChange={(e) =>
                onUpdateUser({ ...currentUser, skillLevel: e.target.value })
              }
            >
              {skillLevels.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl}
                </option>
              ))}
            </select>
          </label>

          <label>
            Preferred Position
            <select
              value={currentUser.preferredPosition}
              onChange={(e) =>
                onUpdateUser({ ...currentUser, preferredPosition: e.target.value })
              }
            >
              {positions
                .filter((pos) => pos !== "Any")
                .map((pos) => (
                  <option key={pos} value={pos}>
                    {pos}
                  </option>
                ))}
            </select>
          </label>
        </div>
      </div>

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