import React, { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

const initialLoginData = {
  email: "",
  password: "",
};

const Login = () => {
  const [loginData, setLoginData] = useState(initialLoginData);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLoginData({ ...loginData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:4300/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(loginData),
      });

      const data = await response.json();
      console.log(data);

      if (response.ok) {
        toast.success("Login successful!");
      } else {
        toast.error(data.message || "Login failed!");
      }
    } catch (error) {
      toast.error(`Error: ${error.message}`);
    }

    setLoginData(initialLoginData);
  };

  return (
    <div>
      <Link to={"/register"}
      className="bg-red-500 w-14 h-auto mt-10 ml-12 rounded-xl text-center text-white"
      >
      BACK
      </Link>

      <section className="flex items-center justify-center min-h-screen bg-gray-100">
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md"
        >
          <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
            Login
          </h2>

          {/* Email */}
          <label className="block mb-2 text-sm font-medium text-gray-700">
            Email
          </label>
          <input
            type="email"
            name="email"
            value={loginData.email}
            onChange={handleChange}
            className="w-full px-4 py-2 mb-4 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />

          {/* Password */}
          <label className="block mb-2 text-sm font-medium text-gray-700">
            Password
          </label>
          <input
            type="password"
            name="password"
            value={loginData.password}
            onChange={handleChange}
            className="w-full px-4 py-2 mb-6 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />

          <Link to={"/forgot-password"}
          className="mb-3 hover:text-blue-900"
          >
            Forgot password?
          </Link>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg mt-2 hover:bg-blue-700 transition duration-200"
          >
            Login
          </button>
        </form>
      </section>
    </div>
  );
};

export default Login;
