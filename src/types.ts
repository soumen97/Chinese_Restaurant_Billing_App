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
}