import React, { useState } from "react";

function BookingForm({ skillLevels, positions, currentUser, onAddSession }) {
  // Local state for controlled form inputs (Lesson 10 & 11)
  const [title, setTitle] = useState("");
  const [venue, setVenue] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("19:00 - 21:00");
  const [netHeight, setNetHeight] = useState("Mixed (2.35m)");
  const [skillLevel, setSkillLevel] = useState("Intermediate");
  const [positionNeeded, setPositionNeeded] = useState("Any");
  const [feePerPax, setFeePerPax] = useState(8);
  const [totalSlots, setTotalSlots] = useState(12);
  const [error, setError] = useState("");

  // Today's date in YYYY-MM-DD format to block past dates
  const now = new Date();
  const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  function handleSubmit(e) {
    e.preventDefault();

    // Form validation
    if (!title.trim() || !venue.trim() || !date) {
      setError("Please fill in the session title, court venue, and date.");
      return;
    }

    if (date < todayStr) {
      setError("Session date cannot be in the past.");
      return;
    }

    if (totalSlots < 4 || totalSlots > 18) {
      setError("Total player slots must be between 4 and 18.");
      return;
    }

    // Create new session object (Lesson 12 Activity 8c)
    const newSession = {
      id: Date.now(),
      title: title.trim(),
      hostName: currentUser.name,
      venue: venue.trim(),
      date: date,
      time: time,
      netHeight: netHeight,
      skillLevel: skillLevel,
      feePerPax: feePerPax,
      totalSlots: totalSlots,
      positionNeeded: positionNeeded,
      playersJoined: [currentUser.name]
    };

    // Child-to-parent communication via prop function
    onAddSession(newSession);

    // Reset states back to default values
    setTitle("");
    setVenue("");
    setDate("");
    setTime("19:00 - 21:00");
    setNetHeight("Mixed (2.35m)");
    setSkillLevel("Intermediate");
    setPositionNeeded("Any");
    setFeePerPax(8);
    setTotalSlots(12);
    setError("");
  }

  return (
    <div className="form-container">
      <h2>Post a Future Court Booking</h2>
      <p className="subtitle">
        Already booked a court? List open spots by skill level and position.
      </p>

      {error !== "" && <div className="alert-error">{error}</div>}

      <form onSubmit={handleSubmit} className="booking-form">
        <label>
          Session Title *
          <input
            type="text"
            placeholder="e.g., Thursday Night 6v6 Intermediate Run"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </label>

        <label>
          Court Venue *
          <input
            type="text"
            placeholder="e.g., Tampines Hub Court 3"
            value={venue}
            onChange={(e) => setVenue(e.target.value)}
          />
        </label>

        <div className="form-row">
          <label>
            Date *
            <input
              type="date"
              min={todayStr}
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </label>

          <label>
            Time Slot
            <input
              type="text"
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />
          </label>
        </div>

        <div className="form-row">
          <label>
            Target Skill Level
            <select
              value={skillLevel}
              onChange={(e) => setSkillLevel(e.target.value)}
            >
              {skillLevels.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl}
                </option>
              ))}
            </select>
          </label>

          <label>
            Position Needed
            <select
              value={positionNeeded}
              onChange={(e) => setPositionNeeded(e.target.value)}
            >
              {positions.map((pos) => (
                <option key={pos} value={pos}>
                  {pos}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="form-row">
          <label>
            Net Height
            <select
              value={netHeight}
              onChange={(e) => setNetHeight(e.target.value)}
            >
              <option value="Men's (2.43m)">Men&apos;s (2.43m)</option>
              <option value="Mixed (2.35m)">Mixed (2.35m)</option>
              <option value="Women's (2.24m)">Women&apos;s (2.24m)</option>
            </select>
          </label>

          <label>
            Total Slots (incl. Host)
            <input
              type="number"
              min="4"
              max="18"
              value={totalSlots}
              onChange={(e) => setTotalSlots(Number(e.target.value))}
            />
          </label>
        </div>

        <label>
          Cost per Player ($)
          <input
            type="number"
            min="0"
            max="50"
            value={feePerPax}
            onChange={(e) => setFeePerPax(Number(e.target.value))}
          />
        </label>

        <button type="submit" className="btn-primary">
          Publish Court Booking
        </button>
      </form>
    </div>
  );
}

export default BookingForm;