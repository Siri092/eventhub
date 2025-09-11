import React, { useState } from "react";

function LoginForm({ login }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("guest"); // default role

  const handleSubmit = (e) => {
    e.preventDefault();

    // Create user object
    const userData = { name, email, role };

    // Call login function from parent (App.jsx)
    login(userData);
  };

  return (
    <div className="flex justify-center mt-20">
      <form
        onSubmit={handleSubmit}
        className="bg-blue-500 p-6 rounded-lg shadow-md space-y-4 w-full max-w-sm"
      >
        <h2 className="text-2xl font-bold text-white text-center">Login</h2>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2 rounded text-black"
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 rounded text-black"
          required
        />
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="w-full p-2 rounded text-black"
        >
          <option value="guest">Guest</option>
          <option value="host">Host</option>
        </select>
        <button
          type="submit"
          className="w-full py-2 bg-white text-blue-600 font-bold rounded hover:bg-gray-200 transition"
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default LoginForm;
