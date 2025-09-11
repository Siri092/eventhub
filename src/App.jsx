import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Home from "./pages/Home";
import MyEvents from "./pages/MyEvents";
import EventDetails from "./pages/EventDetails";
import LoginForm from "./pages/LoginForm";     // ✅ Use LoginForm for login
import Signup from "./pages/Signup";
import CreateEvent from "./pages/CreateEvent"; // ✅ Create Event page
import RSVP from "./pages/RSVP";               // ✅ RSVP page
import Attendees from "./pages/Attendees";     // ✅ Attendees page

function App() {
  // Load user from localStorage or null
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );

  // Login function
  const login = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  // Logout function
  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <div className="flex flex-col min-h-screen bg-blue-600 text-white">
      <Navbar user={user} logout={logout} />
      <main className="flex-1">
        {user ? (
          <Routes>
            <Route path="/" element={<Home user={user} />} />
            <Route path="/myevents" element={<MyEvents user={user} />} />
            
            {/* Host only can create events */}
            <Route
              path="/event/create"
              element={user.role === "host" ? <CreateEvent user={user} /> : <LoginForm login={login} />}
            />

            <Route path="/event/:id" element={<EventDetails user={user} />} />
            
            {/* Guest or host can RSVP */}
            <Route
              path="/event/:id/rsvp"
              element={<RSVP user={user} />}
            />

            <Route path="/event/:id/attendees" element={<Attendees user={user} />} />
          </Routes>
        ) : (
          // If not logged in, show login page
          <LoginForm login={login} />
        )}
      </main>
    </div>
  );
}

export default App;
