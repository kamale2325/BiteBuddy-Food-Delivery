import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Restaurant } from '../types';
import { useUser } from '../context/UserContext';
import { Star, Clock, Heart, BadgePercent } from 'lucide-react';
import { motion } from 'framer-motion';

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export const RestaurantCard: React.FC<RestaurantCardProps> = ({ restaurant }) => {
  const navigate = useNavigate();
  const { toggleFavorite, isFavorite } = useUser();

  const isFav = isFavorite(restaurant.id);

  const handleFavoriteToggle = (e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid navigating to details page
    toggleFavorite(restaurant.id);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      onClick={() => navigate(`/restaurant/${restaurant.id}`)}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-xs transition-shadow duration-300 hover:shadow-xl hover:border-orange-100 cursor-pointer"
    >
      {/* Image container */}
      <div className="relative aspect-video w-full overflow-hidden bg-gray-100">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />

        {/* Favorite Heart Toggle */}
        <button
          onClick={handleFavoriteToggle}
          className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-gray-400 hover:text-red-500 shadow-md backdrop-blur-xs transition hover:scale-105 active:scale-95"
        >
          <Heart className={`h-4.5 w-4.5 transition ${isFav ? 'fill-red-500 text-red-500' : ''}`} />
        </button>

        {/* Offer badge overlay */}
        {restaurant.offerBadge && (
          <div className="absolute bottom-3 left-3 flex items-center gap-1 rounded-lg bg-brand-orange/95 px-2 py-1 text-2xs font-extrabold text-white shadow-md backdrop-blur-xs">
            <BadgePercent className="h-3 w-3" />
            <span>{restaurant.offerBadge}</span>
          </div>
        )}

        {/* Veg-only banner */}
        {restaurant.veg && (
          <span className="absolute top-3 left-3 rounded-md bg-green-600 px-2 py-0.5 text-[9px] font-bold text-white shadow-md uppercase">
            Pure Veg
          </span>
        )}
      </div>

      {/* Detail info container */}
      <div className="flex flex-1 flex-col p-4">
        {/* Name & Cuisines */}
        <div className="flex-1">
          <h3 className="text-sm font-bold text-gray-900 line-clamp-1 group-hover:text-brand-orange transition">
            {restaurant.name}
          </h3>
          <p className="mt-1 text-xs text-brand-gray line-clamp-1">
            {restaurant.cuisines.join(', ')}
          </p>
        </div>

        {/* Stats Row */}
        <div className="mt-4 flex items-center gap-3 border-t border-gray-50 pt-3 text-2xs font-semibold text-gray-600">
          
          {/* Rating */}
          <div className="flex items-center gap-0.5 rounded-md bg-green-50 px-1.5 py-0.5 text-green-700">
            <Star className="h-3 w-3 fill-green-700 text-green-700" />
            <span>{restaurant.rating}</span>
          </div>

          {/* Timing */}
          <div className="flex items-center gap-0.5">
            <Clock className="h-3 w-3 text-gray-400" />
            <span>{restaurant.deliveryTime} mins</span>
          </div>

          {/* Distance */}
          <span>{restaurant.distance} km</span>

          {/* Pricing */}
          <span className="ml-auto text-gray-800 font-bold">₹{restaurant.priceForTwo} for two</span>
        </div>
      </div>
    </motion.div>
  );
};
