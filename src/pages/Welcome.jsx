import React from 'react';

const Welcome = ({ onNavigate }) => {
  return (
    <div className="welcome-container">
      <h1>Welcome to PopX</h1>
      <p>lorem ipsum dolor sit amet, consectetur adipiscing elit</p>
      <button 
        className="btn btn-primary" 
        onClick={() => onNavigate('createAccount')}
      >
        Create Account
      </button>
      <button 
        className="btn btn-secondary"
        onClick={() => onNavigate('login')}
      >
        Already Registered? Login
      </button>
    </div>
  );
};

export default Welcome;