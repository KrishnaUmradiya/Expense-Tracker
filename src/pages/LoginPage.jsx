import React from 'react'
import '../style/LoginPage.css'
import logo from '../assets/blog2.jpg'
const LoginPage = () => {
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
                <form>
                    <label>Name</label>
                    <input type="text" name="name" id="" placeholder='Enter Name' required/>
                    <label>Email</label>
                    <input type="email" name="email" id="" placeholder='Email address' required/>
                    <label>Password</label>
                    <input type="password" name="password" id="" placeholder='Password' required/>
                    <button type='submit' className='signin-btn'>SIGN IN</button>
                </form>
            </div>
        </div>
    </div>
    </>
  )
}

export default LoginPage