export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  veg: boolean;
  bestseller: boolean;
  rating?: number;
  reviewsCount?: number;
  category: string;
}

export interface Restaurant {
  id: string;
  name: string;
  image: string;
  rating: number;
  deliveryTime: number; // in minutes
  distance: number; // in km
  cuisines: string[];
  priceForTwo: number;
  offerBadge?: string;
  veg: boolean;
  featured: boolean;
  reviews: Review[];
  menu: MenuItem[];
}

export interface Address {
  id: string;
  label: 'Home' | 'Work' | 'Other';
  addressLine: string;
  city: string;
  pinCode: string;
  isDefault: boolean;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  restaurantId: string;
  restaurantName: string;
}

export interface Order {
  id: string;
  restaurantId: string;
  restaurantName: string;
  restaurantImage: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  gst: number;
  platformFee: number;
  discount: number;
  grandTotal: number;
  status: 'Placed' | 'Cooking' | 'Out for Delivery' | 'Delivered';
  date: string;
  estimatedDeliveryTime: string;
  deliveryAddress: Address;
  paymentMethod: string;
  couponCode?: string;
}

export interface User {
  name: string;
  email: string;
  phone: string;
  avatar: string;
  addresses: Address[];
  favorites: string[]; // Restaurant IDs
}

export interface Coupon {
  code: string;
  discountType: 'percentage' | 'fixed';
  value: number;
  minOrder: number;
  description: string;
}
