import React, { useState, useMemo, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useRestaurants } from '../context/RestaurantContext';
import { useUser } from '../context/UserContext';
import { FoodItemCard } from '../components/FoodItemCard';
import { Star, Clock, Heart, Search, ArrowLeft } from 'lucide-react';

export const RestaurantDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { allRestaurants } = useRestaurants();
  const { toggleFavorite, isFavorite } = useUser();
  
  const [menuSearchQuery, setMenuSearchQuery] = useState('');
  const [selectedCategoryTab, setSelectedCategoryTab] = useState<string | null>(null);

  // Find restaurant
  const restaurant = useMemo(() => {
    return allRestaurants.find(r => r.id === id);
  }, [allRestaurants, id]);

  const isFav = isFavorite(restaurant?.id || '');

  // Extract menu categories dynamically
  const categories = useMemo(() => {
    if (!restaurant) return [];
    const cats = new Set<string>();
    restaurant.menu.forEach(item => cats.add(item.category));
    return Array.from(cats);
  }, [restaurant]);

  // Group menu items by category and filter by search query
  const groupedMenu = useMemo(() => {
    if (!restaurant) return {};
    const groups: Record<string, typeof restaurant.menu> = {};

    restaurant.menu.forEach(item => {
      const matchesSearch = 
        item.name.toLowerCase().includes(menuSearchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(menuSearchQuery.toLowerCase());

      if (!matchesSearch) return;

      if (!groups[item.category]) {
        groups[item.category] = [];
      }
      groups[item.category].push(item);
    });

    return groups;
  }, [restaurant, menuSearchQuery]);

  // Scroll to a specific category section on the page
  const categoryRefs = useRef<Record<string, HTMLDivElement | null>>({});
  
  const scrollToCategory = (cat: string) => {
    setSelectedCategoryTab(cat);
    const ref = categoryRefs.current[cat];
    if (ref) {
      ref.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (!restaurant) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <h3 className="text-lg font-bold text-gray-900">Restaurant Not Found</h3>
        <p className="text-xs text-gray-500 mt-2">
          The restaurant you are looking for does not exist or has been removed.
        </p>
        <button
          onClick={() => navigate('/')}
          className="mt-6 rounded-xl bg-brand-orange px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-orange-500/10 hover:bg-orange-600 transition"
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Back Button */}
      <button
        onClick={() => navigate('/')}
        className="flex items-center gap-1 text-xs font-bold text-gray-600 hover:text-brand-orange transition"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Restaurants</span>
      </button>

      {/* 1. Restaurant Header Info */}
      <section className="relative rounded-3xl bg-white border border-gray-100 p-6 md:p-8 shadow-xs">
        <div className="flex flex-col md:flex-row gap-6 justify-between items-start md:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-xl md:text-2xl font-black text-gray-900 tracking-tight leading-none">
                {restaurant.name}
              </h1>
              {restaurant.veg && (
                <span className="rounded-md bg-green-100 text-green-700 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider">
                  Pure Veg
                </span>
              )}
            </div>
            <p className="mt-2 text-xs md:text-sm text-brand-gray">
              {restaurant.cuisines.join(', ')}
            </p>
            <p className="mt-1 text-xxs md:text-xs text-gray-400 font-medium">
              {restaurant.distance} km away | Delhi NCR | ₹{restaurant.priceForTwo} for two
            </p>
          </div>

          {/* Rating Block & Favorite */}
          <div className="flex items-center gap-4 border-t border-gray-100 md:border-0 pt-4 md:pt-0 w-full md:w-auto">
            {/* Star Rating details */}
            <div className="rounded-2xl border border-gray-100 bg-gray-50/50 p-3 text-center shadow-2xs shrink-0">
              <div className="flex items-center justify-center gap-1 text-green-700 font-extrabold text-sm">
                <Star className="h-4 w-4 fill-green-700 text-green-700" />
                <span>{restaurant.rating}</span>
              </div>
              <span className="mt-1.5 block border-t border-gray-200 pt-1 text-[9px] font-bold text-gray-400 uppercase tracking-widest">
                {restaurant.reviews.length}+ reviews
              </span>
            </div>

            {/* Favorite toggle */}
            <button
              onClick={() => toggleFavorite(restaurant.id)}
              className={`flex-1 md:flex-none flex items-center justify-center gap-1.5 rounded-xl border py-2.5 px-4 text-xs font-semibold shadow-2xs transition active:scale-95 ${
                isFav
                  ? 'border-rose-200 bg-rose-50 text-rose-600'
                  : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Heart className={`h-4.5 w-4.5 ${isFav ? 'fill-rose-500 text-rose-500' : ''}`} />
              <span>{isFav ? 'Favourited' : 'Add to Favourites'}</span>
            </button>
          </div>
        </div>

        {/* Dynamic Delivery Estimate */}
        <div className="mt-6 flex items-center gap-6 border-t border-gray-100 pt-5 text-2xs font-extrabold text-gray-700 uppercase tracking-wider">
          <div className="flex items-center gap-1">
            <Clock className="h-4.5 w-4.5 text-brand-orange" />
            <span>{restaurant.deliveryTime} MINS</span>
          </div>
          <div>•</div>
          <div>₹{restaurant.priceForTwo} FOR TWO</div>
        </div>
      </section>

      {/* 2. Restaurant Coupons Banner slider */}
      {restaurant.offerBadge && (
        <section className="bg-orange-50/30 rounded-2xl p-4 border border-orange-50/50 flex items-center gap-3">
          <span className="text-xl leading-none">🎉</span>
          <div>
            <h4 className="text-xs font-bold text-brand-orange">Active Restaurant Offer</h4>
            <p className="text-2xs text-gray-600 font-medium mt-0.5">{restaurant.offerBadge} | Enter standard coupons in cart checkout.</p>
          </div>
        </section>
      )}

      {/* 3. Search Inside Menu Bar */}
      <section className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
          <Search className="h-4 w-4 text-gray-400" />
        </div>
        <input
          type="text"
          value={menuSearchQuery}
          onChange={(e) => setMenuSearchQuery(e.target.value)}
          placeholder={`Search inside ${restaurant.name}'s menu...`}
          className="w-full rounded-2xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-xs font-semibold outline-none transition focus:border-brand-orange focus:ring-2 focus:ring-orange-100 shadow-2xs"
        />
      </section>

      {/* 4. Menu Category List & Food Columns Grid */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-8 items-start">
        {/* Left Sticky Categories Selector */}
        <div className="hidden md:block md:col-span-1 sticky top-28 bg-white border border-gray-100 rounded-2xl p-4 shadow-2xs space-y-1">
          <h3 className="px-2 pb-2 text-[10px] font-bold uppercase tracking-widest text-gray-400 border-b border-gray-50 mb-2">
            Categories
          </h3>
          {categories.map((cat) => {
            const itemCount = groupedMenu[cat]?.length || 0;
            return (
              <button
                key={cat}
                onClick={() => scrollToCategory(cat)}
                disabled={itemCount === 0}
                className={`w-full text-left rounded-lg p-2 text-xs font-bold transition flex items-center justify-between ${
                  itemCount === 0 ? 'opacity-40 cursor-not-allowed' : ''
                } ${
                  selectedCategoryTab === cat
                    ? 'bg-orange-50 text-brand-orange'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <span>{cat}</span>
                <span className="text-[10px] text-gray-400 font-medium">({itemCount})</span>
              </button>
            );
          })}
        </div>

        {/* Right Food list */}
        <div className="md:col-span-3 space-y-8 bg-white border border-gray-100 rounded-3xl p-6 shadow-2xs">
          {Object.keys(groupedMenu).length === 0 ? (
            <div className="text-center py-12">
              <p className="text-xs font-semibold text-gray-500">No dishes match your search query inside the menu.</p>
              <button
                onClick={() => setMenuSearchQuery('')}
                className="mt-4 text-xs font-bold text-brand-orange hover:underline"
              >
                Clear Search
              </button>
            </div>
          ) : (
            categories.map((cat) => {
              const items = groupedMenu[cat];
              if (!items || items.length === 0) return null;

              return (
                <div
                  key={cat}
                  ref={(el) => { categoryRefs.current[cat] = el; }}
                  className="scroll-mt-28 space-y-4"
                >
                  <h2 className="text-sm font-black text-gray-900 border-b border-gray-50 pb-3 flex items-center justify-between">
                    <span>{cat}</span>
                    <span className="text-[10px] font-bold text-gray-400">({items.length} items)</span>
                  </h2>
                  
                  <div className="divide-y divide-gray-100">
                    {items.map((foodItem) => (
                      <FoodItemCard
                        key={foodItem.id}
                        item={foodItem}
                        restaurantId={restaurant.id}
                        restaurantName={restaurant.name}
                      />
                    ))}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>

    </div>
  );
};
export default RestaurantDetails;
