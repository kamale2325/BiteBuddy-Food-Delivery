import React, { createContext, useContext, useState } from 'react';
import { User, Address, Order } from '../types';
import { MOCK_USER, MOCK_ORDERS } from '../data/mockData';

interface UserContextType {
  user: User;
  orders: Order[];
  toggleFavorite: (restaurantId: string) => void;
  isFavorite: (restaurantId: string) => boolean;
  addAddress: (address: Omit<Address, 'id'>) => void;
  editAddress: (id: string, address: Partial<Address>) => void;
  deleteAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  placeOrder: (order: Order) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User>(MOCK_USER);
  const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS);

  const toggleFavorite = (restaurantId: string) => {
    setUser(prev => {
      const isFav = prev.favorites.includes(restaurantId);
      const favorites = isFav
        ? prev.favorites.filter(id => id !== restaurantId)
        : [...prev.favorites, restaurantId];
      return { ...prev, favorites };
    });
  };

  const isFavorite = (restaurantId: string) => {
    return user.favorites.includes(restaurantId);
  };

  const addAddress = (address: Omit<Address, 'id'>) => {
    setUser(prev => {
      const newAddress: Address = {
        ...address,
        id: `addr-${Date.now()}`
      };
      
      // If marked default, clear other default addresses
      const updatedAddresses = prev.addresses.map(addr => 
        newAddress.isDefault ? { ...addr, isDefault: false } : addr
      );

      return {
        ...prev,
        addresses: [...updatedAddresses, newAddress]
      };
    });
  };

  const editAddress = (id: string, updatedFields: Partial<Address>) => {
    setUser(prev => {
      const updatedAddresses = prev.addresses.map(addr => {
        if (addr.id === id) {
          const merged = { ...addr, ...updatedFields };
          return merged;
        }
        // If the edited address becomes default, reset other default addresses
        if (updatedFields.isDefault && addr.id !== id) {
          return { ...addr, isDefault: false };
        }
        return addr;
      });
      return { ...prev, addresses: updatedAddresses };
    });
  };

  const deleteAddress = (id: string) => {
    setUser(prev => {
      const filtered = prev.addresses.filter(addr => addr.id !== id);
      // If we deleted default, set the first remaining address to default
      if (filtered.length > 0 && !filtered.some(a => a.isDefault)) {
        filtered[0].isDefault = true;
      }
      return { ...prev, addresses: filtered };
    });
  };

  const setDefaultAddress = (id: string) => {
    setUser(prev => {
      const updated = prev.addresses.map(addr => ({
        ...addr,
        isDefault: addr.id === id
      }));
      return { ...prev, addresses: updated };
    });
  };

  const placeOrder = (newOrder: Order) => {
    setOrders(prev => [newOrder, ...prev]);
  };

  return (
    <UserContext.Provider
      value={{
        user,
        orders,
        toggleFavorite,
        isFavorite,
        addAddress,
        editAddress,
        deleteAddress,
        setDefaultAddress,
        placeOrder
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
