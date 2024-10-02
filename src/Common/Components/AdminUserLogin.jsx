import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AdminUserLogin() {
    const [activeTab, setActiveTab] = useState('loginTab');
    const [animating, setAnimating] = useState(false);
    const [showToast, setShowToast] = useState(false);
    const navigate = useNavigate();

    const handleTabClick = (tab) => {
        if (tab === activeTab || animating) return;
        setAnimating(true);
        setTimeout(() => {
            setActiveTab(tab);
            setAnimating(false);
        }, 300);
    };

    // Function to handle login
    const handleLogin = (event) => {
        event.preventDefault(); // Prevent form submission
        setShowToast(true); // Show toast message

        // Hide the toast after 3 seconds
        setTimeout(() => {
            setShowToast(false);
            navigate('/UserAdminOtp'); // Navigate to UserAdminOtp after successful login
        }, 3000);
    };

    return (
        <div className="login-container">
            <div className='login-card'>
                <h1 className="login-title">LIBRARY</h1>

                <div className="login-box">
                    <div className="tab-buttons">
                        <button
                            onClick={() => handleTabClick('loginTab')}
                            className={activeTab === 'loginTab' ? 'tab-active' : 'tab-inactive'}
                        >
                            Admin
                        </button>

                        <button
                            onClick={() => handleTabClick('registerTab')}
                            className={activeTab === 'registerTab' ? 'tab-active' : 'tab-inactive'}
                        >
                            User
                        </button>
                    </div>

                    <div className={`form-container ${animating ? 'animating' : ''}`}>
                        {activeTab === 'loginTab' && (
                            <div className={`fade-in-form ${animating ? 'fade-out' : ''}`}>
                                <h3 className="form-title">Admin Login</h3>
                                <form onSubmit={handleLogin}>
                                    <div className="input-group">
                                        <label>Email :</label>
                                        <input type="email" name="email" className='input-field' placeholder="Enter your email" />
                                    </div>
                                    <div className="input-group">
                                        <label>Password :</label>
                                        <input type="password" name="password" placeholder="Enter your password" />
                                    </div>
                                    <button type="submit" className="login-button">Login</button>
                                </form>
                            </div>
                        )}

                        {activeTab === 'registerTab' && (
                            <div className={`fade-in-form ${animating ? 'fade-out' : ''}`}>
                                <h3 className="form-title">User Login</h3>
                                <form onSubmit={handleLogin}>
                                    <div className="input-group">
                                        <label>Email :</label>
                                        <input type="email" name="email" placeholder="Enter your email" />
                                    </div>
                                    <div className="input-group">
                                        <label>Password :</label>
                                        <input type="password" name="password" placeholder="Enter your password" />
                                    </div>
                                    <button type="submit" className="login-button">Login</button>
                                    <p className="note1">
                                        <b>NOTE</b>: Don't have an account,{' '}
                                        <a
                                            href="#!"
                                            onClick={() => navigate('/UserRegistration')}
                                            className="signup-link"
                                        >
                                            Sign Up
                                        </a>
                                    </p>
                                </form>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Toast message */}
            {showToast && (
                <div className="toast">
                    <div className="toast-content">
                        <span className="check-icon">&#10004;</span> {/* Checkmark icon */}
                        Login successful!
                    </div>
                </div>
            )}
        </div>
    );
}

export default AdminUserLogin;
