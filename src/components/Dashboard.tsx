import React, { useState } from 'react';
import { LogOut, Plus, ChefHat } from 'lucide-react';
import { FoodItem, CartItem } from '../types';
import MenuItem from './MenuItem';
import AddEditFoodForm from './AddEditFoodForm';
import Cart from './Cart';

interface DashboardProps {
  onLogout: () => void;
  user: string;
  onSale: (cartItems: CartItem[], total: number) => void;
}

const initialMenu: FoodItem[] = [
  {
    id: '1',
    name: 'Veg Hakka Noodles',
    price: 180,
    image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=500',
    isCustom: false,
  },
  {
    id: '2',
    name: 'Chicken Manchurian',
    price: 280,
    image: 'https://images.pexels.com/photos/2474658/pexels-photo-2474658.jpeg?auto=compress&cs=tinysrgb&w=500',
    isCustom: false,
  },
  {
    id: '3',
    name: 'Chilli Paneer',
    price: 220,
    image: 'https://images.pexels.com/photos/1099680/pexels-photo-1099680.jpeg?auto=compress&cs=tinysrgb&w=500',
    isCustom: false,
  },
  {
    id: '4',
    name: 'Fried Rice',
    price: 160,
    image: 'https://images.pexels.com/photos/725991/pexels-photo-725991.jpeg?auto=compress&cs=tinysrgb&w=500',
    isCustom: false,
  },
  {
    id: '5',
    name: 'Spring Roll',
    price: 120,
    image: 'https://images.pexels.com/photos/4113897/pexels-photo-4113897.jpeg?auto=compress&cs=tinysrgb&w=500',
    isCustom: false,
  },
  {
    id: '6',
    name: 'Sweet Corn Soup',
    price: 80,
    image: 'https://images.pexels.com/photos/539451/pexels-photo-539451.jpeg?auto=compress&cs=tinysrgb&w=500',
    isCustom: false,
  },
  {
    id: '7',
    name: 'Kung Pao Chicken',
    price: 320,
    image: 'https://images.pexels.com/photos/2456435/pexels-photo-2456435.jpeg?auto=compress&cs=tinysrgb&w=500',
    isCustom: false,
  },
];

const Dashboard: React.FC<DashboardProps> = ({ onLogout, user, onSale }) => {
  const [menuItems, setMenuItems] = useState<FoodItem[]>(initialMenu);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<FoodItem | null>(null);

  const handleAddToCart = (item: FoodItem) => {
    setCartItems(prev => {
      const existingItem = prev.find(cartItem => cartItem.id === item.id);
      if (existingItem) {
        return prev.map(cartItem =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (id: string, quantity: number) => {
    setCartItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleSaveFood = (foodData: Omit<FoodItem, 'id'>) => {
    if (editingItem) {
      setMenuItems(prev =>
        prev.map(item =>
          item.id === editingItem.id
            ? { ...foodData, id: editingItem.id }
            : item
        )
      );
    } else {
      const newItem: FoodItem = {
        ...foodData,
        id: Date.now().toString(),
        image: foodData.image || 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=500',
      };
      setMenuItems(prev => [...prev, newItem]);
    }
    setEditingItem(null);
  };

  const handleEdit = (item: FoodItem) => {
    setEditingItem(item);
    setIsFormOpen(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      setMenuItems(prev => prev.filter(item => item.id !== id));
      setCartItems(prev => prev.filter(item => item.id !== id));
    }
  };

  const handleAddNew = () => {
    setEditingItem(null);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingItem(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-100 rounded-lg">
                <ChefHat className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">Trinity Bill Software</h1>
                <p className="text-sm text-gray-600">Restaurant Billing System</p>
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
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Menu Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Menu Items</h2>
              <button
                onClick={handleAddNew}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Add New Item
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {menuItems.map((item) => (
                <MenuItem
                  key={item.id}
                  item={item}
                  onAddToCart={handleAddToCart}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          </div>

          {/* Cart Section */}
          <div className="lg:col-span-1">
            <Cart
              cartItems={cartItems}
              onUpdateQuantity={handleUpdateQuantity}
              onRemoveFromCart={handleRemoveFromCart}
              onSale={onSale}
            />
          </div>
        </div>
      </div>

      {/* Add/Edit Form Modal */}
      <AddEditFoodForm
        item={editingItem}
        isOpen={isFormOpen}
        onSave={handleSaveFood}
        onClose={handleCloseForm}
      />
    </div>
  );
};

export default Dashboard;