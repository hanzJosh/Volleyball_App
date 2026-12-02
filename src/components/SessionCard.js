import React from "react";

function SessionCard({ session, currentUser, onJoin, onLeave }) {
  const spotsLeft = session.totalSlots - session.playersJoined.length;
  const isJoined = session.playersJoined.includes(currentUser.name);
  const isFull = spotsLeft <= 0;

  return (
    <div className="session-card">
      <div>
        <div className="card-header">
          <span className={`badge badge-${session.skillLevel.toLowerCase()}`}>
            {session.skillLevel}
          </span>
          <span className="fee-tag">${session.feePerPax} / pax</span>
        </div>

        <h3>{session.title}</h3>
        <p className="venue-text">Venue: {session.venue}</p>
        <p className="meta-text">
          Date: {session.date} | Time: {session.time}
        </p>
        <p className="meta-text">
          Net: {session.netHeight} | Host: {session.hostName}
        </p>

        <div className="positions-box">
          <strong>Position Needed: </strong>
          <span className="pos-chip">{session.positionNeeded}</span>
        </div>
      </div>

      <div>
        <div className="slots-bar">
          <span>
            Players: <strong>{session.playersJoined.length}/{session.totalSlots}</strong>
          </span>
          <span className={spotsLeft <= 2 ? "spots-urgent" : "spots-ok"}>
            {isFull ? "Full" : `${spotsLeft} spot(s) left`}
          </span>
        </div>

        <div className="card-actions">
          {isJoined ? (
            <button className="btn-leave" onClick={() => onLeave(session.id)}>
              Joined (Cancel RSVP)
            </button>
          ) : (
            <button
              className="btn-join"
              disabled={isFull}
              onClick={() => onJoin(session.id)}
            >
              {isFull ? "Session Full" : `Join as ${currentUser.preferredPosition}`}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default SessionCard;