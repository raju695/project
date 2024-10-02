import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function AdminUserOtp() {
  const [otp, setOtp] = useState(['', '', '', '']); // 4-digit OTP
  const [timer, setTimer] = useState(60); // 60-second countdown
  const [resendDisabled, setResendDisabled] = useState(true); // Resend button state
  const [isOtpComplete, setIsOtpComplete] = useState(false); // Check if OTP is complete
  const navigate = useNavigate(); // Initialize navigate

  // Timer effect to handle countdown
  useEffect(() => {
    if (timer > 0) {
      const countdown = setTimeout(() => setTimer(timer - 1), 1000);
      return () => clearTimeout(countdown); // Cleanup on unmount
    } else {
      setResendDisabled(false); // Enable resend button when timer expires
    }
  }, [timer]);

  // Handle OTP input change
  const handleOtpChange = (value, index, event) => {
    if (isNaN(value)) return; // Accept only numbers

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Check if OTP is complete
    setIsOtpComplete(newOtp.every(digit => digit !== ''));

    if (event.key === 'Backspace' && value === '') {
      // If backspace is pressed and current input is empty, move focus to the previous box
      if (index > 0) {
        document.getElementById(`otp-input-${index - 1}`).focus();
      }
    } else if (value && index < 3) {
      // Focus the next input if value is entered
      document.getElementById(`otp-input-${index + 1}`).focus();
    }
  };

  // Submit OTP
  const handleSubmit = (e) => {
    e.preventDefault();
    const otpCode = otp.join('');
    if (otpCode.length === 4) {
      alert(`OTP entered: ${otpCode}`);
      // Call API for verification here
      // After successful OTP verification, navigate to admin collection page
      navigate('/AdminCollection');
    } else {
      alert('Please enter a valid 4-digit OTP');
    }
  };

  // Resend OTP
  const resendOtp = () => {
    setTimer(60); // Reset timer to 60 seconds
    setResendDisabled(true); // Disable resend button
    setOtp(['', '', '', '']); // Clear OTP inputs
    setIsOtpComplete(false); // Reset OTP completion check
    // Call API to resend OTP here
    alert('OTP has been resent!');
  };

  return (
    <div className='otp-outer-container'>
      <div className='otp-container'>
        <h1 className='otp-title'>OTP Verification</h1>
        <p className='otp-instruction'>Enter the 4-digit OTP sent to your email:</p>

        <form onSubmit={handleSubmit} className='otp-form'>
          <div className='otp-box'>
            {otp.map((digit, index) => (
              <input
                key={index}
                id={`otp-input-${index}`}
                type='text'
                value={digit}
                maxLength='1'
                onChange={(e) => handleOtpChange(e.target.value, index, e)}
                onKeyDown={(e) => handleOtpChange('', index, e)}
                className='otp-input'
              />
            ))}
          </div>

          <div className='timer-section'>
            <p className={timer > 0 ? 'timer' : 'timer-expired'}>
              {timer > 0 ? `Resend OTP in 00:${timer < 10 ? `0${timer}` : timer}` : 'OTP expired!'}
            </p>
          </div>

          {/* Conditionally render the Verify OTP button */}
          {timer > 0 && isOtpComplete && (
            <button type='submit' className='otp-button'>
              Verify OTP
            </button>
          )}

          {/* Conditionally render the Resend OTP button when the timer reaches 00 */}
          {timer === 0 && (
            <button
              type='button'
              onClick={resendOtp}
              className={`otp-button ${resendDisabled ? 'disabled-button' : 'resend-button'}`}
            >
              Resend OTP
            </button>
          )}
        </form>
      </div>
    </div>
  );
}

export default AdminUserOtp;
