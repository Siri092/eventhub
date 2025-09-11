import React from "react";
import { Link } from "react-router-dom";

function Home() {
  const featuredEvents = [
    { id: 1, title: "React Workshop", date: "2025-09-15" },
    { id: 2, title: "Music Concert", date: "2025-09-20" },
    { id: 3, title: "Art Exhibition", date: "2025-09-25" },
  ];

  return (
    <div className="flex flex-col items-center mt-20 text-white">
      <h1 className="text-4xl font-bold mb-6">Home Page</h1>
      <p className="mb-4 text-lg">This is where featured events will be displayed.</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {featuredEvents.map((event) => (
          <div key={event.id} className="bg-blue-500 p-4 rounded-lg shadow hover:bg-blue-400 transition">
            <Link to={`/event/${event.id}`}>
              <h2 className="text-2xl font-bold">{event.title}</h2>
              <p className="mt-2">Date: {event.date}</p>
            </Link>
            
            <div className="mt-4 flex space-x-2">
              <Link
                to={`/event/${event.id}/rsvp`}
                className="px-4 py-2 bg-white text-blue-600 rounded hover:bg-gray-200"
              >
                RSVP
              </Link>
              <Link
                to={`/event/${event.id}/attendees`}
                className="px-4 py-2 bg-white text-blue-600 rounded hover:bg-gray-200"
              >
                Attendees
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
