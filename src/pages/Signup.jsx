import React from "react";

function Signup() {
  return (
    <div className="flex flex-col items-center justify-center mt-20 text-white">
      <h1 className="text-4xl font-bold">Signup Page</h1>
      <p className="mt-4 text-lg">Users can create a new account here.</p>
      
      <form className="mt-6 flex flex-col gap-4 w-80">
        <input
          type="text"
          placeholder="Full Name"
          className="p-2 rounded bg-white text-black"
        />
        <input
          type="email"
          placeholder="Email"
          className="p-2 rounded bg-white text-black"
        />
        <input
          type="password"
          placeholder="Password"
          className="p-2 rounded bg-white text-black"
        />
        <button
          type="submit"
          className="mt-2 p-2 bg-blue-600 rounded hover:bg-blue-500 transition"
        >
          Signup
        </button>
      </form>
    </div>
  );
}

export default Signup;
