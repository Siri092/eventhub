import React from "react";
import { useParams, Link } from "react-router-dom";

function EventDetails() {
  const { id } = useParams(); 

  const event = {
    title: "React Workshop",
    date: "2025-09-15",
    location: "Online",
    description: "Learn React basics and build amazing projects!",
  };

  return (
    <div className="flex flex-col items-center mt-20 text-white">
      <h1 className="text-4xl font-bold mb-4">Event Details</h1>
      <h2 className="text-2xl font-semibold">{event.title}</h2>
      <p className="mt-2">Date: {event.date}</p>
      <p className="mt-2">Location: {event.location}</p>
      <p className="mt-4 max-w-xl text-center">{event.description}</p>

      {/* RSVP Button */}
      <Link
        to={`/event/${id}/rsvp`}
        className="mt-6 px-6 py-2 bg-white text-blue-600 rounded-lg shadow hover:bg-gray-200 transition"
      >
        RSVP
      </Link>
    </div>
  );
}

export default EventDetails;
