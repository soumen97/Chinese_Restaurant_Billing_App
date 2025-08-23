export interface FoodItem {
  id: string;
  name: string;
  price: number;
  image: string;
  isCustom?: boolean;
}

export interface CartItem extends FoodItem {
  quantity: number;
}

export interface User {
  username: string;
  isAuthenticated: boolean;
  role: 'superadmin' | 'owner';
}

export interface UserAccount {
  id: string;
  username: string;
  password: string;
  role: 'superadmin' | 'owner';
  createdAt: string;
}