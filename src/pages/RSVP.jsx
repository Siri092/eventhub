import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function RSVP({ user }) {
  const { id } = useParams(); // Event ID
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) {
      alert("You must be logged in to RSVP!");
      return;
    }

    try {
      const response = await axios.post("http://localhost:5000/rsvp", {
        eventId: id,
        userId: user.id || Date.now(), // fallback ID if not set
        name: user.name,
        email: user.email,
        status: "pending", // default status
      });

      setStatus("RSVP submitted successfully!");
      console.log("RSVP Response:", response.data);
    } catch (error) {
      console.error("Error submitting RSVP:", error);
      setStatus("Failed to submit RSVP. Try again.");
    }
  };

  return (
    <div className="flex flex-col items-center mt-20 text-white">
      <h1 className="text-4xl font-bold mb-4">RSVP for Event #{id}</h1>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col w-full max-w-md bg-blue-500 p-6 rounded-lg shadow"
      >
        <p className="mb-4">
          RSVP as <strong>{user ? user.name : "Guest"}</strong> ({user ? user.email : ""})
        </p>

        <button
          type="submit"
          className="px-4 py-2 bg-white text-blue-600 rounded hover:bg-gray-200"
        >
          Submit RSVP
        </button>
      </form>

      {status && <p className="mt-4 text-green-300">{status}</p>}
    </div>
  );
}

export default RSVP;
