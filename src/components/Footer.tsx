import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingBag, Heart } from 'lucide-react';
import { useRestaurants } from '../context/RestaurantContext';

export const Footer: React.FC = () => {
  const navigate = useNavigate();
  const { setSelectedCategory } = useRestaurants();

  const handleCategoryClick = (catId: string) => {
    setSelectedCategory(catId);
    navigate('/');
    window.scrollTo({ top: 400, behavior: 'smooth' });
  };

  return (
    <footer className="mt-auto bg-brand-dark text-gray-400">
      {/* Top Section */}
      <div className="mx-auto max-w-7xl px-6 py-12 md:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4">
          
          {/* Col 1: Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-white">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-orange">
                <ShoppingBag className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-bold tracking-tight text-white">
                Bite<span className="text-brand-orange">Buddy</span>
              </span>
            </div>
            <p className="text-xs leading-relaxed text-gray-500">
              Satisfying your cravings with delicious meals delivered right to your doorstep. The ultimate client-side prototype.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="hover:text-brand-orange transition" aria-label="Facebook">
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
                </svg>
              </a>
              <a href="#" className="hover:text-brand-orange transition" aria-label="Twitter">
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
              <a href="#" className="hover:text-brand-orange transition" aria-label="Instagram">
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Col 2: Categories */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Popular Cuisines</h3>
            <ul className="mt-4 space-y-2 text-xs">
              <li>
                <button onClick={() => handleCategoryClick('pizza')} className="hover:text-brand-orange transition">Pizza</button>
              </li>
              <li>
                <button onClick={() => handleCategoryClick('burger')} className="hover:text-brand-orange transition">Burger & Fast Food</button>
              </li>
              <li>
                <button onClick={() => handleCategoryClick('biryani')} className="hover:text-brand-orange transition">Hyderabadi Biryani</button>
              </li>
              <li>
                <button onClick={() => handleCategoryClick('south-indian')} className="hover:text-brand-orange transition">South Indian Specialties</button>
              </li>
              <li>
                <button onClick={() => handleCategoryClick('chinese')} className="hover:text-brand-orange transition">Chinese Bistro</button>
              </li>
            </ul>
          </div>

          {/* Col 3: Company */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Company</h3>
            <ul className="mt-4 space-y-2 text-xs">
              <li><a href="#" className="hover:text-brand-orange transition">About Us</a></li>
              <li><a href="#" className="hover:text-brand-orange transition">Careers</a></li>
              <li><a href="#" className="hover:text-brand-orange transition">Blog</a></li>
              <li><a href="#" className="hover:text-brand-orange transition">BiteBuddy Corporate</a></li>
              <li><a href="#" className="hover:text-brand-orange transition">Gift Cards</a></li>
            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Stay Updated</h3>
            <p className="text-xs text-gray-500">Subscribe to our newsletter for exclusive offers and discounts!</p>
            <form onSubmit={(e) => e.preventDefault()} className="flex">
              <input
                type="email"
                placeholder="Enter email"
                className="w-full rounded-l-lg border border-gray-800 bg-gray-800/50 px-3 py-2 text-xs outline-none focus:border-brand-orange"
              />
              <button
                type="submit"
                className="rounded-r-lg bg-brand-orange px-4 text-xs font-semibold text-white hover:bg-orange-600 transition"
              >
                Join
              </button>
            </form>
          </div>

        </div>

        {/* Divider */}
        <hr className="my-8 border-gray-800" />

        {/* Bottom Section */}
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row text-xs">
          <p>© 2026 BiteBuddy. All rights reserved. Created for evaluation and development.</p>
          <p className="flex items-center gap-1.5 text-gray-600">
            Made with <Heart className="h-3.5 w-3.5 fill-red-500 text-red-500" /> in Bengaluru
          </p>
        </div>
      </div>
    </footer>
  );
};
