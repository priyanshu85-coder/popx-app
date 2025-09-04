import React from 'react';

const Login = ({ onSubmit }) => {
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit(); }}>
      <h1>Signin to your PopX account</h1>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

      <div className="form-group">
        <label>Email Address</label>
        <input type="email" placeholder="Enter email address" required />
      </div>

      <div className="form-group">
        <label>Password</label>
        <input type="password" placeholder="Enter password" required />
      </div>

      <button type="submit" className="btn btn-gray">Login</button>
    </form>
  );
};

export default Login;