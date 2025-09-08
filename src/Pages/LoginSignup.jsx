import React, { useState } from "react";
import "./CSS/LoginSignup.css";

const LoginSignUp = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleContinue = () => {
    console.log("User Data:", form);
    alert(`Signing up ${form.name} with email ${form.email}`);
    // TODO: Send to backend API
  };

  return (
    <div className="logInSignUp">
      <div className="logInSignUp-container">
        <h1>Sign Up</h1>
        <div className="logInSignUp-fields">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
          />
        </div>
        <button onClick={handleContinue}>Continue</button>

        <p className="logInSignUp-login">
          Already have an account? <span>LogIn Here</span>
        </p>

        <div className="logInSignUp-agree">
          <input type="checkbox" />
          <p>By continuing, I agree to the terms of use & privacy policy. </p>
        </div>
      </div>
    </div>
  );
};

export default LoginSignUp;
