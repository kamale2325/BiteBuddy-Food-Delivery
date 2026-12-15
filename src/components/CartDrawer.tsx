import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useUser } from '../context/UserContext';
import { COUPONS } from '../data/mockData';
import { X, Trash2, Plus, Minus, Ticket, MapPin, ArrowRight, ShieldCheck, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const {
    cartItems,
    addToCart,
    decrementQuantity,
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
    restaurantName
  } = useCart();

  const { user } = useUser();
  const [couponCode, setCouponCode] = useState('');
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');

  const activeAddress = user.addresses.find(addr => addr.isDefault) || user.addresses[0];
  const cartCount = cartItems.reduce((acc, curr) => acc + curr.quantity, 0);

  const handleApplyCoupon = (codeToApply?: string) => {
    const code = codeToApply || couponCode;
    if (!code) return;

    setCouponError('');
    setCouponSuccess('');
    const result = applyCoupon(code);
    if (result.success) {
      setCouponSuccess(result.message);
      setCouponCode('');
    } else {
      setCouponError(result.message);
    }
  };

  const handleCheckoutClick = () => {
    onClose();
    navigate('/checkout');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/50 backdrop-blur-xs"
          />

          {/* Drawer Panel */}
          <div className="absolute inset-y-0 right-0 flex max-w-full pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.35, ease: 'easeOut' }}
              className="w-screen max-w-md bg-white shadow-2xl flex flex-col h-full"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
                <div>
                  <h2 className="text-lg font-bold text-gray-900">Your Cart</h2>
                  {cartItems.length > 0 && (
                    <p className="text-xs text-gray-500 mt-0.5">from {restaurantName}</p>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  {cartItems.length > 0 && (
                    <button
                      onClick={clearCart}
                      className="flex items-center gap-1 text-xs font-semibold text-red-500 hover:text-red-600 transition"
                      title="Clear Cart"
                    >
                      <Trash2 className="h-4 w-4" />
                      <span>Clear</span>
                    </button>
                  )}
                  <button
                    onClick={onClose}
                    className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-500 transition"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Body */}
              <div className="flex-1 overflow-y-auto px-6 py-4 space-y-6 no-scrollbar">
                {cartItems.length === 0 ? (
                  /* Empty Cart State */
                  <div className="flex flex-col items-center justify-center py-20 text-center">
                    <div className="flex h-24 w-24 items-center justify-center rounded-full bg-orange-50 text-brand-orange">
                      <ShoppingBag className="h-12 w-12" />
                    </div>
                    <h3 className="mt-6 text-base font-bold text-gray-900">Your cart is empty</h3>
                    <p className="mt-2 text-xs text-gray-500 max-w-xs leading-relaxed">
                      Good food is always cooking! Add delicious dishes from your favorite restaurants and satisfy your cravings.
                    </p>
                    <button
                      onClick={onClose}
                      className="mt-8 rounded-xl bg-brand-orange px-6 py-3 text-xs font-semibold text-white shadow-lg shadow-orange-500/20 hover:bg-orange-600 transition active:scale-95"
                    >
                      Browse Restaurants
                    </button>
                  </div>
                ) : (
                  /* Cart Items List */
                  <>
                    <div className="space-y-4">
                      {cartItems.map((item) => (
                        <div
                          key={item.menuItem.id}
                          className="flex items-center justify-between gap-4 rounded-xl border border-gray-100 p-3 hover:border-orange-100 transition"
                        >
                          <div className="flex items-start gap-3 flex-1 min-w-0">
                            {/* Veg/Non-veg indicator */}
                            <span
                              className={`mt-1 shrink-0 flex h-4 w-4 items-center justify-center border rounded-xs font-semibold text-[8px] ${
                                item.menuItem.veg
                                  ? 'border-green-600 text-green-600'
                                  : 'border-red-600 text-red-600'
                              }`}
                            >
                              {item.menuItem.veg ? '🟢' : '🔴'}
                            </span>
                            <div className="min-w-0">
                              <h4 className="text-xs font-bold text-gray-800 truncate">{item.menuItem.name}</h4>
                              <p className="text-xs text-gray-400 mt-0.5">₹{item.menuItem.price}</p>
                            </div>
                          </div>

                          {/* Item Quantity Controller */}
                          <div className="flex items-center gap-2">
                            <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden bg-gray-50">
                              <button
                                onClick={() => decrementQuantity(item.menuItem.id)}
                                className="p-1 hover:bg-gray-200 transition text-gray-500"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="px-2.5 text-xs font-bold text-gray-800">{item.quantity}</span>
                              <button
                                onClick={() => addToCart(item.menuItem, item.restaurantId, item.restaurantName)}
                                className="p-1 hover:bg-gray-200 transition text-gray-500"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                            <span className="text-xs font-bold text-gray-800 w-16 text-right">
                              ₹{item.menuItem.price * item.quantity}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Coupons and Promos */}
                    <div className="rounded-2xl bg-gray-50/70 p-4 border border-gray-100">
                      <div className="flex items-center gap-2 text-sm font-bold text-gray-800">
                        <Ticket className="h-4 w-4 text-brand-orange" />
                        <span>Apply Coupon Code</span>
                      </div>

                      {/* Coupon input */}
                      <div className="mt-3 flex gap-2">
                        <input
                          type="text"
                          value={couponCode}
                          onChange={(e) => setCouponCode(e.target.value)}
                          placeholder="e.g. 50OFF"
                          className="flex-1 rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs uppercase outline-none focus:border-brand-orange focus:ring-1 focus:ring-orange-100"
                        />
                        <button
                          onClick={() => handleApplyCoupon()}
                          className="rounded-xl bg-brand-dark px-4 text-xs font-bold text-white hover:bg-brand-orange transition active:scale-95"
                        >
                          Apply
                        </button>
                      </div>

                      {couponError && <p className="text-xxs font-semibold text-red-500 mt-1.5 pl-1">{couponError}</p>}
                      {couponSuccess && <p className="text-xxs font-semibold text-green-600 mt-1.5 pl-1">{couponSuccess}</p>}

                      {/* Applied Coupon Display */}
                      {appliedCoupon ? (
                        <div className="mt-3 flex items-center justify-between rounded-xl bg-green-50/50 border border-green-100 px-3 py-2 text-xs text-green-700">
                          <div>
                            <span className="font-bold">"{appliedCoupon.code}"</span> Applied
                            <span className="block text-xxs text-green-600 mt-0.5">{appliedCoupon.description}</span>
                          </div>
                          <button
                            onClick={removeCoupon}
                            className="text-xxs font-bold text-red-500 hover:text-red-600 transition"
                          >
                            Remove
                          </button>
                        </div>
                      ) : (
                        /* Suggested Coupons Horizontal List */
                        <div className="mt-3.5 space-y-2">
                          <p className="text-[10px] uppercase font-bold tracking-wider text-gray-400">Available Offers</p>
                          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                            {COUPONS.map((coupon) => (
                              <button
                                key={coupon.code}
                                onClick={() => handleApplyCoupon(coupon.code)}
                                className="shrink-0 flex flex-col items-start border border-dashed border-gray-300 rounded-xl bg-white p-2 text-left hover:border-brand-orange hover:bg-orange-50/10 transition"
                              >
                                <span className="text-xxs font-bold text-brand-orange">{coupon.code}</span>
                                <span className="text-[9px] text-gray-500 mt-0.5 line-clamp-1">{coupon.description.split('|')[0]}</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Delivery Address Preview */}
                    <div className="rounded-xl border border-gray-100 p-4">
                      <div className="flex items-start gap-2 text-xs">
                        <MapPin className="h-4.5 w-4.5 text-brand-orange mt-0.5" />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-bold text-gray-800">Delivering to {activeAddress?.label || 'Home'}</h4>
                          <p className="text-gray-500 mt-0.5 truncate">{activeAddress?.addressLine}, {activeAddress?.city}</p>
                        </div>
                      </div>
                    </div>

                    {/* Bill Details */}
                    <div className="space-y-2.5 text-xs text-gray-600 border-t border-gray-100 pt-4">
                      <h4 className="font-bold text-gray-800 uppercase tracking-wider text-[10px]">Bill Details</h4>
                      <div className="flex justify-between">
                        <span>Item Total</span>
                        <span className="font-medium text-gray-800">₹{subtotal}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Delivery Partner Fee</span>
                        {deliveryFee === 0 ? (
                          <span className="font-bold text-green-600">FREE</span>
                        ) : (
                          <span className="font-medium text-gray-800">₹{deliveryFee}</span>
                        )}
                      </div>
                      <div className="flex justify-between">
                        <span>GST & Restaurant Charges (5%)</span>
                        <span className="font-medium text-gray-800">₹{gst}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Platform Fee</span>
                        <span className="font-medium text-gray-800">₹{platformFee}</span>
                      </div>

                      {discount > 0 && (
                        <div className="flex justify-between text-green-600 font-medium bg-green-50/50 p-2 rounded-lg">
                          <span>Discount Applied</span>
                          <span>-₹{discount}</span>
                        </div>
                      )}

                      <div className="flex justify-between border-t border-gray-100 pt-3 text-sm font-extrabold text-gray-900">
                        <span>To Pay</span>
                        <span>₹{grandTotal}</span>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Checkout Trigger Footer */}
              {cartItems.length > 0 && (
                <div className="border-t border-gray-100 px-6 py-5 space-y-3 bg-gray-50/50">
                  <div className="flex items-center justify-between text-xxs font-semibold text-gray-500">
                    <span className="flex items-center gap-1 text-green-600">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      100% Safe and Hygienic Deliveries
                    </span>
                  </div>
                  <button
                    onClick={handleCheckoutClick}
                    className="flex w-full items-center justify-between rounded-xl bg-brand-orange py-3.5 px-4 font-bold text-white shadow-lg shadow-orange-500/20 hover:bg-orange-600 transition active:scale-95"
                  >
                    <div className="flex flex-col items-start text-left">
                      <span className="text-xxs text-orange-200 uppercase font-semibold">
                        {cartCount} {cartCount === 1 ? 'item' : 'items'}
                      </span>
                      <span className="text-sm">₹{grandTotal}</span>
                    </div>
                    <div className="flex items-center gap-1 text-sm">
                      <span>Checkout</span>
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
