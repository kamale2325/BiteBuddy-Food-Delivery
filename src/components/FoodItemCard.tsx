import React from 'react';
import { MenuItem } from '../types';
import { useCart } from '../context/CartContext';
import { Star, Plus, Minus, Flame } from 'lucide-react';
import { motion } from 'framer-motion';

interface FoodItemCardProps {
  item: MenuItem;
  restaurantId: string;
  restaurantName: string;
}

export const FoodItemCard: React.FC<FoodItemCardProps> = ({ item, restaurantId, restaurantName }) => {
  const { cartItems, addToCart, decrementQuantity } = useCart();

  const cartItem = cartItems.find(i => i.menuItem.id === item.id);
  const quantity = cartItem ? cartItem.quantity : 0;

  return (
    <div className="flex items-start justify-between gap-6 py-6 border-b border-gray-100 last:border-0 hover:bg-gray-50/20 px-2 rounded-xl transition">
      
      {/* Left: Food description details */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          {/* Veg/Non-veg box indicator */}
          <span
            className={`flex h-4 w-4 items-center justify-center border rounded-xs font-semibold text-[8px] shrink-0 ${
              item.veg ? 'border-green-600 text-green-600' : 'border-red-600 text-red-600'
            }`}
          >
            {item.veg ? '🟢' : '🔴'}
          </span>

          {/* Bestseller Badge */}
          {item.bestseller && (
            <span className="flex items-center gap-0.5 rounded-md bg-rose-50 px-1.5 py-0.5 text-[9px] font-bold text-rose-600 uppercase">
              <Flame className="h-2.5 w-2.5 fill-rose-600" />
              Bestseller
            </span>
          )}
        </div>

        <h3 className="text-sm font-bold text-gray-900 mt-2">{item.name}</h3>
        <p className="text-xs font-extrabold text-gray-700 mt-1">₹{item.price}</p>
        
        {/* Rating */}
        {item.rating && (
          <div className="mt-1.5 flex items-center gap-1 text-2xs font-bold text-gray-600">
            <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
            <span>{item.rating}</span>
            <span className="text-gray-400">({item.reviewsCount} reviews)</span>
          </div>
        )}

        <p className="mt-2 text-2xs leading-relaxed text-brand-gray line-clamp-2 md:line-clamp-none">
          {item.description}
        </p>
      </div>

      {/* Right: Food Image and ADD Counter */}
      <div className="relative shrink-0 select-none">
        <div className="h-24 w-24 overflow-hidden rounded-xl bg-gray-100 border border-gray-100 md:h-28 md:w-28 shadow-sm">
          <img
            src={item.image}
            alt={item.name}
            className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
            loading="lazy"
          />
        </div>

        {/* Add/Remove Button overlay */}
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 z-10 w-20 md:w-24 shadow-md rounded-lg overflow-hidden border border-orange-100 bg-white">
          {quantity === 0 ? (
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => addToCart(item, restaurantId, restaurantName)}
              className="flex w-full items-center justify-center gap-1 py-1.5 md:py-2 text-2xs font-extrabold tracking-wide text-brand-orange hover:bg-orange-50/50 transition bg-white"
            >
              <Plus className="h-3 w-3 text-brand-orange" />
              <span>ADD</span>
            </motion.button>
          ) : (
            <div className="flex w-full items-center justify-between bg-brand-orange text-white text-2xs font-bold">
              <button
                onClick={() => decrementQuantity(item.id)}
                className="flex items-center justify-center p-2 hover:bg-orange-600 transition flex-1 text-center"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="px-1 text-center min-w-[20px] font-extrabold">{quantity}</span>
              <button
                onClick={() => addToCart(item, restaurantId, restaurantName)}
                className="flex items-center justify-center p-2 hover:bg-orange-600 transition flex-1 text-center"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>

    </div>
  );
};
