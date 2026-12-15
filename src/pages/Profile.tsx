import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { useCart } from '../context/CartContext';
import { useRestaurants } from '../context/RestaurantContext';
import { ClipboardList, MapPin, Heart, Plus, Trash2, Home as HomeIcon, Briefcase, RefreshCw } from 'lucide-react';

export const Profile: React.FC = () => {
  const navigate = useNavigate();
  const { user, orders, deleteAddress, addAddress } = useUser();
  const { addToCart, clearCart } = useCart();
  const { allRestaurants } = useRestaurants();

  const [activeTab, setActiveTab] = useState<'orders' | 'addresses' | 'favorites'>('orders');

  // Address form fields
  const [showForm, setShowForm] = useState(false);
  const [label, setLabel] = useState<'Home' | 'Work' | 'Other'>('Home');
  const [addressLine, setAddressLine] = useState('');
  const [city, setCity] = useState('');
  const [pinCode, setPinCode] = useState('');
  const [error, setError] = useState('');

  // Extract favorite restaurant objects from the mock list
  const favoriteRestaurants = allRestaurants.filter(r => user.favorites.includes(r.id));

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!addressLine.trim() || !city.trim() || !pinCode.trim()) {
      setError('All fields are required.');
      return;
    }

    addAddress({
      label,
      addressLine,
      city,
      pinCode,
      isDefault: user.addresses.length === 0
    });

    setAddressLine('');
    setCity('');
    setPinCode('');
    setLabel('Home');
    setShowForm(false);
  };

  const handleReorder = (order: typeof orders[0]) => {
    // Clear current cart and add all items from this order
    clearCart();
    order.items.forEach(item => {
      addToCart(item.menuItem, order.restaurantId, order.restaurantName);
    });
    // Redirect to checkout
    navigate('/checkout');
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 items-start">
      
      {/* 1. Left Sidebar: Profile Details Card */}
      <section className="md:col-span-1 bg-white border border-gray-100 rounded-3xl p-6 shadow-2xs space-y-6 text-center md:text-left">
        <div className="flex flex-col items-center md:items-start gap-4">
          <img
            src={user.avatar}
            alt={user.name}
            className="h-20 w-20 rounded-full border-2 border-orange-100 object-cover shadow-sm"
          />
          <div>
            <h2 className="text-base font-black text-gray-900 leading-tight">{user.name}</h2>
            <p className="text-xxs text-gray-400 mt-1 font-semibold">{user.email}</p>
            <p className="text-2xs text-gray-500 font-medium mt-0.5">{user.phone}</p>
          </div>
        </div>

        {/* Tab navigation list */}
        <div className="border-t border-gray-50 pt-5 space-y-1">
          <button
            onClick={() => setActiveTab('orders')}
            className={`w-full flex items-center justify-center md:justify-start gap-2.5 rounded-xl p-2.5 text-xs font-bold transition ${
              activeTab === 'orders' ? 'bg-orange-50 text-brand-orange shadow-2xs' : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <ClipboardList className="h-4.5 w-4.5" />
            <span>Orders History</span>
          </button>

          <button
            onClick={() => setActiveTab('addresses')}
            className={`w-full flex items-center justify-center md:justify-start gap-2.5 rounded-xl p-2.5 text-xs font-bold transition ${
              activeTab === 'addresses' ? 'bg-orange-50 text-brand-orange shadow-2xs' : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <MapPin className="h-4.5 w-4.5" />
            <span>Saved Addresses</span>
          </button>

          <button
            onClick={() => setActiveTab('favorites')}
            className={`w-full flex items-center justify-center md:justify-start gap-2.5 rounded-xl p-2.5 text-xs font-bold transition ${
              activeTab === 'favorites' ? 'bg-orange-50 text-brand-orange shadow-2xs' : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <Heart className="h-4.5 w-4.5" />
            <span>Favourites</span>
          </button>
        </div>
      </section>

      {/* 2. Right Workspace: Tab Content Area */}
      <section className="md:col-span-3 bg-white border border-gray-100 rounded-3xl p-6 shadow-2xs min-h-[400px]">
        
        {/* Tab: Past Orders History */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            <h3 className="text-sm font-black text-gray-900 border-b border-gray-50 pb-3 uppercase tracking-wider">
              Previous Orders ({orders.length})
            </h3>
            {orders.length === 0 ? (
              <p className="text-xs text-gray-500 py-10 text-center font-medium">No previous orders found.</p>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="rounded-2xl border border-gray-100 p-4 space-y-4 hover:border-orange-100 transition shadow-2xs"
                  >
                    <div className="flex justify-between items-start gap-4 flex-wrap">
                      <div className="flex gap-3">
                        <img
                          src={order.restaurantImage}
                          alt={order.restaurantName}
                          className="h-12 w-12 rounded-xl object-cover border border-gray-50 shrink-0"
                        />
                        <div>
                          <h4 className="text-xs font-extrabold text-gray-800">{order.restaurantName}</h4>
                          <span className="block text-[10px] text-gray-400 mt-0.5">{order.date}</span>
                        </div>
                      </div>

                      <div className="flex flex-col items-end">
                        <span className="text-2xs font-extrabold text-gray-800">Total: ₹{order.grandTotal}</span>
                        <span className="rounded bg-green-50 text-green-700 px-2 py-0.5 text-[8px] font-bold mt-1 uppercase tracking-wider">
                          {order.status}
                        </span>
                      </div>
                    </div>

                    {/* Order summary listing */}
                    <div className="text-[11px] text-gray-500 leading-normal pl-1 border-l-2 border-gray-100">
                      {order.items.map((i, index) => (
                        <div key={index}>
                          {i.menuItem.name} <span className="font-semibold text-gray-700">x{i.quantity}</span>
                        </div>
                      ))}
                    </div>

                    {/* Action Reorder button */}
                    <div className="flex justify-end pt-2 border-t border-gray-50">
                      <button
                        onClick={() => handleReorder(order)}
                        className="flex items-center gap-1.5 rounded-lg border border-orange-200 px-3 py-1.5 text-2xs font-bold text-brand-orange hover:bg-orange-50 transition active:scale-95"
                      >
                        <RefreshCw className="h-3 w-3" />
                        <span>Reorder Selection</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab: Saved Addresses */}
        {activeTab === 'addresses' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center border-b border-gray-50 pb-3">
              <h3 className="text-sm font-black text-gray-900 uppercase tracking-wider">
                Saved Delivery Addresses
              </h3>
              {!showForm && (
                <button
                  onClick={() => setShowForm(true)}
                  className="flex items-center gap-1 text-xs font-bold text-brand-orange hover:text-orange-600 transition"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add New</span>
                </button>
              )}
            </div>

            {/* Address Form block */}
            {showForm && (
              <form onSubmit={handleAddAddress} className="bg-gray-50/50 border border-gray-100 rounded-2xl p-4 space-y-3">
                <h4 className="text-xs font-bold text-gray-700">Address Info</h4>
                <div className="grid grid-cols-3 gap-2">
                  {(['Home', 'Work', 'Other'] as const).map(lbl => (
                    <button
                      key={lbl}
                      type="button"
                      onClick={() => setLabel(lbl)}
                      className={`rounded-lg py-1.5 text-xs font-bold border transition ${
                        label === lbl ? 'border-brand-orange bg-orange-50 text-brand-orange' : 'border-gray-200 bg-white text-gray-600'
                      }`}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>

                <input
                  type="text"
                  placeholder="Address Line (flat, building name, area)"
                  value={addressLine}
                  onChange={e => setAddressLine(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-white p-2.5 text-xs outline-none focus:border-brand-orange"
                />

                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="City"
                    value={city}
                    onChange={e => setCity(e.target.value)}
                    className="rounded-lg border border-gray-200 bg-white p-2.5 text-xs outline-none focus:border-brand-orange"
                  />
                  <input
                    type="text"
                    placeholder="Pincode"
                    value={pinCode}
                    onChange={e => setPinCode(e.target.value)}
                    className="rounded-lg border border-gray-200 bg-white p-2.5 text-xs outline-none focus:border-brand-orange"
                  />
                </div>

                {error && <p className="text-xxs font-bold text-red-500 pl-1">{error}</p>}

                <div className="flex gap-2 justify-end pt-2">
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="rounded-lg border border-gray-200 px-4 py-2 text-xs font-bold text-gray-600 bg-white hover:bg-gray-50 transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-lg bg-brand-orange px-4 py-2 text-xs font-bold text-white hover:bg-orange-600 transition"
                  >
                    Save Address
                  </button>
                </div>
              </form>
            )}

            {/* List of Saved Addresses */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {user.addresses.map((addr) => (
                <div
                  key={addr.id}
                  className="rounded-2xl border border-gray-100 p-4 flex flex-col justify-between hover:border-orange-100 transition shadow-2xs"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        {addr.label === 'Home' ? <HomeIcon className="h-4 w-4 text-brand-orange" /> : <Briefcase className="h-4 w-4 text-brand-orange" />}
                        <span className="text-xs font-black text-gray-800">{addr.label}</span>
                      </div>
                      <button
                        onClick={() => deleteAddress(addr.id)}
                        className="text-gray-400 hover:text-red-500 transition"
                        title="Delete Address"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="mt-3 text-2xs leading-relaxed text-gray-500">
                      {addr.addressLine}, {addr.city} - {addr.pinCode}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab: Favorites list */}
        {activeTab === 'favorites' && (
          <div className="space-y-6">
            <h3 className="text-sm font-black text-gray-900 border-b border-gray-50 pb-3 uppercase tracking-wider">
              Favourite Restaurants
            </h3>
            {favoriteRestaurants.length === 0 ? (
              <p className="text-xs text-gray-500 py-10 text-center font-medium">You haven't favorited any restaurants yet.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {favoriteRestaurants.map((res) => (
                  <div
                    key={res.id}
                    onClick={() => navigate(`/restaurant/${res.id}`)}
                    className="group border border-gray-100 rounded-2xl overflow-hidden cursor-pointer hover:shadow-lg hover:border-orange-100 transition flex items-center gap-3 p-3 bg-white"
                  >
                    <img
                      src={res.image}
                      alt={res.name}
                      className="h-16 w-16 rounded-xl object-cover bg-gray-50 border border-gray-50 shrink-0"
                    />
                    <div className="min-w-0">
                      <h4 className="text-xs font-extrabold text-gray-800 group-hover:text-brand-orange transition truncate">{res.name}</h4>
                      <p className="text-[10px] text-gray-400 mt-0.5 truncate">{res.cuisines.join(', ')}</p>
                      <div className="flex items-center gap-3 mt-2 text-[10px] text-gray-500 font-semibold">
                        <span className="flex items-center gap-0.5 text-green-700 bg-green-50 px-1 rounded-sm">★ {res.rating}</span>
                        <span>{res.deliveryTime} mins</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </section>

    </div>
  );
};
export default Profile;
