import React, { useState } from 'react';
import LoginPage from './components/LoginPage';
import Dashboard from './components/Dashboard';
import SuperAdminDashboard from './components/SuperAdminDashboard';
import { User, UserAccount } from './types';

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loginError, setLoginError] = useState('');
  
  // Initialize with default super admin and demo owner
  const [users, setUsers] = useState<UserAccount[]>([
    {
      id: '1',
      username: 'superadmin',
      password: 'superadmin123',
      role: 'superadmin',
      createdAt: new Date().toISOString(),
    },
    {
      id: '2',
      username: 'admin',
      password: 'admin',
      role: 'owner',
      createdAt: new Date().toISOString(),
    },
  ]);

  const handleLogin = (username: string, password: string) => {
    // Find user in the users array
    const foundUser = users.find(u => u.username === username && u.password === password);
    
    if (foundUser) {
      setUser({
        username: foundUser.username,
        isAuthenticated: true,
        role: foundUser.role,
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

  const handleAddUser = (userData: Omit<UserAccount, 'id' | 'createdAt'>) => {
    const newUser: UserAccount = {
      ...userData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    setUsers(prev => [...prev, newUser]);
  };

  const handleEditUser = (id: string, userData: Omit<UserAccount, 'id' | 'createdAt'>) => {
    setUsers(prev =>
      prev.map(user =>
        user.id === id
          ? { ...user, ...userData }
          : user
      )
    );
  };

  const handleDeleteUser = (id: string) => {
    setUsers(prev => prev.filter(user => user.id !== id));
  };

  return (
    <div className="App">
      {user ? (
        user.role === 'superadmin' ? (
          <SuperAdminDashboard
            onLogout={handleLogout}
            user={user.username}
            users={users}
            onAddUser={handleAddUser}
            onEditUser={handleEditUser}
            onDeleteUser={handleDeleteUser}
          />
        ) : (
          <Dashboard onLogout={handleLogout} user={user.username} />
        )
      ) : (
        <LoginPage onLogin={handleLogin} error={loginError} />
      )}
    </div>
  );
}

export default App;