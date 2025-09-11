import React from "react";

function MyEvents() {
  // Sample events for demonstration
  const myEvents = [
    { id: 1, title: "React Workshop", date: "2025-09-15" },
    { id: 2, title: "Music Concert", date: "2025-09-20" },
  ];

  return (
    <div className="flex flex-col items-center mt-20 text-white">
      <h1 className="text-4xl font-bold mb-6">My Events</h1>
      <p className="mb-4 text-lg">This is where your created or joined events will appear.</p>
      
      {myEvents.length === 0 ? (
        <p>No events found. Create or join some events!</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {myEvents.map(event => (
            <div key={event.id} className="bg-blue-500 p-4 rounded-lg shadow hover:bg-blue-400 transition cursor-pointer">
              <h2 className="text-2xl font-bold">{event.title}</h2>
              <p className="mt-2">Date: {event.date}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyEvents;
