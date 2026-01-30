import React from "react";
import { useState } from "react";
import "./App.css";

export function Login() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState({});
  const handlechange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = {};
    if (!formData.username.trim()) {
      validationErrors.username = "username is required";
    }

    if (!formData.email.trim()) {
      validationErrors.email = "email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      validationErrors.email = "Don't whyne me";
    }

    if (!formData.password.trim()) {
      validationErrors.password = "password is required";
    } else if (formData.password.length < 6) {
      validationErrors.password = "password should be at least character";
    }

    setError(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      alert("form submitted succesfully");
    }
  };

  return (
    <div className="container">
      <form onSubmit={handleSubmit}>
        <h3>Login Form</h3>

        <div className="inputfield">
          <label>Username:</label>
          <div className="inputname">
            <input
              type="text"
              className="name"
              placeholder="username"
              onChange={handlechange}
            />
            {error.username && <span>{error.username}</span>}
          </div>
        </div>

        <div className="inputfield">
          <label>Email:</label>
          <div className="inputname">
            <input
              type="email"
              className="name"
              placeholder="email"
              onChange={handlechange}
            />
            {error.email && <span>{error.email}</span>}
          </div>
        </div>

        <div className="inputfield">
          <label>Password:</label>
          <div className="inputname">
            <input
              type="password"
              className="name"
              placeholder="password"
              onChange={handlechange}
            />
            {error.password && <span>{error.password}</span>}
          </div>
        </div>

        <div className="btn">
          <button>Login</button>
        </div>
      </form>
    </div>
  );
}
