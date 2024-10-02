import React, { useState } from 'react';
import lib1 from '../../Assets/images/lib1.jpeg';
 // Import your default image

function UserProfile() {
  const [adminDetails, setAdminDetails] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    image: null,
    imagePreview: lib1,  // Set default image initially
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAdminDetails({ ...adminDetails, [name]: value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAdminDetails({ ...adminDetails, image: file, imagePreview: reader.result });
      };
      reader.readAsDataURL(file);  // Convert image to data URL for preview
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(adminDetails); // Handle form submission logic here
  };

  const handleDeleteProfile = () => {
    // Logic to delete profile goes here
    // For example, reset state or call an API endpoint
    if (window.confirm("Are you sure you want to delete your profile? This action cannot be undone.")) {
      setAdminDetails({
        name: '',
        email: '',
        phone: '',
        password: '',
        image: null,
        imagePreview: lib1,
      });
      console.log("Profile deleted"); // You can also call an API to delete the profile
    }
  };

  return (
    <div className="profileContainer">
      <div className="profileForm">
        <h1 className="profileTitle" style={{ fontSize: '24px', color: '#015d67', marginBottom: '20px', textAlign: 'center' }}>
          Profile Page
        </h1>

        {/* Profile Image and Upload */}
        <div className="profileImageContainer">
          <label htmlFor="profileImageInput">
            <img
              src={adminDetails.imagePreview}
              alt="Profile Preview"
              className="profileImage"
              style={{ cursor: 'pointer', width: '150px', height: '150px', borderRadius: '50%' }}
            />
          </label>
          <input
            id="profileImageInput"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            style={{ display: 'none' }}  // Hidden input, triggered by clicking on the image
          />
        </div>

        {/* Profile Form */}
        <form onSubmit={handleSubmit} className="profileFormContent">
          <div className="formGroup">
            <label htmlFor="name" className="formLabel">Name:</label>
            <input
              type="text"
              name="name"
              value={adminDetails.name}
              onChange={handleChange}
              placeholder="Enter Admin Name"
              className="formInput"
            />
          </div>

          <div className="formGroup">
            <label htmlFor="email" className="formLabel">Email:</label>
            <input
              type="email"
              name="email"
              value={adminDetails.email}
              onChange={handleChange}
              placeholder="Enter Admin Email"
              className="formInput"
            />
          </div>

          <div className="formGroup">
            <label htmlFor="phone" className="formLabel">Phone Number:</label>
            <input
              type="text" // Use text type for phone input
              name="phone"
              value={adminDetails.phone}
              onChange={handleChange}
              placeholder="Enter Phone Number"
              className="formInput" // Apply the same class as other fields
            />
          </div>

          <div className="formGroup">
            <label htmlFor="password" className="formLabel">Password:</label>
            <input
              type="password"
              name="password"
              value={adminDetails.password}
              onChange={handleChange}
              placeholder="Enter Password"
              className="formInput"
            />
          </div>

          <button type="submit" className="submitButton">Submit</button>
        </form>

        {/* Delete Profile Button */}
        <button onClick={handleDeleteProfile} className="deleteButton" style={{ marginTop: '20px', color: 'red' }}>
          Delete Profile
        </button>
      </div>
    </div>
  );
}

export default UserProfile;
