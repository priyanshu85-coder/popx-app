import React from 'react';

const Profile = () => {
  return (
    <div>
      <h1>Account Settings</h1>
      <div className="profile-header">
        <div className="profile-pic-container">
          {/* You can replace this with an actual image URL */}
          <img 
            src="https://i.pravatar.cc/150?u=marrydoe" 
            alt="Marry Doe" 
            className="profile-pic"
          />
          <div className="camera-icon">📷</div>
        </div>
        <div className="profile-info">
          <h2>Marry Doe</h2>
          <p>Marry@Gmail.Com</p>
        </div>
      </div>
      <p className="profile-description">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
      </p>
    </div>
  );
};

export default Profile;