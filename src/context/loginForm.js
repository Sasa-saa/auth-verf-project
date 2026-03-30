// context/LoginForm.js
import React, { useState } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { showSuccess, showError, showInfo, showWarning } from "./toastHelpers";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      showError("Please fill in all fields!");
      return;
    }

    if (password.length < 6) {
      showWarning("Password is too short — minimum 6 characters!");
      return;
    }

    if (email === "demo@example.com") {
      showInfo("You’re logging in with a demo account.");
    }

    showSuccess("Login successful!");
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br />
        <button type="submit">Login</button>
      </form>

      {/* Toast container must be included once */}
      <ToastContainer />
    </div>
  );
}

export default LoginForm;