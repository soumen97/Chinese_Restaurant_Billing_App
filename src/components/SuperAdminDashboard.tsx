import React, { useState } from 'react';
import { LogOut, Shield, Users, BarChart3, Settings, Store, TrendingUp, Calendar, DollarSign } from 'lucide-react';
import { UserAccount, RevenueData } from '../types';
import UserManagement from './UserManagement';

interface SuperAdminDashboardProps {
  onLogout: () => void;
  user: string;
  users: UserAccount[];
  revenueData: RevenueData[];
  onAddUser: (user: Omit<UserAccount, 'id' | 'createdAt'>) => void;
  onEditUser: (id: string, user: Omit<UserAccount, 'id' | 'createdAt'>) => void;
  onDeleteUser: (id: string) => void;
}

const SuperAdminDashboard: React.FC<SuperAdminDashboardProps> = ({
  onLogout,
  user,
  users,
  revenueData,
  onAddUser,
  onEditUser,
  onDeleteUser,
}) => {
  const [activeTab, setActiveTab] = useState<'users' | 'analytics' | 'settings'>('users');

  const ownerCount = users.filter(u => u.role === 'owner').length;
  const totalUsers = users.length;
  const totalTodayRevenue = revenueData.reduce((sum, shop) => sum + shop.todayRevenue, 0);
  const totalMonthlyRevenue = revenueData.reduce((sum, shop) => sum + shop.monthlyRevenue, 0);
  
  const shopCategories = {
    food: users.filter(u => u.role === 'owner' && u.shopCategory === 'food').length,
    retail: users.filter(u => u.role === 'owner' && u.shopCategory === 'retail').length,
    service: users.filter(u => u.role === 'owner' && u.shopCategory === 'service').length,
    other: users.filter(u => u.role === 'owner' && u.shopCategory === 'other').length,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Shield className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">Super Admin Panel</h1>
                <p className="text-sm text-gray-600">Trinity Bill Software</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <span className="text-gray-600">Welcome, <strong>{user}</strong></span>
              <button
                onClick={onLogout}
                className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Users</p>
                <p className="text-2xl font-bold text-gray-800">{totalUsers}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-orange-100 rounded-lg">
                <Store className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Food Shops</p>
                <p className="text-2xl font-bold text-gray-800">{shopCategories.food}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-100 rounded-lg">
                <DollarSign className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Today's Revenue</p>
                <p className="text-2xl font-bold text-gray-800">₹{totalTodayRevenue.toFixed(2)}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-purple-100 rounded-lg">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Monthly Revenue</p>
                <p className="text-2xl font-bold text-gray-800">₹{totalMonthlyRevenue.toFixed(2)}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-xl shadow-lg mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              <button
                onClick={() => setActiveTab('users')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === 'users'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  User Management
                </div>
              </button>
              <button
                onClick={() => setActiveTab('analytics')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === 'analytics'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-2">
                  <BarChart3 className="w-4 h-4" />
                  Analytics
                </div>
              </button>
              <button
                onClick={() => setActiveTab('settings')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === 'settings'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Settings className="w-4 h-4" />
                  Settings
                </div>
              </button>
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'users' && (
              <UserManagement
                users={users}
                onAddUser={onAddUser}
                onEditUser={onEditUser}
                onDeleteUser={onDeleteUser}
              />
            )}

            {activeTab === 'analytics' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                  <div className="bg-orange-50 rounded-lg p-4">
                    <div className="flex items-center gap-3">
                      <Store className="w-5 h-5 text-orange-600" />
                      <div>
                        <p className="text-sm text-gray-600">Food Shops</p>
                        <p className="text-xl font-bold text-gray-800">{shopCategories.food}</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="flex items-center gap-3">
                      <Store className="w-5 h-5 text-blue-600" />
                      <div>
                        <p className="text-sm text-gray-600">Retail Shops</p>
                        <p className="text-xl font-bold text-gray-800">{shopCategories.retail}</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-purple-50 rounded-lg p-4">
                    <div className="flex items-center gap-3">
                      <Store className="w-5 h-5 text-purple-600" />
                      <div>
                        <p className="text-sm text-gray-600">Service Shops</p>
                        <p className="text-xl font-bold text-gray-800">{shopCategories.service}</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center gap-3">
                      <Store className="w-5 h-5 text-gray-600" />
                      <div>
                        <p className="text-sm text-gray-600">Other Shops</p>
                        <p className="text-xl font-bold text-gray-800">{shopCategories.other}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <BarChart3 className="w-5 h-5" />
                    Shop Revenue Overview
                  </h3>
                  
                  {revenueData.length === 0 ? (
                    <div className="text-center py-8">
                      <TrendingUp className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                      <p className="text-gray-500">No revenue data available</p>
                      <p className="text-sm text-gray-400">Revenue will appear when shops make sales</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {revenueData.map((shop) => (
                        <div key={shop.ownerId} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div className="flex items-center gap-4">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                              shop.shopCategory === 'food' ? 'bg-orange-100' :
                              shop.shopCategory === 'retail' ? 'bg-blue-100' :
                              shop.shopCategory === 'service' ? 'bg-purple-100' :
                              'bg-gray-100'
                            }`}>
                              <Store className={`w-5 h-5 ${
                                shop.shopCategory === 'food' ? 'text-orange-600' :
                                shop.shopCategory === 'retail' ? 'text-blue-600' :
                                shop.shopCategory === 'service' ? 'text-purple-600' :
                                'text-gray-600'
                              }`} />
                            </div>
                            <div>
                              <h4 className="font-medium text-gray-800">{shop.shopName}</h4>
                              <p className="text-sm text-gray-600 capitalize">{shop.shopCategory} Shop</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center gap-4">
                              <div>
                                <p className="text-sm text-gray-600">Today</p>
                                <p className="font-semibold text-green-600">₹{shop.todayRevenue.toFixed(2)}</p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-600">This Month</p>
                                <p className="font-semibold text-blue-600">₹{shop.monthlyRevenue.toFixed(2)}</p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-600">Total Sales</p>
                                <p className="font-semibold text-gray-800">{shop.totalSales}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="text-center py-12">
                <Settings className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-800 mb-2">System Settings</h3>
                <p className="text-gray-500">System configuration options coming soon...</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuperAdminDashboard;