import React, { useState, useEffect, useCallback } from 'react'; 
import { useNavigate } from 'react-router-dom'; 
import ToastMessage, { showSuccessToast, showErrorToast } from '../../ToastMessage'; 
import axios from 'axios'; 
import { Spinner } from 'react-bootstrap'; 

function AdminUserOtp() {
  const [otp, setOtp] = useState(['', '', '', '']); // 4-digit OTP
  const [timer, setTimer] = useState(60); // 60-second countdown
  const [resendDisabled, setResendDisabled] = useState(true); // Resend button state
  const [isOtpComplete, setIsOtpComplete] = useState(false); // Check if OTP is complete
  const [loading, setLoading] = useState(false); // Loading spinner state
  const [errorMessage, setErrorMessage] = useState(''); // Error message state
  const navigate = useNavigate(); 

  const isadmin = JSON.parse(localStorage.getItem('isadmin')) || false;

  // Timer effect to handle countdown
  useEffect(() => {
    if (timer > 0) {
      const countdown = setTimeout(() => setTimer(timer - 1), 1000);
      return () => clearTimeout(countdown); // Cleanup on unmount
    } else {
      setResendDisabled(false); // Enable resend button when timer expires
      showErrorToast('OTP expired! Please resend.'); // Show expired message
    }
  }, [timer]);

  // Handle OTP input change
  const handleOtpChange = (value, index) => {
    if (isNaN(value) && value !== '') return; // Accept only numbers or empty

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Check if OTP is complete
    setIsOtpComplete(newOtp.every(digit => digit !== ''));

    // Focus the next input if value is entered
    if (value && index < 3) {
      document.getElementById(`otp-input-${index + 1}`).focus(); // Focus next input
    } 
    // Focus the previous input if backspace is pressed and the current input is empty
    else if (value === '' && index > 0) {
      document.getElementById(`otp-input-${index - 1}`).focus(); // Focus previous input
    }
  };

  // Submit OTP
  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    const otpCode = otp.join(''); // Combine OTP digits into a single string

    if (otpCode.length === 4) {
        // Start loading spinner
        setLoading(true);

        try {
            const response = await fetch('http://127.0.0.1:8000/myapp/verify-otp/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ otp: otpCode }), // Send OTP as a string
            });

            if (response.ok) {
                const data = await response.json();
                 
                showSuccessToast('Redirecting to Dashboard');

                // Set a 3-second delay before navigating to the dashboard
                setTimeout(() => {
                  setLoading(false);
                  if (isadmin) {
                      navigate('/AdminDashboard'); 
                  } else {
                      navigate('/UserDashboard'); 
                  }
                }, 3000); // 3-second delay
            } else {
                const errorData = await response.json();
                showErrorToast(errorData.message || 'Invalid OTP. Please try again.');
                setLoading(false); // Stop loading on failure
            }
        } catch (error) {
            console.error('Error verifying OTP:', error);
            showErrorToast('An error occurred while verifying OTP.');
            setLoading(false); // Stop loading on error
        }
    } else {
        showErrorToast('Please enter a valid 4-digit OTP');
    }
  }, [otp, navigate, isadmin]);

  // Resend OTP
  const resendOtp = useCallback(async () => {
    const email = localStorage.getItem('email'); 

    if (!email) {
        showErrorToast('Email is required to resend OTP.');
        return;
    }

    try {
        const response = await axios.post('http://127.0.0.1:8000/myapp/resend-otp/', { email });
        showSuccessToast(response.data.message);

        setTimer(60); 
        setResendDisabled(true); 
    } catch (error) {
        if (error.response) {
            showErrorToast(error.response.data.error || 'Error sending OTP.');
            console.error('Error data:', error.response.data);
        } else {
            showErrorToast('An error occurred while resending OTP. Please try again.');
            console.error('Error message:', error.message);
        }
    }
  }, []);

  return (
    <div className='otp-outer-container'>
      <div className='otp-container'>
        <h1 className='otp-title'>OTP Verification</h1>
        {/* <p className='otp-instruction'>Enter the 4-digit OTP sent to your email:</p> */}

        <form onSubmit={handleSubmit} className='otp-form'>
          <div className='otp-box'>
            {otp.map((digit, index) => (
              <input
                key={index}
                id={`otp-input-${index}`}  
                type='text'
                value={digit}
                maxLength='1'
                onChange={(e) => handleOtpChange(e.target.value, index)}
                className='otp-input'
                aria-label={`OTP digit ${index + 1}`}
                inputMode='numeric' 
              />
            ))}
          </div>

          <div className='timer-section'>
            <p className={timer > 0 ? 'timer' : 'timer-expired'}>
              {timer > 0 ? `Expire's in 00:${timer < 10 ? `0${timer}` : timer}` : 'OTP expired!'} 
            </p>
          </div>

          {errorMessage && <p className="error-message">{errorMessage}</p>}

          {timer > 0 ? (
            <button type='submit' className='otp-button' disabled={timer > 0 && !isOtpComplete}>
              {loading ? <Spinner animation="border" size="sm" /> : 'Verify OTP'}
            </button>
          ) : (
            <button
              type='button'
              onClick={resendOtp}
              className={`otp-button ${resendDisabled ? 'disabled-button' : 'resend-button'}`}  
              disabled={resendDisabled}
            >
              Resend OTP
            </button>
          )}
        </form>

        <ToastMessage />
      </div>
    </div>
  );
}

export default AdminUserOtp;




// import React, { useState, useEffect, useCallback } from 'react';
// import { useNavigate } from 'react-router-dom';
// import ToastMessage, { showSuccessToast, showErrorToast } from '../../ToastMessage';
// import axios from 'axios';
// import Spinner from '../../Spinner';

// function AdminUserOtp() {
//   const [otp, setOtp] = useState(['', '', '', '']); // 4-digit OTP
//   const [timer, setTimer] = useState(60); // 60-second countdown
//   const [resendDisabled, setResendDisabled] = useState(true); // Resend button state
//   const [isOtpComplete, setIsOtpComplete] = useState(false); // Check if OTP is complete
//   const [loading, setLoading] = useState(false); // Loading spinner state
//   const navigate = useNavigate();

//   const isadmin = JSON.parse(localStorage.getItem('isadmin')) || false;

//   // Timer effect to handle countdown
//   useEffect(() => {
//     if (timer > 0) {
//       const countdown = setTimeout(() => setTimer(timer - 1), 1000);
//       return () => clearTimeout(countdown); // Cleanup on unmount
//     } else {
//       setResendDisabled(false); // Enable resend button when timer expires
//       showErrorToast('OTP expired! Please resend.'); // Show expired message
//     }
//   }, [timer]);

//   // Handle OTP input change
//   const handleOtpChange = (value, index) => {
//     if (isNaN(value) && value !== '') return; // Accept only numbers or empty

//     const newOtp = [...otp];
//     newOtp[index] = value;
//     setOtp(newOtp);

//     // Check if OTP is complete
//     setIsOtpComplete(newOtp.every(digit => digit !== ''));

//     // Focus the next input if value is entered
//     if (value && index < 3) {
//       document.getElementById(`otp-input-${index + 1}`).focus(); // Focus next input
//     }
//     // Focus the previous input if backspace is pressed and the current input is empty
//     else if (value === '' && index > 0) {
//       document.getElementById(`otp-input-${index - 1}`).focus(); // Focus previous input
//     }
//   };

//   // Submit OTP
//   const handleSubmit = useCallback(async (e) => {
//     e.preventDefault();
//     const otpCode = otp.join(''); // Combine OTP digits into a single string

//     if (otpCode.length === 4) {
//       // Start loading spinner
//       setLoading(true);

//       try {
//         const response = await fetch('http://127.0.0.1:8000/myapp/verify-otp/', {
//           method: 'POST',
//           headers: {
//             'Content-Type': 'application/json',
//           },
//           body: JSON.stringify({ otp: otpCode }), // Send OTP as a string
//         });

//         if (response.ok) {
//           const data = await response.json();
//           showSuccessToast(`OTP verified successfully!`);

//           // Stop loading and navigate after a brief delay to allow the toast to show
//           setTimeout(() => {
//             if (isadmin) {
//               navigate('/AdminDashboard');
//             } else {
//               navigate('/UserDashboard');
//             }
//           }, 2000); // Wait for 2 seconds before navigating
//         } else {
//           const errorData = await response.json();
//           showErrorToast(errorData.message || 'Invalid OTP. Please try again.');
//         }
//       } catch (error) {
//         console.error('Error verifying OTP:', error);
//         showErrorToast('An error occurred while verifying OTP.');
//       } finally {
//         // Stop loading regardless of success or failure
//         setLoading(false);
//       }
//     } else {
//       showErrorToast('Please enter a valid 4-digit OTP');
//     }
//   }, [otp, navigate, isadmin]);

//   // Resend OTP
//   const resendOtp = useCallback(async () => {
//     const email = localStorage.getItem('email');

//     if (!email) {
//       showErrorToast('Email is required to resend OTP.');
//       return;
//     }

//     try {
//       const response = await axios.post('http://127.0.0.1:8000/myapp/resend-otp/', { email });
//       showSuccessToast(response.data.message);

//       setTimer(60);
//       setResendDisabled(true);
//     } catch (error) {
//       if (error.response) {
//         showErrorToast(error.response.data.error || 'Error sending OTP.');
//         console.error('Error data:', error.response.data);
//       } else {
//         showErrorToast('An error occurred while resending OTP. Please try again.');
//         console.error('Error message:', error.message);
//       }
//     }
//   }, []);

//   return (
//     <div className='otp-outer-container'>
//       <div className='otp-container'>
//         <h1 className='otp-title'>OTP Verification</h1>
//         <p className='otp-instruction'>Enter the 4-digit OTP sent to your email:</p>

//         <form onSubmit={handleSubmit} className='otp-form'>
//           <div className='otp-box'>
//             {otp.map((digit, index) => (
//               <input
//                 key={index}
//                 id={`otp-input-${index}`}
//                 type='text'
//                 value={digit}
//                 maxLength='1'
//                 onChange={(e) => handleOtpChange(e.target.value, index)}
//                 className='otp-input'
//                 aria-label={`OTP digit ${index + 1}`}
//                 inputMode='numeric'
//               />
//             ))}
//           </div>

//           <div className='timer-section'>
//             <p className={timer > 0 ? 'timer' : 'timer-expired'}>
//               {timer > 0 ? `Resend OTP in 00:${timer < 10 ? `0${timer}` : timer}` : 'OTP expired!'}
//             </p>
//           </div>

//           {timer > 0 ? (
//             <button
//               type='submit'
//               className='otp-button'
//               disabled={loading || (timer > 0 && !isOtpComplete)}
//             >
//               {loading ? <Spinner /> : 'Verify OTP'}
//             </button>
//           ) : (
//             <button
//               type='button'
//               onClick={resendOtp}
//               className={`otp-button ${resendDisabled ? 'disabled-button' : 'resend-button'}`}
//               disabled={resendDisabled}
//             >
//               Resend OTP
//             </button>
//           )}
//         </form>

//         <ToastMessage />
//       </div>
//     </div>
//   );
// }

// export default AdminUserOtp;
