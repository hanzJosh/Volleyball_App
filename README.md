[c304_ca1_documentation.md](https://github.com/user-attachments/files/35735055/c304_ca1_documentation.md)
# CourtSync — Volleyball Court Booking & Player Matchmaking App

**Module:** C304 Cloud App Development  
**Assessment:** CA1 – Frontend Solution Proposal and Prototype  
**Submission Deadline:** 7 Dec 2026 (Mon), 8:00 AM  

---

## 1. Setup & Run Instructions

1. **Extract or clone** the project repository (`courtsync`) onto your local machine (note: `node_modules` is excluded from submission zips).
2. Open a terminal inside the `courtsync` root directory and install the required dependencies:
   ```bash
   npm install
   ```
3. Start the local React development server:
   ```bash
   npm start
   ```
4. The application will automatically open in your browser at `http://localhost:3000`.

---

## 2. Problem Statement, Target Users & User Needs

### Domain
**Event, activity, or participation coordination**

### Problem Statement
Recreational and competitive volleyball players in Singapore currently rely on scattered Telegram and WhatsApp group chats, informal text replies, and manual lists to fill upcoming court bookings. This fragmented workflow leads to four recurring problems:
* **Skill Mismatch:** Beginners inadvertently sign up for competitive sessions (or vice versa) because session expectations are not clearly structured.
* **Position Imbalances:** Open games frequently end up with too many outside hitters and no setters or middle blockers.
* **Manual Slot & Fee Tracking:** Hosts must manually count replies, track dropouts, and calculate per-player court fee splits across long chat threads.
* **Last-Minute Vacancies:** When a player cancels close to game time, hosts struggle to quickly advertise the newly opened slot to suitable players.

### Target Users
1. **Court Hosts (Organizers):** Players or team captains who book indoor/outdoor volleyball courts in advance and need to recruit specific player counts and positions.
2. **Volleyball Players (Participants):** Players across four standardized skill tiers (**Beginner, Intermediate, Advanced, Expert**) looking for balanced upcoming sessions matching their preferred position, schedule, and budget.

### Core User Needs & Why a Web App is Suitable
* **Hosts need** a structured, validated form to publish court details (venue, date/time, net height, cost per player, target skill level, and position needed) and automatically track RSVPs.
* **Players need** a centralized directory to filter future sessions by skill tier and position, check live slot availability, and RSVP or cancel with one click.
* A **React web application** delivers instant client-side filtering, stateful RSVP management, controlled form validation, and modular components that transition cleanly into a full-stack application in CA2.

---

## 3. Feature List & Page / Navigation Description

The prototype implements state-driven view navigation (`activeTab` in `App.js`) across three main pages/views, with an additional simulated payment flow that opens when a player chooses to join a session:

1. **Find Games (`browse` view):**
   * Displays all upcoming court bookings as modular cards (`SessionList` & `SessionCard`).
   * **Multi-Criteria Filtering (`FilterBar`):** Search by venue or session title, filter by skill tier (`Beginner`, `Intermediate`, `Advanced`, `Expert`), and filter by open position (`Setter`, `Outside Hitter`, `Opposite`, `Middle Blocker`, `Libero`, `Any`).
   * **Simulated Payment & Joining:** Players click **Pay & Join** on an available session. The app opens `PaymentPage`, which displays the selected booking details and lets the player choose **PayNow** or **Credit / Debit Card**.
   * **Demo Payment Confirmation:** Clicking **Confirm Demo Payment** simulates a successful payment. No real payment gateway, bank transfer, card details, or money movement is involved.
   * **Automatic Schedule Update:** After confirmation, the current player's name is added to the selected session's `playersJoined` array. The session then appears in **My Schedule** because that view is derived from the updated session data.
   * **Cancellation:** Players can click **Joined (Cancel RSVP)** to remove themselves from a session and release their slot.
   * **Dynamic Slot Tracking:** Remaining slot counts and button states (`Pay & Join`, `Joined (Cancel RSVP)`, or `Session Full`) update from the session data.
   * **Empty State Handling:** Displays a clear fallback message when no sessions match the active filter criteria.

2. **Post Booking (`host` view):**
   * Controlled form (`BookingForm`) enabling hosts to list a new future court booking.
   * Includes client-side validation (ensuring title, venue, and date are filled, and total slots are between 4 and 18), error alert feedback, and automatic redirection back to the session board upon publishing.

3. **My Schedule & Profile (`schedule` view):**
   * Allows the active player to update their **Skill Level** (`Beginner` to `Expert`) and **Preferred Position** (`MySchedule`).
   * Displays a personalized list of all sessions the player is currently hosting or attending, reusing `SessionList` and `SessionCard`.

---

## 4. Component Tree for Pages

All components reside inside `src/components/` and follow one-way data flow (parent-to-child via `props`) and child-to-parent communication via callback props:

```text
index.js
└── App.js (Lifted State: sessions, currentUser, activeTab, selectedSkill, selectedPosition, searchQuery, feedbackMessage, paymentSession, paymentStep)
    ├── Navbar.js (Props: activeTab, onSelectTab, currentUser, joinedCount)
    ├── [Page 1: activeTab === "browse"]
    │   ├── FilterBar.js (Props: skillLevels, positions, selectedSkill, onSkillChange, selectedPosition, onPositionChange, searchQuery, onSearchChange, onReset)
    │   └── SessionList.js (Props: sessions, currentUser, onJoin, onLeave)
    │       └── SessionCard.js (Props: session, currentUser, onJoin, onLeave)
    ├── [Simulated Payment Flow: paymentSession is set]
    │   └── PaymentPage.js (Props: session, paymentStep, onConfirmPayment, onBack, onViewSchedule; Local State: paymentMethod)
    │       ├── Booking details and fee summary
    │       ├── PayNow / Credit-Debit Card selection
    │       └── Demo payment success screen
    ├── [Page 2: activeTab === "host"]
    │   └── BookingForm.js (Local State: title, venue, date, time, netHeight, skillLevel, positionNeeded, feePerPax, totalSlots, error | Props: skillLevels, positions, currentUser, onAddSession)
    └── [Page 3: activeTab === "schedule"]
        └── MySchedule.js (Props: skillLevels, positions, currentUser, onUpdateUser, mySessions, onJoin, onLeave)
            └── SessionList.js (Reused for user's joined/hosted bookings)
                └── SessionCard.js
```

---

## 5. Mock Data Description & Planned Backend Data Entities

In CA1, realistic volleyball session data is stored in `initialSessions` inside `src/components/App.js`. The simulated payment flow uses the selected session's existing `feePerPax` value and does not create a real payment transaction or persist payment details. For CA2, the session and user structures map directly to two database entities/collections:

### Entity 1: `User`
| Field | Data Type | Description |
| :--- | :--- | :--- |
| `id` | String / ObjectId | Unique identifier for the user (e.g., `"u101"`) |
| `name` | String | Player's display name |
| `email` | String | Unique email address for authentication in CA2 |
| `skillLevel` | String (Enum) | `"Beginner"`, `"Intermediate"`, `"Advanced"`, or `"Expert"` |
| `preferredPosition` | String (Enum) | `"Setter"`, `"Outside Hitter"`, `"Opposite"`, `"Middle Blocker"`, or `"Libero"` |

### Entity 2: `Session` (Court Booking)
| Field | Data Type | Description |
| :--- | :--- | :--- |
| `id` | Number / ObjectId | Unique identifier for the court booking session |
| `title` | String | Title of the volleyball session |
| `hostName` | String | Display name or user ID of the organizing host |
| `venue` | String | Court location (e.g., `"Our Tampines Hub - Court 2"`) |
| `date` | String (`YYYY-MM-DD`) | Scheduled date of the future booking |
| `time` | String | Start and end time slot (e.g., `"19:30 - 21:30"`) |
| `netHeight` | String | `"Men's (2.43m)"`, `"Mixed (2.35m)"`, or `"Women's (2.24m)"` |
| `skillLevel` | String (Enum) | Target skill tier (`"Beginner"` to `"Expert"`) |
| `feePerPax` | Number | Court fee split per player in SGD |
| `totalSlots` | Number | Maximum number of players allowed (4–18) |
| `positionNeeded` | String | Primary position requested by the host |
| `playersJoined` | Array\<String\> | List of confirmed players who have RSVPed |

### Simulated Payment (CA1 prototype)

The current CA1 payment flow is a frontend demonstration only:
* `paymentSession` stores the session selected by the player while the checkout screen is displayed.
* `paymentStep` controls whether `PaymentPage.js` displays booking details or the success screen (`"details"` or `"success"`).
* `paymentMethod` is local state inside `PaymentPage.js` and allows the player to select **PayNow** or **Credit / Debit Card**.
* The displayed total is taken from the selected session's `feePerPax` field.
* `handleConfirmPayment()` in `App.js` adds the current player's name to the selected session's `playersJoined` array, provided the player has not already joined and the session has an available slot.
* No bank/card information is collected, no payment provider is contacted, and no actual money is charged. The prototype does not store a payment transaction record.

For a production or CA2 implementation, payment processing would require a payment provider, backend verification, transaction records, and server-side checks. The current demo confirmation must not be treated as proof of a real payment.

---

## 6. Planned API Endpoints for CA2

In CA2, the static arrays and in-memory state updates in `App.js` will be replaced with RESTful API calls to a Node.js/Express backend. The payment endpoint below is a proposed future integration; it is not implemented by the current simulated checkout:

| Method | Path | Purpose | Expected Request / Response Data |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/sessions` | Retrieve all upcoming court bookings (with optional `?skill=` and `?position=` query filters) | **Response (`200 OK`):** JSON array of `Session` objects |
| `POST` | `/api/sessions` | Create and publish a new future court booking | **Request Body:** `{ title, hostName, venue, date, time, netHeight, skillLevel, feePerPax, totalSlots, positionNeeded }`<br>**Response (`201 Created`):** Newly created `Session` object |
| `POST` | `/api/sessions/:id/join` | Add the current player to a session's `playersJoined` list | **Request Body:** `{ playerName }`<br>**Response (`200 OK`):** Updated `Session` object with incremented player list |
| `POST` | `/api/sessions/:id/leave` | Remove the current player from a session's `playersJoined` list | **Request Body:** `{ playerName }`<br>**Response (`200 OK`):** Updated `Session` object with player removed |
| `DELETE` | `/api/sessions/:id` | Allow a host to cancel/delete their court booking | **Response (`200 OK`):** `{ message: "Session deleted successfully" }` |
| `GET` | `/api/users/:id` | Fetch a player's profile, skill tier, and preferred position | **Response (`200 OK`):** `User` object |
| `PUT` | `/api/users/:id` | Update a player's skill level (`Beginner`–`Expert`) or preferred position | **Request Body:** `{ skillLevel, preferredPosition }`<br>**Response (`200 OK`):** Updated `User` object |
| `POST` | `/api/payments` *(future CA2 endpoint)* | Initiate a payment through a real payment provider after backend validation | **Request Body:** `{ sessionId, paymentMethod }`<br>**Response:** A payment status/transaction reference returned only after server-side provider verification |

---

## 7. Teamwork Distribution & Individual Contribution Evidence

*(Update the names and Student IDs below to match your group members before submission)*

| Team Member | Student ID | Owned Components / Files | Key Features & Responsibilities |
| :--- | :--- | :--- | :--- |
| **[Member 1 Name]** | `[Student ID]` | `App.js`, `index.js`, `index.css` | Designed lifted state architecture (`sessions`, `currentUser`, `activeTab`), immutable join/leave state handlers, and responsive CSS grid layout. |
| **[Member 2 Name]** | `[Student ID]` | `Navbar.js`, `FilterBar.js` | Built top navigation bar, dynamic joined-session badge counter, and multi-criteria search/skill/position filter controls. |
| **[Member 3 Name]** | `[Student ID]` | `SessionList.js`, `SessionCard.js` | Implemented reusable session cards, skill tier badges, slot availability indicators, conditional Join/Full buttons, and empty-state rendering. |
| **[Member 4 Name]** | `[Student ID]` | `BookingForm.js`, `MySchedule.js`, `README.md` | Developed controlled booking creation form with validation, player skill calibration view, and CA1 documentation. |

---

## 8. GitHub Repository & Collaborator Insights

* **GitHub Repository Link:** `https://github.com/<your-username>/courtsync-ca1` *(Set lecturer as collaborator)*
* **Lecturer Collaborator Added:** Yes (`<lecturer-github-username>`)

### GitHub Commit Distribution Insights
*(Replace the placeholder image below with a screenshot of **Insights → Contributors** or **Insights → Commits** from your GitHub repository)*

![GitHub Collaborator Commit Insights](./screenshots/github-insights.png)

---

## 9. Frontend Prototype Screenshots

*(Create a `screenshots/` folder in your repo and add short screenshots of your running application)*

### 1. Find Games & Skill/Position Filtering (`browse` view)
![Find Games View](./screenshots/find-games.png)

### 2. Post a Future Court Booking (`host` view with validation)
![Post Booking Form](./screenshots/post-booking.png)

### 3. My Schedule & Player Skill Calibration (`schedule` view)
![My Schedule View](./screenshots/my-schedule.png)

### 4. Simulated Payment Checkout (PayNow / Credit-Debit Card)
![Payment Checkout](./screenshots/payment-checkout.png)

### 5. Simulated Payment Success
![Payment Success](./screenshots/payment-success.png)