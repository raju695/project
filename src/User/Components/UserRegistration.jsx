import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import ToastMessage, { showSuccessToast, showErrorToast } from '../../ToastMessage';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faIdCard, faEnvelope, faPhone, faLock } from '@fortawesome/free-solid-svg-icons'; // Import FontAwesome icons

const UserRegistration = () => {
    const [formData, setFormData] = useState({
        name: '',
        student_id: '',  // Changed from rollnumber to student_id
        email: '',
        password: '',
        phone_number: '',
        gender: '',
        department: '',
        Cpassword: '',
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showCPassword, setShowCPassword] = useState(false);
    const [loading, setLoading] = useState(false); // Add loading state

    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (formData.password !== formData.Cpassword) {
            showErrorToast('Passwords do not match!');
            return;
        }

        const dataToSubmit = {
            name: formData.name,
            student_id: formData.student_id,  // Changed field
            phone_number: formData.phone_number,
            email: formData.email,
            password: formData.password,
            gender: formData.gender,
            department: formData.department,
        };

        setLoading(true); // Set loading to true when starting submission

        axios.post('http://localhost:8000/myapp/register-user/', dataToSubmit)
            .then(response => {
                console.log('User Created', response.data);
                showSuccessToast('Registration successful!');

                // Delay navigation to allow the user to see the success toast
                setTimeout(() => {
                      // Redirect to home/login page after success
                }, 3000); // 2-second delay before redirecting
            })
            .catch(error => {
                console.error('There was an error!', error);
                showErrorToast('Registration failed! Please try again.');
            })
            .finally(() => {
                setLoading(false); // Set loading back to false when done
            });
    };

    return (
        <div className="registration-container">
            <ToastMessage />
            <div className="card">
                <h1 className="headingreg">User Registration Form</h1>
                <form onSubmit={handleSubmit}>
                    <div className="grid">

                        {/* Name Field */}
                        <div className="field-container">
                            <label><b>Name:</b></label>
                            <div className="input-wrapper">
                                <FontAwesomeIcon icon={faUser} className="input-icon" />
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Enter your name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        {/* Student ID Field */}
                        <div className="field-container">
                            <label><b>Student ID:</b></label>
                            <div className="input-wrapper">
                                <FontAwesomeIcon icon={faIdCard} className="input-icon" />
                                <input
                                    type="text"
                                    name="student_id"  // Changed from rollnumber to student_id
                                    placeholder="Enter your student ID"
                                    value={formData.student_id}  // Changed field name
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        {/* Phone Number Field */}
                        <div className="field-container">
                            <label><b>Phone No:</b></label>
                            <div className="input-wrapper">
                                <FontAwesomeIcon icon={faPhone} className="input-icon" />
                                <input
                                    type="tel"
                                    name="phone_number"
                                    placeholder="Enter your phone number"
                                    value={formData.phone_number}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        {/* Email Field */}
                        <div className="field-container">
                            <label><b>Email:</b></label>
                            <div className="input-wrapper">
                                <FontAwesomeIcon icon={faEnvelope} className="input-icon" />
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        {/* Password Field */}
                        <div className="field-container">
                            <label><b>Password:</b></label>
                            <div className="input-wrapper">
                                <FontAwesomeIcon icon={faLock} className="input-icon" />
                                <input
                                    type="password"
                                    name="password"
                                    placeholder="Enter your password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        {/* Confirm Password Field */}
                        <div className="field-container">
                            <label><b>Confirm Password:</b></label>
                            <div className="input-wrapper">
                                <FontAwesomeIcon icon={faLock} className="input-icon" />
                                <input
                                    type="password"
                                    name="Cpassword"
                                    placeholder="Confirm your password"
                                    value={formData.Cpassword}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        {/* Gender Field */}
                        <div className="field-container">
                            <label><b>Gender:</b></label>
                            <div className="input-wrapper">
                                <select name="gender" value={formData.gender} onChange={handleChange} required>
                                    <option value="">Select your gender</option>
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                    <option value="others">Others</option>
                                </select>
                            </div>
                        </div>

                        {/* Department Field */}
                        <div className="field-container">
                            <label><b>Department:</b></label>
                            <div className="input-wrapper">
                                <select name="department" value={formData.department} onChange={handleChange} required>
                                    <option value="">Select your department</option>
                                    <option value="CME">CME</option>
                                    <option value="ECE">ECE</option>
                                    <option value="EEE">EEE</option>
                                    <option value="ME">ME</option>
                                    <option value="AA">AA</option>
                                    <option value="AU">AU</option>
                                    <option value="DC">DC</option>
                                </select>
                            </div>
                        </div>

                    </div>

                    <button type="submit" className={`submit-btn ${loading ? 'loading' : ''}`} disabled={loading}>
                        <span className="button-text"><b>Submit</b></span>
                        {loading && <div className="spinner"></div>}
                    </button>

                    <p className="note">
                        <b>NOTE</b>: Have an account?{' '}
                        <a href="/" onClick={() => navigate('/')}>Login</a>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default UserRegistration;
