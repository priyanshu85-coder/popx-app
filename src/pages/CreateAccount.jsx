import React from 'react';

const CreateAccount = ({ onSubmit }) => {
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit(); }}>
      <h1>Create your PopX Account</h1>
      
      <div className="form-group">
        <label>Full Name*</label>
        <input type="text" placeholder="Enter your Full Name" required />
      </div>

      <div className="form-group">
        <label>Phone Number*</label>
        <input type="tel" placeholder="Enter your Phone number" required />
      </div>

      <div className="form-group">
        <label>Email Address*</label>
        <input type="email" placeholder="Enter your Email" required />
      </div>

      <div className="form-group">
        <label>Password*</label>
        <input type="password" placeholder="Enter your Password" required />
      </div>

      <div className="form-group">
        <label>Company Name</label>
        <input type="text" placeholder="Enter your Company Name" />
      </div>
      
      <div className="radio-group">
        <p>Are you an Agency?*</p>
        <label className="radio-option">
          <input type="radio" name="agency" value="yes" required /> Yes
        </label>
        <label className="radio-option">
          <input type="radio" name="agency" value="no" required /> No
        </label>
      </div>

      <button type="submit" className="btn btn-primary">Create Account</button>
    </form>
  );
};

export default CreateAccount;