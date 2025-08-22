import React, { useState } from 'react';
import LoginPage from './components/LoginPage';
import Dashboard from './components/Dashboard';
import { User } from './types';

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loginError, setLoginError] = useState('');

  const handleLogin = (username: string, password: string) => {
    // Simple authentication - in real app, this would be API call
    if (username === 'admin' && password === 'admin') {
      setUser({
        username,
        isAuthenticated: true,
      });
      setLoginError('');
    } else {
      setLoginError('Invalid username or password');
    }
  };

  const handleLogout = () => {
    setUser(null);
    setLoginError('');
  };

  return (
    <div className="App">
      {user ? (
        <Dashboard onLogout={handleLogout} user={user.username} />
      ) : (
        <LoginPage onLogin={handleLogin} error={loginError} />
      )}
    </div>
  );
}

export default App;