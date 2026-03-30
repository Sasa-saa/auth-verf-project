import React, { useState } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  showSuccess,
  showError,
  showInfo,
  showWarning,
} from "../context/toastHelpers";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Error: missing fields
    if (!email || !password) {
      showError("Please fill in all fields!");
      return;
    }

    // Warning: password too short
    if (password.length < 6) {
      showWarning("Password is too short — minimum 6 characters!");
      return;
    }

    // Info: demo account
    if (email === "demo@example.com") {
      showInfo("You’re logging in with a demo account.");
    }

    // Success: everything valid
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

      {/* Extra buttons to test info and warning */}
      <button onClick={() => showInfo("This is an info message!")}>
        Show Info
      </button>
      <button onClick={() => showWarning("This is a warning message!")}>
        Show Warning
      </button>

      {/* Toast container must be included once */}
      <ToastContainer />
    </div>
  );
}

export default LoginForm;
