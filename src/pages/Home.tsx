import React, { useRef, useMemo } from 'react';
import { useRestaurants } from '../context/RestaurantContext';
import { useCart } from '../context/CartContext';
import { CATEGORIES } from '../data/mockData';
import { RestaurantCard } from '../components/RestaurantCard';
import { Sparkles, SlidersHorizontal, X, Flame, Check } from 'lucide-react';

export const Home: React.FC = () => {
  const {
    filteredRestaurants,
    selectedCategory,
    setSelectedCategory,
    sortBy,
    setSortBy,
    filters,
    setFilter,
    resetFilters
  } = useRestaurants();

  const { addToCart, cartItems } = useCart();
  const resSectionRef = useRef<HTMLDivElement>(null);

  // Derive top 5 bestsellers from all restaurants to show under "Trending Dishes"
  const trendingDishes = useMemo(() => {
    const list: { resId: string; resName: string; item: any }[] = [];
    filteredRestaurants.slice(0, 5).forEach(res => {
      res.menu.slice(0, 2).forEach(item => {
        if (item.bestseller) {
          list.push({ resId: res.id, resName: res.name, item });
        }
      });
    });
    return list.slice(0, 6);
  }, [filteredRestaurants]);

  // Promotional Banner details
  const promoBanners = [
    {
      id: 'p-1',
      title: 'Craving Pizza?',
      subtitle: 'Get Flat 50% OFF up to ₹120',
      badge: '50% OFF',
      code: '50OFF',
      gradient: 'from-orange-500 to-amber-500',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&auto=format&fit=crop&q=80'
    },
    {
      id: 'p-2',
      title: 'Free Delivery Special',
      subtitle: 'Free delivery on orders above ₹199',
      badge: 'DELIVERY FEE = ₹0',
      code: 'FREEDEL',
      gradient: 'from-emerald-500 to-teal-500',
      image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=400&auto=format&fit=crop&q=80'
    },
    {
      id: 'p-3',
      title: 'Weekend Feast Deal',
      subtitle: 'Save flat ₹150 on delicious meals',
      badge: '₹150 SAVINGS',
      code: 'FLAT150',
      gradient: 'from-rose-500 to-red-500',
      image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&auto=format&fit=crop&q=80'
    }
  ];

  const handleCategorySelect = (catId: string) => {
    if (selectedCategory === catId) {
      setSelectedCategory(null); // Deselect
    } else {
      setSelectedCategory(catId);
    }
    // Scroll to restaurants section smoothly
    resSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="space-y-10">
      
      {/* 1. Promotional Banners Slider */}
      <section className="relative">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="h-5 w-5 text-brand-orange animate-pulse" />
          <h2 className="text-lg font-extrabold text-gray-900 tracking-tight">Deals of the Day</h2>
        </div>
        
        <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar scroll-smooth snap-x">
          {promoBanners.map((promo) => (
            <div
              key={promo.id}
              className={`relative shrink-0 w-80 md:w-96 aspect-[2/1] rounded-2xl overflow-hidden snap-start bg-gradient-to-r ${promo.gradient} text-white shadow-md shadow-gray-200/50 flex p-5 select-none`}
            >
              <div className="flex flex-col justify-between flex-1 pr-4 z-10">
                <span className="rounded-full bg-white/20 border border-white/30 px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider w-max">
                  Use Code: {promo.code}
                </span>
                <div>
                  <h3 className="text-base md:text-lg font-black leading-tight tracking-tight">{promo.title}</h3>
                  <p className="text-xxs md:text-xs text-white/95 mt-1 font-semibold">{promo.subtitle}</p>
                </div>
                <div className="text-xs font-black bg-white text-brand-dark px-3 py-1.5 rounded-lg w-max shadow-sm">
                  {promo.badge}
                </div>
              </div>
              
              <div className="absolute right-0 top-0 bottom-0 w-1/3 overflow-hidden opacity-90">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/10 to-black/20" />
                <img
                  src={promo.image}
                  alt={promo.title}
                  className="h-full w-full object-cover rounded-l-3xl transform scale-110"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Categories Horizontal Pills */}
      <section className="bg-white/50 backdrop-blur-xs py-4 border-y border-gray-100 -mx-4 px-4 md:-mx-6 md:px-6">
        <h2 className="text-xs uppercase font-extrabold tracking-widest text-gray-400 mb-4 pl-1">What's on your mind?</h2>
        <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategorySelect(cat.id)}
              className={`shrink-0 flex items-center gap-2 rounded-2xl px-4 py-3 text-xs font-bold transition shadow-xs select-none border border-gray-100 ${
                selectedCategory === cat.id
                  ? 'bg-brand-orange border-brand-orange text-white shadow-md shadow-orange-500/20'
                  : 'bg-white hover:bg-gray-50 text-gray-700'
              }`}
            >
              <span className="text-base leading-none">{cat.icon}</span>
              <span>{cat.name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* 3. Trending Dishes Direct-Add List */}
      {trendingDishes.length > 0 && (
        <section className="bg-orange-50/20 border border-orange-50/50 rounded-3xl p-6">
          <div className="flex items-center gap-2 mb-5">
            <Flame className="h-5 w-5 text-red-500 fill-red-500" />
            <h2 className="text-lg font-extrabold text-gray-900 tracking-tight">Trending Right Now</h2>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
            {trendingDishes.map(({ resId, resName, item }) => {
              const cartItem = cartItems.find(i => i.menuItem.id === item.id);
              const qty = cartItem ? cartItem.quantity : 0;
              return (
                <div key={item.id} className="relative rounded-2xl bg-white border border-gray-50 p-3 flex flex-col justify-between shadow-xs hover:shadow-md transition">
                  <div className="aspect-square rounded-xl overflow-hidden bg-gray-50 border border-gray-50 mb-3 relative">
                    <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                    <span className="absolute top-2 left-2 flex h-3.5 w-3.5 items-center justify-center border rounded-xs font-semibold text-[6px] bg-white border-green-600 text-green-600">
                      {item.veg ? '🟢' : '🔴'}
                    </span>
                  </div>

                  <div className="flex-1 flex flex-col justify-between text-left">
                    <div>
                      <h4 className="text-2xs font-extrabold text-gray-900 line-clamp-1 leading-tight">{item.name}</h4>
                      <p className="text-[10px] text-gray-400 mt-0.5 leading-none">by {resName.split(' ')[0]}</p>
                    </div>
                    
                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-2xs font-extrabold text-gray-800">₹{item.price}</span>
                      
                      {qty === 0 ? (
                        <button
                          onClick={() => addToCart(item, resId, resName)}
                          className="rounded-lg border border-orange-200 px-2 py-1 text-[10px] font-extrabold text-brand-orange hover:bg-orange-50 transition"
                        >
                          + ADD
                        </button>
                      ) : (
                        <span className="rounded-lg bg-brand-orange px-2 py-1 text-[10px] font-extrabold text-white flex items-center gap-1 shadow-sm">
                          <Check className="h-3 w-3" /> {qty}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 4. Filter Bar & Restaurants Grid */}
      <section ref={resSectionRef} className="scroll-mt-24 space-y-6">
        
        {/* Filters and sorting layout */}
        <div className="flex flex-col gap-4 border-b border-gray-100 pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4.5 w-4.5 text-gray-700" />
            <h2 className="text-lg font-black text-gray-900 tracking-tight">
              {filteredRestaurants.length} Restaurants{' '}
              {selectedCategory && (
                <span className="text-brand-orange font-bold">
                  in "{CATEGORIES.find(c => c.id === selectedCategory)?.name}"
                </span>
              )}
            </h2>
          </div>

          {/* Quick Filters Scroll container */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="rounded-xl border border-gray-200 bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 outline-none focus:border-brand-orange transition"
            >
              <option value="default">Relevance (Default)</option>
              <option value="rating">Rating: High to Low</option>
              <option value="deliveryTime">Delivery Speed</option>
              <option value="priceAsc">Cost: Low to High</option>
              <option value="priceDesc">Cost: High to Low</option>
            </select>

            {/* Pure Veg */}
            <button
              onClick={() => setFilter('pureVeg', !filters.pureVeg)}
              className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                filters.pureVeg
                  ? 'border-green-600 bg-green-50 text-green-700 font-bold'
                  : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              Pure Veg
            </button>

            {/* Fast Delivery */}
            <button
              onClick={() => setFilter('fastDelivery', !filters.fastDelivery)}
              className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                filters.fastDelivery
                  ? 'border-brand-orange bg-orange-50 text-brand-orange font-bold'
                  : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              Fast Delivery
            </button>

            {/* Rating Above 4.4 */}
            <button
              onClick={() => setFilter('ratingAbove4', !filters.ratingAbove4)}
              className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                filters.ratingAbove4
                  ? 'border-brand-orange bg-orange-50 text-brand-orange font-bold'
                  : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              Ratings 4.4+
            </button>

            {/* Has Offers */}
            <button
              onClick={() => setFilter('hasOffers', !filters.hasOffers)}
              className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                filters.hasOffers
                  ? 'border-brand-orange bg-orange-50 text-brand-orange font-bold'
                  : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              Offers
            </button>

            {/* Cost Filters */}
            <select
              value={filters.priceRange}
              onChange={(e) => setFilter('priceRange', e.target.value as any)}
              className={`rounded-xl border px-3 py-1.5 text-xs font-semibold outline-none transition ${
                filters.priceRange !== 'all'
                  ? 'border-brand-orange bg-orange-50 text-brand-orange font-bold'
                  : 'border-gray-200 bg-white text-gray-600'
              }`}
            >
              <option value="all">Cost For Two</option>
              <option value="under300">Less than ₹300</option>
              <option value="300to600">₹300 - ₹600</option>
              <option value="above600">Greater than ₹600</option>
            </select>

            {/* Clear All Filters */}
            {(selectedCategory ||
              sortBy !== 'default' ||
              filters.pureVeg ||
              filters.fastDelivery ||
              filters.ratingAbove4 ||
              filters.hasOffers ||
              filters.priceRange !== 'all') && (
              <button
                onClick={resetFilters}
                className="flex items-center gap-1 rounded-xl bg-gray-100 hover:bg-gray-200 px-3 py-1.5 text-xs font-bold text-gray-600 transition"
              >
                <X className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Restaurant cards display */}
        {filteredRestaurants.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <h3 className="text-base font-bold text-gray-900">No restaurants match your filters</h3>
            <p className="text-xs text-gray-500 mt-2 max-w-sm">
              We couldn't find any food joint serving those options nearby. Try resetting your active filters.
            </p>
            <button
              onClick={resetFilters}
              className="mt-6 rounded-xl bg-brand-orange px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-orange-500/10 hover:bg-orange-600 transition active:scale-95"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {filteredRestaurants.map((res) => (
              <RestaurantCard key={res.id} restaurant={res} />
            ))}
          </div>
        )}
      </section>

    </div>
  );
};
export default Home;
