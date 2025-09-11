import React from "react";
import { Link } from "react-router-dom";

function Navbar({ user, logout }) {
  return (
    <nav className="bg-blue-700 p-4 flex justify-between items-center">
      <div className="flex items-center space-x-4">
        <Link to="/" className="text-white font-bold text-xl">
          EventHub
        </Link>
        <Link to="/" className="text-white hover:underline">
          Home
        </Link>
        {user && (
          <Link to="/myevents" className="text-white hover:underline">
            My Events
          </Link>
        )}
        {user?.role === "host" && (
          <Link to="/event/create" className="text-white hover:underline">
            Create Event
          </Link>
        )}
      </div>

      <div className="flex items-center space-x-4">
        {user ? (
          <>
            <span className="text-white">Hello, {user.name}</span>
            <button
              onClick={logout}
              className="bg-white text-blue-700 px-3 py-1 rounded hover:bg-gray-200 transition"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="bg-white text-blue-700 px-3 py-1 rounded hover:bg-gray-200 transition"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="bg-white text-blue-700 px-3 py-1 rounded hover:bg-gray-200 transition"
            >
              Signup
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
