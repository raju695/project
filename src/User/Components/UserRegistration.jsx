import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import ToastMessage, { showSuccessToast, showErrorToast } from '../../ToastMessage'; 

const UserRegistration = () => {
    const [formData, setFormData] = useState({
        name: '', // Updated from firstname to name
        rollnumber: '',
        email: '',
        password: '',
        phone_number: '', // Updated to match serializer field
        gender: '',
        department: '',
        Cpassword: '',
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Ensure password and confirm password match
        if (formData.password !== formData.Cpassword) {
            showErrorToast('Passwords do not match!');
            return;
        }

        // Prepare data for registration
        const dataToSubmit = {
            name: formData.name,
            roll_number: formData.rollnumber, // Updated field name to match the serializer
            phone_number: formData.phone_number, // Updated field name to match the serializer
            email: formData.email,
            password: formData.password,
            gender: formData.gender,
            department: formData.department,
        };

        axios.post('http://localhost:8000/myapp/register-user/', dataToSubmit)
            .then(response => {
                console.log('User Created', response.data);
                showSuccessToast('Registration successful!');
               
            })
            .catch(error => {
                console.error('There was an error!', error);
                showErrorToast('Registration failed! Please try again.');
            });
    };

    return (
        <div className="registration-container">
            <ToastMessage />
            <div className="card">
                <h1 className="headingreg">User Registration Form</h1>
                <form onSubmit={handleSubmit}>
                    <div className="grid">
                        <div className="field-container">
                            <label><b>Name:</b></label>
                            <input 
                                type="text" 
                                name="name" // Changed from firstname to name
                                placeholder="Enter your name" 
                                value={formData.name} // Updated to reflect name
                                onChange={handleChange} 
                                required 
                            />
                        </div>

                        <div className="field-container">
                            <label><b>Roll No:</b></label>
                            <input 
                                type="text" 
                                name="rollnumber" 
                                placeholder="Enter your roll number" 
                                value={formData.rollnumber} 
                                onChange={handleChange} 
                                required 
                            />
                        </div>

                        <div className="field-container">
                            <label><b>Phone No:</b></label>
                            <input 
                                type="tel" 
                                name="phone_number" // Updated to match the serializer
                                placeholder="Enter your phone number" 
                                value={formData.phone_number} // Updated to match the serializer
                                onChange={handleChange} 
                                required 
                            />
                        </div>

                        <div className="field-container">
                            <label><b>Email:</b></label>
                            <input 
                                type="email" 
                                name="email" 
                                placeholder="Enter your email" 
                                value={formData.email} 
                                onChange={handleChange} 
                                required 
                            />
                        </div>

                        <div className="field-container">
                            <label><b>Password:</b></label>
                            <input 
                                type="password" 
                                name="password" 
                                placeholder="Enter your password" 
                                value={formData.password} 
                                onChange={handleChange} 
                                required 
                            />
                        </div>

                        <div className="field-container">
                            <label><b>Confirm Password:</b></label>
                            <input 
                                type="password" 
                                name="Cpassword" 
                                placeholder="Confirm your password" 
                                value={formData.Cpassword} 
                                onChange={handleChange} 
                                required 
                            />
                        </div>

                        <div className="field-container">
                            <label><b>Gender:</b></label>
                            <select name="gender" value={formData.gender} onChange={handleChange} required>
                                <option value="">Select your gender</option>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="others">Others</option>
                            </select>
                        </div>

                        <div className="field-container">
                            <label><b>Department:</b></label>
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

                    <button type="submit" className="submit-btn"><b>Submit</b></button>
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
