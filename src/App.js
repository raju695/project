import React from 'react';
import './App.css';
import { Routes, Route, BrowserRouter } from 'react-router-dom'; 
import UserRegistration from './User/Components/UserRegistration';
import AdminUserOtp from './Common/Components/AdminUserOtp';
import AdminCollection from './Admin/Components/AdminDashboard';
import AdminUserLogin from './Common/Components/AdminUserLogin';
import UserCollection from './User/Components/UserDashboard';
import UserProfile from './User/Components/UserProfile';
// import Home from './component/Home';

const App = () => {

  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AdminUserLogin/>} />
        <Route path="/UserRegistration" element={<UserRegistration/>} />
        <Route path="/UserAdminOtp" element={<AdminUserOtp/>} />
        <Route path="/AdminCollection" element={<AdminCollection/>} />
        <Route path="/UserCollection" element={<UserCollection/>} />
        <Route path="/UserProfile" element={<UserProfile/>} />
        {/* <Route path="/" element={<Home/>} /> */}
      </Routes>
    </BrowserRouter>
    </>
  );
}

export default App;