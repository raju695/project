import React, { useState } from 'react';
import './App.css';
import { Routes, Route, BrowserRouter } from 'react-router-dom'; 
import UserRegistration from './User/Components/UserRegistration';
import AdminUserOtp from './Common/Components/AdminUserOtp';
import AdminCollection from './Admin/Components/AdminDashboard';
import AdminUserLogin from  './Common/Components/AdminUserLogin';
import UserCollection from './User/Components/UserDashboard';
import UserProfile from './User/Components/UserProfile';
import Welcome from './Common/Components/Welcome';
import ToastMessage from './ToastMessage'; // Importing ToastMessage

const App = () => {
  // State for toast notifications
  const [toastData, setToastData] = useState({
    type: '',
    message: '',
  });

  // Function to trigger toast
  const triggerToast = (type, message) => {
    setToastData({ type, message });
  };

  return (
    <>
      <BrowserRouter>
        {/* Display toast notification container */}
        <ToastMessage type={toastData.type} message={toastData.message} />

        <Routes>
          <Route path="/" element={<AdminUserLogin triggerToast={triggerToast} />} />
          <Route path="/UserRegistration" element={<UserRegistration triggerToast={triggerToast} />} />
          <Route path="/UserAdminOtp" element={<AdminUserOtp triggerToast={triggerToast} />} />
          <Route path="/AdminDashboard" element={<AdminCollection triggerToast={triggerToast} />} />
          <Route path="/UserDashboard" element={<UserCollection triggerToast={triggerToast} />} />
          <Route path="/UserProfile" element={<UserProfile triggerToast={triggerToast} />} />
          <Route path="/Welcome" element={<Welcome triggerToast={triggerToast} />} />
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
