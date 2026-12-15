import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useUser } from '../context/UserContext';
import { useRestaurants } from '../context/RestaurantContext';
import { MapPin, Search, ShoppingBag, ChevronDown } from 'lucide-react';

interface NavbarProps {
  onCartToggle: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onCartToggle }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { cartItems } = useCart();
  const { user, setDefaultAddress } = useUser();
  const { searchQuery, setSearchQuery } = useRestaurants();
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);

  const activeAddress = user.addresses.find(addr => addr.isDefault) || user.addresses[0];
  const cartCount = cartItems.reduce((acc, curr) => acc + curr.quantity, 0);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    if (location.pathname !== '/') {
      navigate('/');
    }
  };

  const selectAddress = (addrId: string) => {
    setDefaultAddress(addrId);
    setShowLocationDropdown(false);
  };

  return (
    <nav className="glass-nav sticky top-0 z-40 w-full px-4 py-3 md:px-8 shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        
        {/* Left: Brand Logo & Location */}
        <div className="flex items-center gap-6">
          {/* Logo */}
          <div 
            onClick={() => { navigate('/'); setSearchQuery(''); }}
            className="flex cursor-pointer items-center gap-2"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-brand-orange to-amber-500 shadow-lg shadow-orange-500/30">
              <ShoppingBag className="h-5.5 w-5.5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-brand-dark">
              Bite<span className="text-brand-orange">Buddy</span>
            </span>
          </div>

          {/* Location Dropdown Selector */}
          <div className="relative hidden sm:block">
            <button
              onClick={() => setShowLocationDropdown(!showLocationDropdown)}
              className="flex items-center gap-1.5 text-sm font-medium text-gray-700 hover:text-brand-orange transition"
            >
              <MapPin className="h-4.5 w-4.5 text-brand-orange" />
              <span>{activeAddress?.label || 'Select Location'}</span>
              <ChevronDown className="h-4 w-4 text-gray-400" />
            </button>

            {showLocationDropdown && (
              <>
                <div 
                  className="fixed inset-0 z-10" 
                  onClick={() => setShowLocationDropdown(false)} 
                />
                <div className="absolute left-0 mt-2 z-20 w-72 rounded-xl border border-gray-100 bg-white p-3 shadow-xl">
                  <h4 className="px-2 pb-2 text-xs font-semibold uppercase tracking-wider text-gray-400 border-b border-gray-50">
                    Deliver To
                  </h4>
                  <div className="mt-2 space-y-1">
                    {user.addresses.map((addr) => (
                      <button
                        key={addr.id}
                        onClick={() => selectAddress(addr.id)}
                        className={`w-full rounded-lg p-2.5 text-left text-xs transition ${
                          addr.isDefault 
                            ? 'bg-orange-50 text-brand-orange font-medium' 
                            : 'hover:bg-gray-50 text-gray-600'
                        }`}
                      >
                        <div className="font-semibold text-gray-800">{addr.label}</div>
                        <div className="mt-0.5 truncate text-gray-500">{addr.addressLine}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Center: Global Search Input */}
        <div className="relative max-w-md flex-1">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <Search className="h-4 w-4 text-gray-400" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder="Search for restaurants, cuisines, or dishes..."
            className="w-full rounded-full border border-gray-200 bg-gray-50/50 py-2 pl-9 pr-4 text-sm outline-none transition focus:border-brand-orange focus:bg-white focus:ring-2 focus:ring-orange-100"
          />
        </div>

        {/* Right: User actions & Cart Trigger */}
        <div className="flex items-center gap-4">
          {/* Profile link */}
          <button
            onClick={() => navigate('/profile')}
            className={`flex items-center gap-2 rounded-xl p-1.5 transition md:px-3 hover:bg-gray-100 ${
              location.pathname === '/profile' ? 'bg-orange-50 text-brand-orange' : 'text-gray-700'
            }`}
          >
            <img
              src={user.avatar}
              alt={user.name}
              className="h-7 w-7 rounded-full border border-orange-200 object-cover"
            />
            <span className="hidden text-sm font-semibold md:block">{user.name.split(' ')[0]}</span>
          </button>

          {/* Cart Bag */}
          <button
            onClick={onCartToggle}
            className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 text-gray-700 hover:bg-orange-50 hover:text-brand-orange transition active:scale-95"
          >
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-brand-orange text-xxs font-bold text-white ring-2 ring-white">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};
