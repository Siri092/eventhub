// src/CreateEvent.jsx
import React, { useState } from "react";
import axios from "axios";

function CreateEvent() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    time: "",
    location: "",
    capacity: "",
    category: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Send data to backend
      const response = await axios.post("http://localhost:5000/events", formData);
      alert("Event created successfully!");
      console.log("Created Event:", response.data);

      // Clear form after submission
      setFormData({
        title: "",
        description: "",
        date: "",
        time: "",
        location: "",
        capacity: "",
        category: ""
      });
    } catch (error) {
      console.error("Error creating event:", error);
      alert("Failed to create event. Check console.");
    }
  };

  return (
    <div className="flex flex-col items-center mt-20 text-white">
      <h1 className="text-4xl font-bold mb-6">Create New Event</h1>
      <form onSubmit={handleSubmit} className="w-full max-w-md bg-blue-500 p-6 rounded-lg shadow space-y-4">
        <input type="text" name="title" placeholder="Event Title" value={formData.title} onChange={handleChange} className="w-full p-2 rounded text-black" required />
        <textarea name="description" placeholder="Event Description" value={formData.description} onChange={handleChange} className="w-full p-2 rounded text-black" required />
        <input type="date" name="date" value={formData.date} onChange={handleChange} className="w-full p-2 rounded text-black" required />
        <input type="time" name="time" value={formData.time} onChange={handleChange} className="w-full p-2 rounded text-black" required />
        <input type="text" name="location" placeholder="Location" value={formData.location} onChange={handleChange} className="w-full p-2 rounded text-black" required />
        <input type="number" name="capacity" placeholder="Capacity" value={formData.capacity} onChange={handleChange} className="w-full p-2 rounded text-black" required />
        <input type="text" name="category" placeholder="Category" value={formData.category} onChange={handleChange} className="w-full p-2 rounded text-black" />
        <button type="submit" className="w-full py-2 bg-white text-blue-600 font-bold rounded hover:bg-gray-200 transition">
          Create Event
        </button>
      </form>
    </div>
  );
}

export default CreateEvent;
