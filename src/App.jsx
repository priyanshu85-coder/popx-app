import React, { useState } from 'react';
import Welcome from './pages/Welcome';
import CreateAccount from './pages/CreateAccount';
import Login from './pages/Login';
import Profile from './pages/Profile';
import './App.css';

function App() {
  const [page, setPage] = useState('welcome');

  const handleAuthSuccess = () => {
    setPage('profile');
  };

  const renderPage = () => {
    switch (page) {
      case 'login':
        return <Login onSubmit={handleAuthSuccess} />;
      case 'createAccount':
        return <CreateAccount onSubmit={handleAuthSuccess} />;
      case 'profile':
        return <Profile />;
      case 'welcome':
      default:
        return <Welcome onNavigate={setPage} />;
    }
  };

  return (
    <div className="app-container">
      {renderPage()}
    </div>
  );
}

export default App;