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
4. Open the local development URL shown in the terminal. For the original Create React App setup, this is usually `http://localhost:3000`.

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
* **Players need** a centralized directory to filter future sessions by skill tier and position, check slot availability, and join or cancel a session.
* **Players also need** a simple profile to view and update their volleyball information, and a quick overview of their participation through player statistics.
* A **React web application** delivers client-side filtering, stateful RSVP management, controlled form validation, profile editing, and modular components that can transition into a full-stack application in CA2.

---

## 3. Feature List & Page / Navigation Description

The prototype implements state-driven view navigation (`activeTab` in `App.js`) across four main pages/views, with an additional simulated payment flow that opens when a player chooses to join a session.

1. **Find Games (`browse` view):**
   * Displays upcoming court bookings as modular booking cards (`SessionList` & `SessionCard`).
   * **Multi-Criteria Filtering (`FilterBar`):** Search by venue or session title, filter by skill tier (`Beginner`, `Intermediate`, `Advanced`, `Expert`), and filter by open position (`Setter`, `Outside Hitter`, `Opposite`, `Middle Blocker`, `Libero`, `Any`).
   * **Simulated Payment & Joining:** Players select **Pay & Join** on an available session. The app opens `PaymentPage`, which displays the selected booking details and lets the player choose **PayNow** or **Credit / Debit Card**.
   * **Demo Payment Confirmation:** Clicking **Confirm Demo Payment** simulates a successful payment. No real payment gateway, bank transfer, card details, or money movement is involved.
   * **Automatic Schedule Update:** After confirmation, the current player's name is added to the selected session's `playersJoined` array. The session then appears in **My Schedule** because that view is derived from the updated session data.
   * **Cancellation:** Players can cancel their RSVP to remove themselves from a session and release their slot.
   * **Dynamic Slot Tracking:** Remaining slot counts and button states (`Pay & Join`, `Joined (Cancel RSVP)`, or `Session Full`) update from the session data.
   * **Empty State Handling:** Displays a fallback message when no sessions match the active filter criteria.

2. **Post Booking (`host` view):**
   * Provides a controlled application/booking form (`BookingForm`) for hosts to publish a new future court booking.
   * Includes client-side validation (ensuring required booking details such as title, venue, and date are filled, and total slots are between 4 and 18), error feedback, and redirection back to the session board upon publishing.

3. **My Schedule (`schedule` view):**
   * Displays a personalized list of sessions the current player is hosting or attending.
   * Reuses `SessionList` and `SessionCard` to show booking information and allow the player to manage their RSVP.
   * The schedule is based on the session data maintained in the application.

4. **My Profile (`profile` view):**
   * Provides a dedicated page for the current player's profile information.
   * Displays the player's name and an avatar based on their initials.
   * Displays and allows the player to update their skill level (`Beginner`, `Intermediate`, `Advanced`, or `Expert`) and preferred volleyball position.
   * Includes an editable **About Me** / player bio section.
   * Includes a **Player Statistics** section showing:
     * **Games Joined:** Number of sessions the player has joined.
     * **Games Hosted:** Number of sessions the player hosts.
     * **Upcoming Games:** Number of hosted or joined sessions scheduled for the future.
   * The statistics are calculated from the application's session data for the current player; they are not separate payment or transaction records.

5. **Simulated Payment Flow:**
   * Players can choose PayNow or Credit / Debit Card as a demonstration payment method.
   * The confirmation screen is a frontend simulation only. No actual payment is processed and no card or bank details are collected.

---

## 4. Component Tree for Pages

The application uses reusable React components and one-way data flow (parent-to-child via `props`) with callback props for child-to-parent updates. Component names below describe the intended page/component structure; adjust names if the implementation uses different filenames.

```text
index.js
└── App.js
    ├── Navbar.js
    ├── [Page 1: Find Games / browse]
    │   ├── FilterBar.js
    │   └── SessionList.js
    │       └── SessionCard.js
    ├── [Simulated Payment Flow]
    │   └── PaymentPage.js
    ├── [Page 2: Post Booking / host]
    │   └── BookingForm.js
    ├── [Page 3: My Schedule / schedule]
    │   └── MySchedule.js
    │       └── SessionList.js
    │           └── SessionCard.js
    └── [Page 4: My Profile / profile]
        └── ProfilePage.js
            ├── Player profile details and avatar
            ├── Editable skill level, preferred position and bio
            └── Player statistics
```

**Main application data:** The app maintains the current player information and session data at the application level so that profile details, player statistics, bookings, and schedule views can use the same data.

---

## 5. Mock Data Description & Planned Backend Data Entities

In CA1, volleyball session data is stored in frontend application state (for example, `initialSessions` in `App.js`). The simulated payment flow uses the selected session's existing `feePerPax` value and does not create a real payment transaction or persist payment details. For CA2, the session and user structures can map to two database entities/collections:

### Entity 1: `User`

| Field | Data Type | Description |
| :--- | :--- | :--- |
| `id` | String / ObjectId | Unique identifier for the user (e.g., `"u101"`) |
| `name` | String | Player's display name |
| `email` | String | Unique email address for authentication in CA2 |
| `skillLevel` | String (Enum) | `"Beginner"`, `"Intermediate"`, `"Advanced"`, or `"Expert"` |
| `preferredPosition` | String (Enum) | `"Setter"`, `"Outside Hitter"`, `"Opposite"`, `"Middle Blocker"`, or `"Libero"` |
| `bio` | String | Optional short player introduction displayed in the profile |

The profile avatar can be generated from the player's initials in the frontend, so a separate image field is not required for the current prototype.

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

### Player Statistics

The profile statistics are derived from the session data rather than stored as separate values:

* **Games Joined:** Count of sessions where the current player's name appears in `playersJoined`.
* **Games Hosted:** Count of sessions where the current player is the host.
* **Upcoming Games:** Count of the current player's hosted or joined sessions whose scheduled date is in the future.

These values can be recalculated from the session collection when the application loads or when a booking is updated. In a future backend implementation, they can be calculated from the `User` and `Session` records.

### Simulated Payment (CA1 prototype)

The current CA1 payment flow is a frontend demonstration only:
* The selected session is held while the checkout screen is displayed.
* The player selects **PayNow** or **Credit / Debit Card** as a demo payment method.
* The displayed total is taken from the selected session's `feePerPax` field.
* Confirming the demo payment adds the current player's name to the selected session's `playersJoined` array, provided the player has not already joined and the session has an available slot.
* No bank/card information is collected, no payment provider is contacted, and no actual money is charged. The prototype does not store a payment transaction record.

For a production or CA2 implementation, payment processing would require a payment provider, backend verification, transaction records, and server-side checks. The current demo confirmation must not be treated as proof of a real payment.

---

## 6. Planned API Endpoints for CA2

In CA2, the static arrays and in-memory state updates in the frontend will be replaced with RESTful API calls to a Node.js/Express backend. The payment endpoint below is a proposed future integration; it is not implemented by the current simulated checkout:

| Method | Path | Purpose | Expected Request / Response Data |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/sessions` | Retrieve all upcoming court bookings (with optional `?skill=` and `?position=` query filters) | **Response (`200 OK`):** JSON array of `Session` objects |
| `POST` | `/api/sessions` | Create and publish a new future court booking | **Request Body:** `{ title, hostName, venue, date, time, netHeight, skillLevel, feePerPax, totalSlots, positionNeeded }`<br>**Response (`201 Created`):** Newly created `Session` object |
| `POST` | `/api/sessions/:id/join` | Add the current player to a session's `playersJoined` list | **Request Body:** `{ playerName }`<br>**Response (`200 OK`):** Updated `Session` object with incremented player list |
| `POST` | `/api/sessions/:id/leave` | Remove the current player from a session's `playersJoined` list | **Request Body:** `{ playerName }`<br>**Response (`200 OK`):** Updated `Session` object with player removed |
| `DELETE` | `/api/sessions/:id` | Allow a host to cancel/delete their court booking | **Response (`200 OK`):** `{ message: "Session deleted successfully" }` |
| `GET` | `/api/users/:id` | Fetch a player's profile, skill tier, preferred position, and bio | **Response (`200 OK`):** `User` object |
| `PUT` | `/api/users/:id` | Update a player's skill level, preferred position, or bio | **Request Body:** `{ skillLevel, preferredPosition, bio }`<br>**Response (`200 OK`):** Updated `User` object |
| `POST` | `/api/payments` *(future CA2 endpoint)* | Initiate a payment through a real payment provider after backend validation | **Request Body:** `{ sessionId, paymentMethod }`<br>**Response:** A payment status/transaction reference returned only after server-side provider verification |

**Note:** The API endpoints above are proposed for CA2 planning. They are not implemented by the current CA1 frontend prototype.

---

## 7. Teamwork Distribution & Individual Contribution Evidence

The project work is divided between the two team members as follows:

| Student | Individual Contribution |
| :--- | :--- |
| **Hanz** | Developed the application/booking form, including the form used to submit a new court booking. Implemented the booking cards used to display available volleyball sessions and the filtering functionality that helps users find sessions based on their search criteria. |
| **Rudy** | Developed the simulated payment flow, including the payment method selection and demo payment confirmation. Developed the player profile page, including editable player information and the player statistics section. |

### Contribution Summary

* **Hanz — Application Form, Booking Cards & Filtering:** Focused on the booking creation flow and the browsing experience, allowing users to publish sessions, view available bookings, and filter the sessions displayed.
* **Rudy — Payment & Player Profile:** Focused on the joining checkout demonstration and player profile experience, allowing users to view and update player information and see an overview of their volleyball participation.

---

## 8. Frontend Prototype Screenshots

Add screenshots of the completed frontend prototype below. Recommended screenshots include:

1. Find Games page showing booking cards and filtering controls.
2. Post Booking page showing the application/booking form.
3. Payment page showing the available demo payment methods.
4. My Schedule page showing the player's joined or hosted sessions.
5. My Profile page showing the editable player details and player statistics.
