// server.js
import express from "express";
import cors from "cors";

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json()); // parse JSON body

// Temporary storage
let events = [];
let rsvps = [];

// ------------------- Routes -------------------

// Get all events
app.get("/events", (req, res) => res.json(events));

// Create new event
app.post("/events", (req, res) => {
  const event = { id: Date.now().toString(), ...req.body };
  events.push(event);

  // Log all events to verify backend storage
  console.log("All Events:", events);

  res.json({ message: "Event created", event });
});

// RSVP for event
app.post("/rsvp", (req, res) => {
  const { eventId, name, email } = req.body;
  if (!eventId || !name || !email) {
    return res.status(400).json({ message: "Missing fields" });
  }
  const rsvp = { id: Date.now().toString(), eventId, name, email, status: "confirmed" };
  rsvps.push(rsvp);
  res.json({ message: "RSVP received", rsvp });
});

// Get attendees for an event
app.get("/attendees/:eventId", (req, res) => {
  const attendees = rsvps.filter(r => r.eventId === req.params.eventId);
  res.json(attendees);
});

// Start server
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
