import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function Attendees({ user }) {
  const { id } = useParams(); // Event ID
  const [attendees, setAttendees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAttendees = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/attendees/${id}`);
        setAttendees(response.data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching attendees:", err);
        setError("Failed to load attendees.");
        setLoading(false);
      }
    };

    fetchAttendees();
  }, [id]);

  if (!user) return <p className="mt-20 text-center">You must be logged in to view attendees.</p>;
  if (user.role !== "host") return <p className="mt-20 text-center">Only hosts can view attendees.</p>;

  return (
    <div className="flex flex-col items-center mt-20 text-white w-full px-4">
      <h1 className="text-4xl font-bold mb-6">Attendees for Event #{id}</h1>

      {loading && <p>Loading attendees...</p>}
      {error && <p className="text-red-400">{error}</p>}

      {!loading && attendees.length === 0 && <p>No attendees yet.</p>}

      <ul className="w-full max-w-xl space-y-4">
        {attendees.map((attendee) => (
          <li
            key={attendee.userId}
            className="flex justify-between bg-blue-500 p-4 rounded shadow"
          >
            <div>
              <p className="font-semibold">{attendee.name}</p>
              <p className="text-sm">{attendee.email}</p>
            </div>
            <span
              className={`px-2 py-1 rounded font-semibold ${
                attendee.status === "confirmed"
                  ? "bg-green-400 text-black"
                  : attendee.status === "pending"
                  ? "bg-yellow-400 text-black"
                  : "bg-red-400 text-black"
              }`}
            >
              {attendee.status}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Attendees;
