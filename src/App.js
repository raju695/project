import React, { useState, useEffect } from 'react';
import './App.css';
import { Routes, Route, BrowserRouter } from 'react-router-dom';
import UserRegistration from './User/Components/UserRegistration';
import AdminUserOtp from './Common/Components/AdminUserOtp';
import AdminDashboard from './Admin/Components/AdminDashboard'; // Ensure AdminDashboard is imported correctly
import AdminUserLogin from './Common/Components/AdminUserLogin';
import UserDashboard from './User/Components/UserDashboard';
import UserProfile from './User/Components/UserProfile';
import Welcome from './Common/Components/Welcome';
import ToastMessage from './ToastMessage'; // Importing ToastMessage
import 'bootstrap/dist/css/bootstrap.min.css';
import MainPage from './MainPage';
import ImageScroll from './ImageScroll';
// import AdminPrivateRouting from './Admin/Components/AdminPrivateRouting';
// import UserPrivateRouting from './Admin/Components/AdminPrivateRouting';
// import PrivateRouting from './PrivateRouting';
const App = () => {
  // State for toast notifications
  const [toastData, setToastData] = useState({
    type: '',
    message: '',
  });


  // State for books data
  const [books, setBooks] = useState([]);
  const [issuedBooks, setIssuedBooks] = useState([]); // Initialize issued books state
  // const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  // const [isStudentAuthenticated, setIsStudentAuthenticated] = useState(false);
  // useEffect(() => {
  //   // Check if admin or student is authenticated from localStorage or token
  //   setIsAdminAuthenticated(localStorage.getItem('adminAuthenticated') === 'true');
  //   setIsStudentAuthenticated(localStorage.getItem('studentAuthenticated') === 'true');
  // }, []);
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
          
          <Route path="login" element={<AdminUserLogin triggerToast={triggerToast} />} />
          <Route path="/UserRegistration" element={<UserRegistration triggerToast={triggerToast} />} />
          <Route path="/UserAdminOtp" element={<AdminUserOtp triggerToast={triggerToast} />} />
          <Route path="/AdminDashboard" element={ 
            //  <PrivateRouting isAuthenticated={isAdminAuthenticated}> 
              <AdminDashboard triggerToast={triggerToast} />
            /* </PrivateRouting>  */
           } />
          <Route path="/UserDashboard" element={ 
            // <PrivateRouting isAuthenticated={isStudentAuthenticated}> 
              <UserDashboard triggerToast={triggerToast} />
            // </PrivateRouting> 
            } />
          <Route path="/UserProfile" element={<UserProfile triggerToast={triggerToast} />} />
          <Route path="/Welcome" element={<Welcome triggerToast={triggerToast} />} />
          <Route path="/" element={<MainPage triggerToast={triggerToast} />} />
          <Route path="/imagescroll" element={<ImageScroll triggerToast={triggerToast} />} />

        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
