// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import axios from 'axios';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faEnvelope, faLock, faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
// import ToastMessage, { showSuccessToast, showErrorToast } from '../../ToastMessage';

// function AdminUserLogin() {
//   const [activeTab, setActiveTab] = useState('loginTab');
//   const [animating, setAnimating] = useState(false);
//   const [adminEmail, setAdminEmail] = useState('');
//   const [adminPassword, setAdminPassword] = useState('');
//   const [userEmail, setUserEmail] = useState('');
//   const [userPassword, setUserPassword] = useState('');
//   const [errorMessage, setErrorMessage] = useState('');
//   const [successMessage, setSuccessMessage] = useState(''); // New state variable
//   const [showAdminPassword, setShowAdminPassword] = useState(false);
//   const [showUserPassword, setShowUserPassword] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const navigate = useNavigate();



//   const handleTabClick = (tab) => {
//     if (tab === activeTab || animating) return;
//     setAnimating(true);
//     setTimeout(() => {
//       setActiveTab(tab);
//       setAnimating(false);
//     }, 300);
//   };

// //   const handleAdminLogin = async (event) => {
// //     event.preventDefault();
// //     if (!adminEmail || !adminPassword) {
// //       showErrorToast("Admin email and password are required.");
// //       return;
// //     }
// //     setLoading(true);
// //     try {
// //       const response = await axios.post('http://127.0.0.1:8000/myapp/admin-login/', {
// //         email: adminEmail.trim(),
// //         password: adminPassword.trim(),
// //       }, { headers: { 'Content-Type': 'application/json' } });

// //       if (response.status === 200) {
// //         localStorage.setItem('adminAuthenticated', 'true');
// //         localStorage.setItem('isadmin', true);
// //         localStorage.setItem('email', adminEmail.trim());
// //         localStorage.setItem('access_token', response.data.access_token);
// //         setSuccessMessage("Admin Login Successfully, Redirecting to OTP"); // Set success message
// //         showSuccessToast(successMessage); // Show success toast
// //         navigate('/UserAdminOtp');
// //       } else {
// //         showErrorToast(response.data.message || "Admin login failed. Please try again.");
// //       }
// //     } catch (error) {
// //       if (error.response) {
// //         showErrorToast(error.response.data.message || "Invalid admin login credentials.");
// //       } else if (error.request) {
// //         showErrorToast("No response from the server. Please check your network or try again later.");
// //       } else {
// //         showErrorToast("An unexpected error occurred. Please try again later.");
// //       }
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// const handleAdminLogin = async (event) => {
//     event.preventDefault();
//     if (!adminEmail || !adminPassword) {
//       showErrorToast("Admin email and password are required.");
//       return;
//     }
//     setLoading(true);
//     try {
//       const response = await axios.post('http://127.0.0.1:8000/myapp/admin-login/', {
//         email: adminEmail.trim(),
//         password: adminPassword.trim(),
//       }, { headers: { 'Content-Type': 'application/json' } });

//       if (response.status === 200) {
//         localStorage.setItem('adminAuthenticated', 'true');
//         localStorage.setItem('isadmin', true);
//         localStorage.setItem('email', adminEmail.trim());

//         localStorage.setItem('access_token', response.data.access_token);
//         setSuccessMessage('Admin Login Successfully, Redirecting to OTP')
//         showSuccessToast("Admin Login Successfully, Redirecting to OTP");
//         navigate('/UserAdminOtp');
//       } else {
//         showErrorToast(response.data.message || "Admin login failed. Please try again.");
//       }
//     } catch (error) {
//       if (error.response) {
//         showErrorToast(error.response.data.message || "Invalid admin login credentials.");
//       } else if (error.request) {
//         showErrorToast("No response from the server. Please check your network or try again later.");
//       } else {
//         showErrorToast("An unexpected error occurred. Please try again later.");
//       }
//     } finally {
//       setLoading(false);
//     }
//   };


//   const handleUserLogin = async (event) => {
//     event.preventDefault();
//     if (!userEmail || !userPassword) {
//       showErrorToast("User email and password are required.");
//       return;
//     }
//     setLoading(true);
//     try {
//       const response = await axios.post('http://127.0.0.1:8000/myapp/user-login/', {
//         email: userEmail.trim(),
//         password: userPassword.trim(),
//       }, { headers: { 'Content-Type': 'application/json' } });

//       if (response.status === 200) {
//         localStorage.setItem('isadmin', false);
//         localStorage.setItem('email', userEmail.trim());
//         localStorage.setItem('studentAuthenticated', 'true');
//         localStorage.setItem('access_token', response.access_token);
//         showSuccessToast("User Login Successfully, Redirecting to OTP");
//         setTimeout(() => navigate('/UserAdminOtp'), 3000);
//       }
//     } catch (error) {
//       if (error.response) {
//         showErrorToast(error.response.data.message || "Invalid user login credentials.");
//       } else if (error.request) {
//         showErrorToast("No response from server. Please check your network or try again later.");
//       } else {
//         showErrorToast("An unexpected error occurred.");
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="login-container">
//       <div className='login-card'>
//         <h1 className="login-title">LIBRARY</h1>
//         <div className="login-box">
//           <div className="tab-buttons">
//             <button
//               onClick={() => handleTabClick('loginTab')}
//               className={activeTab === 'loginTab' ? 'tab-active' : 'tab-inactive'}
//             >
//               Admin
//             </button>
//             <button
//               onClick={() => handleTabClick('registerTab')}
//               className={activeTab === 'registerTab' ? 'tab-active' : 'tab-inactive'}
//             >
//               User
//             </button>
//           </div>

//           <div className={`form-container ${animating ? 'animating' : ''}`}>
//             {activeTab === 'loginTab' && (
//               <div className={`fade-in-form ${animating ? 'fade-out' : ''}`}>
//                 <h3 className="form-title">Admin Login</h3>
//                 <form onSubmit={handleAdminLogin}>
//                   <div className="input-group">
//                     <label>Email :</label>
//                     <div className="input-wrapper">
//                       <input
//                         type="email"
//                         name="adminEmail"
//                         className="input-field"
//                         placeholder="Enter your email"
//                         value={adminEmail}
//                         onChange={(e) => setAdminEmail(e.target.value)}
//                         required
//                       />
//                       <FontAwesomeIcon icon={faEnvelope} className="input-icon" />
//                     </div>
//                   </div>
//                   <div className="input-group">
//                     <label>Password :</label>
//                     <div className="input-wrapper">
//                       <input
//                         type={showAdminPassword ? 'text' : 'password'}
//                         name="adminPassword"
//                         className="input-field"
//                         placeholder="Enter your password"
//                         value={adminPassword}
//                         onChange={(e) => setAdminPassword(e.target.value)}
//                         required
//                       />
//                       <FontAwesomeIcon
//                         icon={showAdminPassword ? faEyeSlash : faEye}
//                         className="input-icon"
//                         onClick={() => setShowAdminPassword(!showAdminPassword)}
//                       />
//                       <FontAwesomeIcon icon={faLock} className="input-icon" />
//                     </div>
//                   </div>
//                   <button type="submit" className="login-button" disabled={loading}>
//                     {loading ? <div className="spinner" /> : "Login"}
//                   </button>
//                   {errorMessage && <p className="error-message">{errorMessage}</p>}
//                 </form>
//               </div>
//             )}
//             {activeTab === 'registerTab' && (
//               <div className={`fade-in-form ${animating ? 'fade-out' : ''}`}>
//                 <h3 className="form-title">User Login</h3>
//                 <form onSubmit={handleUserLogin}>
//                   <div className="input-group">
//                     <label>Email :</label>
//                     <div className="input-wrapper">
//                       <input
//                         type="email"
//                         name="userEmail"
//                         placeholder="Enter your email"
//                         value={userEmail}
//                         onChange={(e) => setUserEmail(e.target.value)}
//                         required
//                       />
//                       <FontAwesomeIcon icon={faEnvelope} className="input-icon" />
//                     </div>
//                   </div>
//                   <div className="input-group">
//                     <label>Password :</label>
//                     <div className="input-wrapper">
//                       <input
//                         type={showUserPassword ? 'text' : 'password'}
//                         name="userPassword"
//                         placeholder="Enter your password"
//                         value={userPassword}
//                         onChange={(e) => setUserPassword(e.target.value)}
//                         required
//                       />
//                       <FontAwesomeIcon
//                         icon={showUserPassword ? faEyeSlash : faEye}
//                         className="input-icon"
//                         onClick={() => setShowUserPassword(!showUserPassword)}
//                       />
//                       <FontAwesomeIcon icon={faLock} className="input-icon" />
//                     </div>
//                   </div>
//                   <button type="submit" className="login-button" disabled={loading}>
//                     {loading ? <div className="spinner" /> : "Login"}
//                   </button>
//                 </form>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//       <ToastMessage message={successMessage}/> {/* Pass success message to ToastMessage */}
//     </div>
//   );
// }

// export default AdminUserLogin;



import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faLock, faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
import ToastMessage, { showSuccessToast, showErrorToast } from '../../ToastMessage';

function AdminUserLogin() {
  const [activeTab, setActiveTab] = useState('loginTab');
  const [animating, setAnimating] = useState(false);
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userPassword, setUserPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showAdminPassword, setShowAdminPassword] = useState(false);
  const [showUserPassword, setShowUserPassword] = useState(false);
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
    event.preventDefault();
    console.log("Admin login submitted");
    if (!adminEmail || !adminPassword) {
      console.log("Admin email or password not provided.");
      showErrorToast("Admin email and password are required.");
      return;
    }
    setLoading(true);
    try {
      console.log("Attempting admin login with email:", adminEmail);
      const response = await axios.post('http://127.0.0.1:8000/myapp/admin-login/', {
        email: adminEmail.trim(),
        password: adminPassword.trim(),
      }, { headers: { 'Content-Type': 'application/json' } });

      console.log("Admin login response:", response);
      if (response.status === 200) {
        console.log("Admin login successful");
        localStorage.setItem('adminAuthenticated', 'true');
        localStorage.setItem('isadmin', true);
        localStorage.setItem('email', adminEmail.trim());
        localStorage.setItem('access_token', response.data.access_token);
        showSuccessToast("Admin Login Successfully, Redirecting to OTP");
        setTimeout(() => {
          navigate('/UserAdminOtp');
        }, 3000); // Delay before navigation
      } else {
        console.log("Error in response:", response.data);
        showErrorToast(response.data.message || "Admin login failed. Please try again.");
      }
    } catch (error) {
      console.error("Admin login error:", error);
      if (error.response) {
        console.log("Error response data:", error.response.data);
        showErrorToast(error.response.data.message || "Invalid admin login credentials.");
      } else {
        showErrorToast("An unexpected error occurred. Please try again later.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleUserLogin = async (event) => {
    event.preventDefault();
    if (!userEmail || !userPassword) {
      showErrorToast("User email and password are required.");
      return;
    }
    setLoading(true);
    try {
      const response = await axios.post('http://127.0.0.1:8000/myapp/user-login/', {
        email: userEmail.trim(),
        password: userPassword.trim(),
      }, { headers: { 'Content-Type': 'application/json' } });

      if (response.status === 200) {
        localStorage.setItem('isadmin', false);
        localStorage.setItem('email', userEmail.trim());
        localStorage.setItem('studentAuthenticated', 'true');
        localStorage.setItem('access_token', response.data.access_token);
        showSuccessToast("User Login Successfully, Redirecting to OTP");
        setTimeout(() => navigate('/UserAdminOtp'), 3000);
      }
    } catch (error) {
      if (error.response) {
        showErrorToast(error.response.data.message || "Invalid user login credentials.");
      } else {
        showErrorToast("An unexpected error occurred.");
      }
    } finally {
      setLoading(false);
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
                    <div className="input-wrapper">
                      <input
                        type="email"
                        name="adminEmail"
                        className="input-field"
                        placeholder="Enter your email"
                        value={adminEmail}
                        onChange={(e) => setAdminEmail(e.target.value)}
                        required
                      />
                      <FontAwesomeIcon icon={faEnvelope} className="input-icon" />
                    </div>
                  </div>
                  <div className="input-group">
                    <label>Password :</label>
                    <div className="input-wrapper">
                      <input
                        type={showAdminPassword ? 'text' : 'password'}
                        name="adminPassword"
                        className="input-field"
                        placeholder="Enter your password"
                        value={adminPassword}
                        onChange={(e) => setAdminPassword(e.target.value)}
                        required
                      />
                      <FontAwesomeIcon
                        icon={showAdminPassword ? faEyeSlash : faEye}
                        className="input-icon"
                        onClick={() => setShowAdminPassword(!showAdminPassword)}
                      />
                      <FontAwesomeIcon icon={faLock} className="input-icon" />
                    </div>
                  </div>
                  <button type="submit" className="login-button" disabled={loading}>
                    {loading ? <div className="spinner" /> : "Login"}
                  </button>
                </form>
              </div>
            )}
            {activeTab === 'registerTab' && (
              <div className={`fade-in-form ${animating ? 'fade-out' : ''}`}>
                <h3 className="form-title">User Login</h3>
                <form onSubmit={handleUserLogin}>
                  <div className="input-group">
                    <label>Email :</label>
                    <div className="input-wrapper">
                      <input
                        type="email"
                        name="userEmail"
                        placeholder="Enter your email"
                        value={userEmail}
                        onChange={(e) => setUserEmail(e.target.value)}
                        required
                      />
                      <FontAwesomeIcon icon={faEnvelope} className="input-icon" />
                    </div>
                  </div>
                  <div className="input-group">
                    <label>Password :</label>
                    <div className="input-wrapper">
                      <input
                        type={showUserPassword ? 'text' : 'password'}
                        name="userPassword"
                        placeholder="Enter your password"
                        value={userPassword}
                        onChange={(e) => setUserPassword(e.target.value)}
                        required
                      />
                      <FontAwesomeIcon
                        icon={showUserPassword ? faEyeSlash : faEye}
                        className="input-icon"
                        onClick={() => setShowUserPassword(!showUserPassword)}
                      />
                      <FontAwesomeIcon icon={faLock} className="input-icon" />
                    </div>
                  </div>
                  <button type="submit" className="login-button" disabled={loading}>
                    {loading ? <div className="spinner" /> : "Login"}
                  </button>

                </form>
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
              </div>
            )}
          </div>
        </div>
      </div>
      
      <ToastMessage /> {/* Include ToastMessage here */}
    </div>
  );
}

export default AdminUserLogin;
