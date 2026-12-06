import React, { useState } from "react";
import Navbar from "./Navbar";
import FilterBar from "./FilterBar";
import SessionList from "./SessionList";
import BookingForm from "./BookingForm";
import MySchedule from "./MySchedule";
import PaymentPage from "./PaymentPage";
import ProfilePage from "./ProfilePage";

// Static arrays defined outside components (Lesson 9)
const SKILL_LEVELS = ["Beginner", "Intermediate", "Advanced", "Expert"];
const POSITIONS = ["Setter", "Outside Hitter", "Opposite", "Middle Blocker", "Libero", "Any"];

const initialSessions = [
  {
    id: 1,
    title: "Friday Night 6v6 Indoor Rally",
    hostName: "Marcus Lim",
    venue: "Our Tampines Hub - Court 2",
    date: "2026-12-11",
    time: "19:30 - 21:30",
    netHeight: "Mixed (2.35m)",
    skillLevel: "Intermediate",
    feePerPax: 8,
    totalSlots: 12,
    positionNeeded: "Setter",
    playersJoined: ["Marcus Lim", "Sarah K.", "Darren T.", "Chloe W.", "Ryan G.", "Mei Lin", "Kenji S.", "Priya R.", "Ben C."]
  },
  {
    id: 2,
    title: "Competitive 5-1 System Scrimmage",
    hostName: "Coach Rachel",
    venue: "Heartbeat@Bedok Sports Hall",
    date: "2026-12-13",
    time: "14:00 - 17:00",
    netHeight: "Men's (2.43m)",
    skillLevel: "Advanced",
    feePerPax: 12,
    totalSlots: 12,
    positionNeeded: "Outside Hitter",
    playersJoined: ["Coach Rachel", "Jordan L.", "Ethan H.", "Zhi Wei", "Lucas M.", "Natasha P.", "Andre K.", "Shawn T.", "Ivan Y.", "Gerald O."]
  },
  {
    id: 3,
    title: "Sunday Beginner Basics & Casual Games",
    hostName: "Jolene Ng",
    venue: "CCAB Evans Road Court 1",
    date: "2026-12-14",
    time: "10:00 - 12:00",
    netHeight: "Women's (2.24m)",
    skillLevel: "Beginner",
    feePerPax: 6,
    totalSlots: 10,
    positionNeeded: "Any",
    playersJoined: ["Jolene Ng", "Aisha M.", "Daniel L.", "Siti N.", "Kevin T."]
  },
  {
    id: 4,
    title: "Open League Pre-Season Tune-Up",
    hostName: "Devin Chua",
    venue: "OCBC Arena Hall 3",
    date: "2026-12-16",
    time: "20:00 - 22:00",
    netHeight: "Men's (2.43m)",
    skillLevel: "Expert",
    feePerPax: 15,
    totalSlots: 12,
    positionNeeded: "Middle Blocker",
    playersJoined: ["Devin Chua", "Kieran W.", "Hafiz R.", "Toby L.", "Sean P.", "Rayner T.", "Jian Hao", "Wesley C.", "Nikhil S.", "Bryan G.", "Leon K."]
  }
];

function App() {
  // Lifted shared state (Lesson 12)
  const [sessions, setSessions] = useState(initialSessions);
  const [currentUser, setCurrentUser] = useState({
    name: "Alex Tan",
    skillLevel: "Intermediate",
    preferredPosition: "Setter",
    bio: "I enjoy playing volleyball and meeting new teammates!"
  });
  const [activeTab, setActiveTab] = useState("browse");

  // Filter states lifted so FilterBar and SessionList can share them
  const [selectedSkill, setSelectedSkill] = useState("All");
  const [selectedPosition, setSelectedPosition] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [feedbackMessage, setFeedbackMessage] = useState("");
  const [paymentSession, setPaymentSession] = useState(null);
  const [paymentStep, setPaymentStep] = useState("details");
  const [matchMySkill, setMatchMySkill] = useState(false);

  // Add new future booking immutably (Lesson 9 & 12)
  function handleAddSession(newSession) {
    setSessions((prevSessions) => [newSession, ...prevSessions]);
    setActiveTab("browse");
    setFeedbackMessage("Future court booking published!");
  }

  // Start the simulated payment flow instead of joining immediately.
  function handleStartPayment(sessionId) {
    const selectedSession = sessions.find((session) => session.id === sessionId);
    if (!selectedSession) return;
    setPaymentSession(selectedSession);
    setPaymentStep("details");
    setFeedbackMessage("");
  }

  // Add the player to the session only after demo payment is confirmed.
  function handleConfirmPayment() {
    if (!paymentSession) return;
    setSessions((prevSessions) =>
      prevSessions.map((session) => {
        if (
          session.id === paymentSession.id &&
          !session.playersJoined.includes(currentUser.name) &&
          session.playersJoined.length < session.totalSlots
        ) {
          return {
            ...session,
            playersJoined: [...session.playersJoined, currentUser.name]
          };
        }
        return session;
      })
    );
    setPaymentStep("success");
  }

  function handleReturnToBrowse() {
    setPaymentSession(null);
    setPaymentStep("details");
    setActiveTab("browse");
  }

  // Leave a session using .filter() (Lesson 9)
  function handleLeaveSession(sessionId) {
    setSessions((prevSessions) =>
      prevSessions.map((session) => {
        if (session.id === sessionId) {
          return {
            ...session,
            playersJoined: session.playersJoined.filter((player) => player !== currentUser.name)
          };
        }
        return session;
      })
    );
    setFeedbackMessage("RSVP cancelled. Spot released.");
  }

  function handleResetFilters() {
    setSelectedSkill("All");
    setSelectedPosition("All");
    setSearchQuery("");
    setMatchMySkill(false);
  }

  // Derived state computed from existing state (Lesson 12 - no extra useState needed)
  const filteredSessions = sessions.filter((session) => {
    const matchesSkill = matchMySkill
      ? session.skillLevel === currentUser.skillLevel
      : selectedSkill === "All" || session.skillLevel === selectedSkill;
    const matchesPosition = selectedPosition === "All" || session.positionNeeded === selectedPosition;
    const matchesSearch =
      session.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      session.venue.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesSkill && matchesPosition && matchesSearch;
  });

  const mySessions = sessions.filter((session) =>
    session.playersJoined.includes(currentUser.name)
  );

  return (
    <div className="app-shell">
      <Navbar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        currentUser={currentUser}
        joinedCount={mySessions.length}
      />

      {/* Conditional rendering with && (Lesson 4) */}
      {feedbackMessage !== "" && (
        <div className="toast-banner">
          <span>{feedbackMessage}</span>
          <button className="toast-close" onClick={() => setFeedbackMessage("")}>
            x
          </button>
        </div>
      )}

      <main className="main-content">
        {paymentSession && (
          <PaymentPage
            session={paymentSession}
            paymentStep={paymentStep}
            onConfirmPayment={handleConfirmPayment}
            onBack={handleReturnToBrowse}
            onViewSchedule={() => {
              setPaymentSession(null);
              setPaymentStep("details");
              setActiveTab("schedule");
              setFeedbackMessage("Payment successful! Your session is now in My Schedule.");
            }}
          />
        )}

        {!paymentSession && activeTab === "browse" && (
          <>
            <div className="section-header">
              <h2>Upcoming Court Bookings</h2>
              <p>Filter open volleyball sessions from Beginner to Expert.</p>
            </div>

            <FilterBar
              skillLevels={SKILL_LEVELS}
              positions={POSITIONS}
              selectedSkill={selectedSkill}
              onSkillChange={setSelectedSkill}
              selectedPosition={selectedPosition}
              onPositionChange={setSelectedPosition}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              matchMySkill={matchMySkill}
              onMatchMySkillChange={setMatchMySkill}
              currentUserSkill={currentUser.skillLevel}
              onReset={handleResetFilters}
            />

            <SessionList
              sessions={filteredSessions}
              currentUser={currentUser}
              onJoin={handleStartPayment}
              onLeave={handleLeaveSession}
            />
          </>
        )}

        {!paymentSession && activeTab === "host" && (
          <BookingForm
            skillLevels={SKILL_LEVELS}
            positions={POSITIONS}
            currentUser={currentUser}
            onAddSession={handleAddSession}
          />
        )}

        {!paymentSession && activeTab === "schedule" && (
          <MySchedule
            currentUser={currentUser}
            mySessions={mySessions}
            onJoin={handleStartPayment}
            onLeave={handleLeaveSession}
          />
        )}

        {!paymentSession && activeTab === "profile" && (
          <ProfilePage
            currentUser={currentUser}
            onUpdateUser={setCurrentUser}
            skillLevels={SKILL_LEVELS}
            positions={POSITIONS}
            mySessions={mySessions}
            allSessions={sessions}
          />
        )}
      </main>
    </div>
  );
}

export default App;