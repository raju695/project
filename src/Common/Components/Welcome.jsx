import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const WelcomePage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect to admin login after 3 seconds
    const timer = setTimeout(() => {
      navigate('/');
    }, 3000);

    // Cleanup timer if the component unmounts
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="welcome-container">
      <div className="welcome-message">
        <h1 className="welcome-text">Welcome to the Library</h1>
      </div>
    </div>
  );
};

export default WelcomePage;
