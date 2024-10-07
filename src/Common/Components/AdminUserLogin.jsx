import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import ToastMessage, { showSuccessToast, showErrorToast } from '../../ToastMessage'; 
function AdminUserLogin() {
    const [activeTab, setActiveTab] = useState('loginTab');
    const [animating, setAnimating] = useState(false);
    const [showToast, setShowToast] = useState(false);
    const [adminEmail, setAdminEmail] = useState('');
    const [adminPassword, setAdminPassword] = useState('');
    const [userEmail, setUserEmail] = useState('');
    const [userPassword, setUserPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const navigate = useNavigate();

    const handleTabClick = (tab) => {
        if (tab === activeTab || animating) return;
        setAnimating(true);
        setTimeout(() => {
            setActiveTab(tab);
            setAnimating(false);
        }, 300);
    };

    const handleAdminLogin = async (event) => {
        event.preventDefault(); // Prevent form submission
    
        // Validate admin email and password fields
        if (!adminEmail || !adminPassword) {
            showErrorToast("Admin email and password are required.");
            return;
        }
    
        try {
            // Send the login request to the backend
            const response = await axios.post('http://127.0.0.1:8000/myapp/admin-login/', {
                email: adminEmail.trim(),  // Ensure no extra spaces
                password: adminPassword.trim(),
            }, {
                headers: {
                    'Content-Type': 'application/json',
                },
            });
    
            // Check if the response status indicates success
            if (response.status === 200) {
                    showSuccessToast("Admin Login Successfully , Redirecting to otp ");
                    navigate('/UserAdminOtp'); // Redirect to OTP page
                }
             else {
                // In case the response does not indicate success
                showErrorToast(response.data.message || "Admin login failed. Please try again.");
            }
        } catch (error) {
            // Handle errors during the request
            if (error.response) {
                // The request was made, and the server responded with a status code that falls outside the 2xx range
                console.error("Error response:", error.response.data); // Log error response from the backend
                showErrorToast(error.response.data.message || "Invalid admin login credentials.");
            } else if (error.request) {
                // The request was made but no response was received
                console.error("No response received:", error.request); // Log request
                showErrorToast("No response from the server. Please check your network or try again later.");
            } else {
                // Something else happened while setting up the request
                console.error("Error message:", error.message);
                showErrorToast("An unexpected error occurred. Please try again later.");
            }
        }
    };
    
// Separate User login handler
const handleUserLogin = async (event) => {
    event.preventDefault(); // Prevent form submission

    if (!userEmail || !userPassword) {
        showErrorToast("User email and password are required.");
        return;
    }

    try {
        const response = await axios.post('http://127.0.0.1:8000/myapp/user-login/', {
            email: userEmail.trim(),  // Ensure no extra spaces
            password: userPassword.trim(),
        }, {
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (response.status === 200) {
            showSuccessToast("User Login Successfully , Redirecting to otp "); // Show toast message
            setTimeout(() => {
                setShowToast(false);
                navigate('/UserAdminOtp'); // Redirect to OTP page
            }, 3000);
        }
    } catch (error) {
        if (error.response) {
            // The request was made and the server responded with a status code outside 2xx
            console.error(error.response.data); // Log the error response from the backend
            showErrorToast(error.response.data.message || "Invalid user login credentials.");
        } else if (error.request) {
            // The request was made but no response was received
            console.error(error.request); // Log the request
            showErrorToast("No response from server. Please check your network or try again later.");
        } else {
            // Something happened in setting up the request that triggered an error
            console.error('Error', error.message);
            showErrorToast("An unexpected error occurred.");
        }
    }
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
                                <form onSubmit={handleAdminLogin}>
                                    <div className="input-group">
                                        <label>Email :</label>
                                        <input
                                            type="email"
                                            name="adminEmail"
                                            className='input-field'
                                            placeholder="Enter your email"
                                            value={adminEmail}
                                            onChange={(e) => setAdminEmail(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div className="input-group">
                                        <label>Password :</label>
                                        <input
                                            type="password"
                                            name="adminPassword"
                                            placeholder="Enter your password"
                                            value={adminPassword}
                                            onChange={(e) => setAdminPassword(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <button type="submit" className="login-button">Login</button>
                                    {errorMessage && <p className="error-message">{errorMessage}</p>}
                                </form>
                            </div>
                        )}

                        {activeTab === 'registerTab' && (
                            <div className={`fade-in-form ${animating ? 'fade-out' : ''}`}>
                                <h3 className="form-title">User Login</h3>
                                <form onSubmit={handleUserLogin}>
                                    <div className="input-group">
                                        <label>Email :</label>
                                        <input 
                                            type="email" 
                                            name="userEmail" 
                                            placeholder="Enter your email" 
                                            value={userEmail}
                                            onChange={(e) => setUserEmail(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div className="input-group">
                                        <label>Password :</label>
                                        <input 
                                            type="password" 
                                            name="userPassword" 
                                            placeholder="Enter your password" 
                                            value={userPassword}
                                            onChange={(e) => setUserPassword(e.target.value)}
                                            required
                                        />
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
                                    {errorMessage && <p className="error-message">{errorMessage}</p>}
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
                        Login successful! Redirecting to OTP page...
                    </div>
                </div>
            )}
        </div>
    );
}

export default AdminUserLogin;
