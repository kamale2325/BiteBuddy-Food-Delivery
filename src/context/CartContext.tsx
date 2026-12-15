import React, { createContext, useContext, useState, useMemo } from 'react';
import { CartItem, MenuItem, Coupon } from '../types';
import { COUPONS } from '../data/mockData';

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (item: MenuItem, restaurantId: string, restaurantName: string) => void;
  decrementQuantity: (itemId: string) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  appliedCoupon: Coupon | null;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  subtotal: number;
  deliveryFee: number;
  gst: number;
  platformFee: number;
  discount: number;
  grandTotal: number;
  restaurantId: string | null;
  restaurantName: string | null;
  showConflictModal: boolean;
  conflictItem: { item: MenuItem; resId: string; resName: string } | null;
  resolveConflict: (confirm: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  
  // Single-restaurant policy variables
  const [showConflictModal, setShowConflictModal] = useState(false);
  const [conflictItem, setConflictItem] = useState<{ item: MenuItem; resId: string; resName: string } | null>(null);

  // Derive active restaurant from cart
  const { restaurantId, restaurantName } = useMemo(() => {
    if (cartItems.length === 0) return { restaurantId: null, restaurantName: null };
    return {
      restaurantId: cartItems[0].restaurantId,
      restaurantName: cartItems[0].restaurantName
    };
  }, [cartItems]);

  const addToCart = (item: MenuItem, resId: string, resName: string) => {
    // If the cart has items and they belong to another restaurant, trigger conflict modal
    if (cartItems.length > 0 && restaurantId !== resId) {
      setConflictItem({ item, resId, resName });
      setShowConflictModal(true);
      return;
    }

    setCartItems(prev => {
      const existing = prev.find(i => i.menuItem.id === item.id);
      if (existing) {
        return prev.map(i =>
          i.menuItem.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { menuItem: item, quantity: 1, restaurantId: resId, restaurantName: resName }];
    });
  };

  const decrementQuantity = (itemId: string) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.menuItem.id === itemId);
      if (!existing) return prev;
      if (existing.quantity === 1) {
        const filtered = prev.filter(i => i.menuItem.id !== itemId);
        if (filtered.length === 0) {
          setAppliedCoupon(null); // Clear coupon if cart is empty
        }
        return filtered;
      }
      return prev.map(i =>
        i.menuItem.id === itemId ? { ...i, quantity: i.quantity - 1 } : i
      );
    });
  };

  const removeFromCart = (itemId: string) => {
    setCartItems(prev => {
      const filtered = prev.filter(i => i.menuItem.id !== itemId);
      if (filtered.length === 0) {
        setAppliedCoupon(null);
      }
      return filtered;
    });
  };

  const clearCart = () => {
    setCartItems([]);
    setAppliedCoupon(null);
  };

  const resolveConflict = (confirm: boolean) => {
    if (confirm && conflictItem) {
      // Discard current cart and add new restaurant item
      setCartItems([
        {
          menuItem: conflictItem.item,
          quantity: 1,
          restaurantId: conflictItem.resId,
          restaurantName: conflictItem.resName
        }
      ]);
      setAppliedCoupon(null);
    }
    setShowConflictModal(false);
    setConflictItem(null);
  };

  const applyCoupon = (code: string) => {
    const coupon = COUPONS.find(c => c.code.toUpperCase() === code.toUpperCase());
    if (!coupon) {
      return { success: false, message: 'Invalid Coupon Code' };
    }

    const currentSubtotal = cartItems.reduce((acc, curr) => acc + curr.menuItem.price * curr.quantity, 0);
    if (currentSubtotal < coupon.minOrder) {
      return { success: false, message: `Minimum order value of ₹${coupon.minOrder} required.` };
    }

    setAppliedCoupon(coupon);
    return { success: true, message: `Coupon "${coupon.code}" applied successfully!` };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
  };

  // Computations
  const subtotal = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.menuItem.price * item.quantity, 0);
  }, [cartItems]);

  const deliveryFee = useMemo(() => {
    if (cartItems.length === 0) return 0;
    // Calculate a mock distance-based fee (e.g. ₹35 standard, free if code is applied)
    if (appliedCoupon?.code === 'FREEDEL' && subtotal >= appliedCoupon.minOrder) {
      return 0;
    }
    // Hardcoded mock fee of ₹39
    return 39;
  }, [cartItems, appliedCoupon, subtotal]);

  const gst = useMemo(() => {
    if (cartItems.length === 0) return 0;
    // 5% restaurant GST + 18% packing/platform/handling taxes = ~12% overall tax for simple representation
    return Math.round(subtotal * 0.05); // 5% GST
  }, [subtotal]);

  const platformFee = useMemo(() => {
    if (cartItems.length === 0) return 0;
    return 6; // ₹6 platform fee
  }, [cartItems]);

  const discount = useMemo(() => {
    if (!appliedCoupon || cartItems.length === 0) return 0;

    if (appliedCoupon.discountType === 'percentage') {
      const computedDiscount = (subtotal * appliedCoupon.value) / 100;
      // Cap at ₹120 for 50OFF
      if (appliedCoupon.code === '50OFF') {
        return Math.min(computedDiscount, 120);
      }
      return computedDiscount;
    }

    // Flat discounts (e.g. FLAT150, FESTIVAL)
    return appliedCoupon.value;
  }, [appliedCoupon, subtotal, cartItems]);

  const grandTotal = useMemo(() => {
    if (cartItems.length === 0) return 0;
    return Math.max(0, subtotal + deliveryFee + gst + platformFee - discount);
  }, [cartItems, subtotal, deliveryFee, gst, platformFee, discount]);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        decrementQuantity,
        removeFromCart,
        clearCart,
        appliedCoupon,
        applyCoupon,
        removeCoupon,
        subtotal,
        deliveryFee,
        gst,
        platformFee,
        discount,
        grandTotal,
        restaurantId,
        restaurantName,
        showConflictModal,
        conflictItem,
        resolveConflict
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
