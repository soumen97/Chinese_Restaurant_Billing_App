import React, { useState } from 'react';
import LoginPage from './components/LoginPage';
import Dashboard from './components/Dashboard';
import SuperAdminDashboard from './components/SuperAdminDashboard';
import { User, UserAccount, Sale, RevenueData, CartItem } from './types';

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loginError, setLoginError] = useState('');
  const [sales, setSales] = useState<Sale[]>([]);
  
  // Initialize with default super admin and demo owner
  const [users, setUsers] = useState<UserAccount[]>([
    {
      id: '1',
      username: 'superadmin',
      password: 'superadmin123',
      role: 'superadmin',
      shopCategory: 'other',
      shopName: 'System Admin',
      createdAt: new Date().toISOString(),
    },
    {
      id: '2',
      username: 'admin',
      password: 'admin',
      role: 'owner',
      shopCategory: 'food',
      shopName: 'Demo Restaurant',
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

  const handleSale = (ownerId: string, cartItems: CartItem[], total: number) => {
    const newSale: Sale = {
      id: Date.now().toString(),
      ownerId,
      amount: total,
      date: new Date().toISOString(),
      items: cartItems,
    };
    setSales(prev => [...prev, newSale]);
  };

  const getRevenueData = (): RevenueData[] => {
    const ownerUsers = users.filter(u => u.role === 'owner');
    const today = new Date().toDateString();
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    return ownerUsers.map(owner => {
      const ownerSales = sales.filter(sale => sale.ownerId === owner.id);
      
      const todayRevenue = ownerSales
        .filter(sale => new Date(sale.date).toDateString() === today)
        .reduce((sum, sale) => sum + sale.amount, 0);
      
      const monthlyRevenue = ownerSales
        .filter(sale => {
          const saleDate = new Date(sale.date);
          return saleDate.getMonth() === currentMonth && saleDate.getFullYear() === currentYear;
        })
        .reduce((sum, sale) => sum + sale.amount, 0);

      return {
        ownerId: owner.id,
        shopName: owner.shopName,
        shopCategory: owner.shopCategory,
        todayRevenue,
        monthlyRevenue,
        totalSales: ownerSales.length,
      };
    });
  };

  return (
    <div className="App">
      {user ? (
        user.role === 'superadmin' ? (
          <SuperAdminDashboard
            onLogout={handleLogout}
            user={user.username}
            users={users}
            revenueData={getRevenueData()}
            onAddUser={handleAddUser}
            onEditUser={handleEditUser}
            onDeleteUser={handleDeleteUser}
          />
        ) : (
          <Dashboard 
            onLogout={handleLogout} 
            user={user.username}
            onSale={(cartItems, total) => {
              const currentUser = users.find(u => u.username === user.username);
              if (currentUser) {
                handleSale(currentUser.id, cartItems, total);
              }
            }}
          />
        )
      ) : (
        <LoginPage onLogin={handleLogin} error={loginError} />
      )}
    </div>
  );
}

export default App;