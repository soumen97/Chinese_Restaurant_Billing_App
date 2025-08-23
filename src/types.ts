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
  shopCategory: 'food' | 'retail' | 'service' | 'other';
  shopName: string;
  createdAt: string;
}

export interface Sale {
  id: string;
  ownerId: string;
  amount: number;
  date: string;
  items: CartItem[];
}

export interface RevenueData {
  ownerId: string;
  shopName: string;
  shopCategory: string;
  todayRevenue: number;
  monthlyRevenue: number;
  totalSales: number;
}