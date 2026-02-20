import React, { useState } from "react";
import "../style/LoginPage.css";
import logo from "../assets/blog2.jpg";
import { useNavigate } from "react-router-dom";
const LoginPage = () => {
    const navigate = useNavigate()
  const [users, setUsers] = useState({
    name: "",
    email: "",
    password: "",
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setUsers({
      ...users,
      [name]: value,
    });
  };
  const handleSubmit = (e) => {
    e.preventDefault();

    // Save to localStorage
    localStorage.setItem("user", JSON.stringify(users));

    alert("User data saved in localStorage");
     navigate("/dashboard");
  };
  return (
    <>
      <div className="login-page">
        <div className="login-left">
          <img src={logo} alt="logo" />
          <h1>Personal Expense Tracker</h1>
          <p>Track,manage & control your daily expense easily</p>
        </div>
        <div className="login-right">
          <div className="login-card">
            <div className="header-row">
              <i className="login-icon"></i>
              <h3 className="app-title">Welcome Back</h3>
            </div>
            <h2 className="login-title">Login Now</h2>
            <form onSubmit={handleSubmit}>
              <label>Name</label>
              <input
                type="text"
                name="name"
                id=""
                value={users.name}
                onChange={handleChange}
                placeholder="Enter Name"
                required
              />
              <label>Email</label>
              <input
                type="email"
                name="email"
                id=""
                value={users.email}
                onChange={handleChange}
                placeholder="Email address"
                required
              />
              <label>Password</label>
              <input
                type="password"
                name="password"
                id=""
                value={users.password}
                onChange={handleChange}
                placeholder="Password"
                required
              />
              <button type="submit" className="signin-btn">
                SIGN IN
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginPage;
