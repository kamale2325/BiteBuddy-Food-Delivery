import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useUser } from '../context/UserContext';
import { MapPin, CreditCard, Banknote, Shield, Plus, Check } from 'lucide-react';

export const Checkout: React.FC = () => {
  const navigate = useNavigate();
  const {
    cartItems,
    subtotal,
    deliveryFee,
    gst,
    platformFee,
    discount,
    grandTotal,
    restaurantName,
    restaurantId,
    clearCart,
    appliedCoupon
  } = useCart();

  const { user, addAddress, placeOrder } = useUser();

  // Selected Address State
  const [selectedAddressId, setSelectedAddressId] = useState<string>(
    user.addresses.find(a => a.isDefault)?.id || user.addresses[0]?.id || ''
  );

  // Add Address Form Toggle & States
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [label, setLabel] = useState<'Home' | 'Work' | 'Other'>('Home');
  const [addressLine, setAddressLine] = useState('');
  const [city, setCity] = useState('');
  const [pinCode, setPinCode] = useState('');

  // Payment Method State
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'card' | 'upi'>('cod');
  
  // Card inputs
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  // Form error states
  const [addrError, setAddrError] = useState('');
  const [paymentError, setPaymentError] = useState('');

  // If cart is empty, redirect back home
  React.useEffect(() => {
    if (cartItems.length === 0) {
      navigate('/');
    }
  }, [cartItems, navigate]);

  const handleAddAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAddrError('');
    if (!addressLine.trim() || !city.trim() || !pinCode.trim()) {
      setAddrError('Please fill in all address fields.');
      return;
    }

    addAddress({
      label,
      addressLine,
      city,
      pinCode,
      isDefault: user.addresses.length === 0 // Make default if it's the first address
    });

    // Reset Form
    setAddressLine('');
    setCity('');
    setPinCode('');
    setLabel('Home');
    setShowAddressForm(false);

    // Auto-select the newly added address
    setTimeout(() => {
      setSelectedAddressId(user.addresses[user.addresses.length - 1]?.id || '');
    }, 100);
  };

  const handlePlaceOrder = () => {
    setAddrError('');
    setPaymentError('');

    const targetAddress = user.addresses.find(a => a.id === selectedAddressId);
    if (!targetAddress) {
      setAddrError('Please select a delivery address.');
      return;
    }

    if (paymentMethod === 'card') {
      if (!cardNumber || !cardExpiry || !cardCvv) {
        setPaymentError('Please fill in your card details.');
        return;
      }
    }

    // Generate deterministic/unique order ID
    const orderId = `BITE-${Math.floor(100000 + Math.random() * 900000)}`;

    const newOrder = {
      id: orderId,
      restaurantId: restaurantId || '',
      restaurantName: restaurantName || 'Restaurant',
      restaurantImage: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=150&auto=format&fit=crop&q=80',
      items: [...cartItems],
      subtotal,
      deliveryFee,
      gst,
      platformFee,
      discount,
      grandTotal,
      status: 'Placed' as const,
      date: new Date().toISOString().replace('T', ' ').substring(0, 16),
      estimatedDeliveryTime: 'Delivered in 28 mins',
      deliveryAddress: targetAddress,
      paymentMethod: paymentMethod === 'cod' ? 'Cash on Delivery' : paymentMethod === 'upi' ? 'UPI Wallet' : 'Credit/Debit Card',
      couponCode: appliedCoupon?.code
    };

    // Save order in history
    placeOrder(newOrder);
    // Reset cart
    clearCart();
    // Redirect to success screen
    navigate('/order-success', { state: { orderId, grandTotal } });
  };

  if (cartItems.length === 0) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      
      {/* Left Col: Address + Payment details (2/3 width) */}
      <div className="lg:col-span-2 space-y-6">
        
        {/* Step 1: Delivery Address */}
        <section className="bg-white border border-gray-100 rounded-3xl p-6 shadow-2xs space-y-4">
          <div className="flex items-center justify-between border-b border-gray-50 pb-3">
            <h2 className="text-sm font-black text-gray-900 uppercase tracking-wider flex items-center gap-2">
              <MapPin className="h-4.5 w-4.5 text-brand-orange" />
              <span>1. Choose Delivery Address</span>
            </h2>
            
            {!showAddressForm && (
              <button
                onClick={() => setShowAddressForm(true)}
                className="flex items-center gap-1 text-xs font-bold text-brand-orange hover:text-orange-600 transition"
              >
                <Plus className="h-4 w-4" />
                <span>Add New</span>
              </button>
            )}
          </div>

          {/* Add Address Form Overlay/Block */}
          {showAddressForm && (
            <form onSubmit={handleAddAddressSubmit} className="bg-gray-50/50 rounded-2xl p-4 border border-gray-100 space-y-3">
              <h3 className="text-xs font-bold text-gray-700">New Address Details</h3>
              <div className="grid grid-cols-3 gap-2">
                {(['Home', 'Work', 'Other'] as const).map(lbl => (
                  <button
                    key={lbl}
                    type="button"
                    onClick={() => setLabel(lbl)}
                    className={`rounded-lg py-1.5 text-xs font-bold border transition ${
                      label === lbl
                        ? 'border-brand-orange bg-orange-50 text-brand-orange'
                        : 'border-gray-200 bg-white text-gray-600'
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>

              <input
                type="text"
                placeholder="Flat / House No / Area Address"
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

              {addrError && <p className="text-xxs font-bold text-red-500">{addrError}</p>}

              <div className="flex gap-2 justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddressForm(false)}
                  className="rounded-lg border border-gray-200 px-4 py-2 text-xs font-bold text-gray-600 bg-white hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-brand-orange px-4 py-2 text-xs font-bold text-white shadow-md shadow-orange-500/10 hover:bg-orange-600 transition"
                >
                  Save Address
                </button>
              </div>
            </form>
          )}

          {/* List of Saved Addresses */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {user.addresses.map((addr) => (
              <div
                key={addr.id}
                onClick={() => setSelectedAddressId(addr.id)}
                className={`relative rounded-2xl border p-4 cursor-pointer transition select-none flex flex-col justify-between ${
                  selectedAddressId === addr.id
                    ? 'border-brand-orange bg-orange-50/10 shadow-xs'
                    : 'border-gray-100 hover:border-gray-200 bg-white'
                }`}
              >
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-black text-gray-800">{addr.label}</span>
                    {addr.isDefault && (
                      <span className="rounded bg-gray-100 px-1 py-0.5 text-[8px] text-gray-500 font-bold uppercase">
                        Default
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-2xs leading-relaxed text-gray-500">
                    {addr.addressLine}, {addr.city} - {addr.pinCode}
                  </p>
                </div>

                {selectedAddressId === addr.id && (
                  <div className="absolute bottom-4 right-4 flex h-5 w-5 items-center justify-center rounded-full bg-brand-orange text-white shadow-xs">
                    <Check className="h-3 w-3" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Step 2: Payment Options */}
        <section className="bg-white border border-gray-100 rounded-3xl p-6 shadow-2xs space-y-4">
          <h2 className="text-sm font-black text-gray-900 uppercase tracking-wider flex items-center gap-2 border-b border-gray-50 pb-3">
            <CreditCard className="h-4.5 w-4.5 text-brand-orange" />
            <span>2. Select Payment Method</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            {/* Cash on Delivery */}
            <div
              onClick={() => setPaymentMethod('cod')}
              className={`rounded-2xl border p-4 cursor-pointer transition flex items-start gap-3 select-none ${
                paymentMethod === 'cod' ? 'border-brand-orange bg-orange-50/10' : 'border-gray-100 bg-white hover:border-gray-200'
              }`}
            >
              <Banknote className={`h-5 w-5 ${paymentMethod === 'cod' ? 'text-brand-orange' : 'text-gray-400'}`} />
              <div>
                <h4 className="text-xs font-bold text-gray-800">Cash on Delivery</h4>
                <p className="text-[10px] text-gray-500 mt-1 leading-snug">Pay in cash or UPI when your food arrives.</p>
              </div>
            </div>

            {/* UPI Wallet */}
            <div
              onClick={() => setPaymentMethod('upi')}
              className={`rounded-2xl border p-4 cursor-pointer transition flex items-start gap-3 select-none ${
                paymentMethod === 'upi' ? 'border-brand-orange bg-orange-50/10' : 'border-gray-100 bg-white hover:border-gray-200'
              }`}
            >
              <CreditCard className={`h-5 w-5 ${paymentMethod === 'upi' ? 'text-brand-orange' : 'text-gray-400'}`} />
              <div>
                <h4 className="text-xs font-bold text-gray-800">UPI Payments</h4>
                <p className="text-[10px] text-gray-500 mt-1 leading-snug">Pay instantly using GPay, PhonePe, or Paytm.</p>
              </div>
            </div>

            {/* Credit / Debit Cards */}
            <div
              onClick={() => setPaymentMethod('card')}
              className={`rounded-2xl border p-4 cursor-pointer transition flex items-start gap-3 select-none ${
                paymentMethod === 'card' ? 'border-brand-orange bg-orange-50/10' : 'border-gray-100 bg-white hover:border-gray-200'
              }`}
            >
              <CreditCard className={`h-5 w-5 ${paymentMethod === 'card' ? 'text-brand-orange' : 'text-gray-400'}`} />
              <div>
                <h4 className="text-xs font-bold text-gray-800">Card Payments</h4>
                <p className="text-[10px] text-gray-500 mt-1 leading-snug">Credit, Debit, or corporate dining cards.</p>
              </div>
            </div>
          </div>

          {/* Card Mock details Input */}
          {paymentMethod === 'card' && (
            <div className="bg-gray-50/50 rounded-2xl p-4 border border-gray-100 space-y-3 max-w-md">
              <h3 className="text-xs font-bold text-gray-700">Enter Card Details</h3>
              <input
                type="text"
                placeholder="Card Number (mock)"
                value={cardNumber}
                onChange={e => setCardNumber(e.target.value)}
                className="w-full rounded-lg border border-gray-200 bg-white p-2.5 text-xs outline-none focus:border-brand-orange"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Expiry MM/YY"
                  value={cardExpiry}
                  onChange={e => setCardExpiry(e.target.value)}
                  className="rounded-lg border border-gray-200 bg-white p-2.5 text-xs outline-none focus:border-brand-orange"
                />
                <input
                  type="text"
                  placeholder="CVV"
                  value={cardCvv}
                  onChange={e => setCardCvv(e.target.value)}
                  className="rounded-lg border border-gray-200 bg-white p-2.5 text-xs outline-none focus:border-brand-orange"
                />
              </div>
            </div>
          )}

          {paymentError && <p className="text-xxs font-bold text-red-500 pl-1">{paymentError}</p>}
        </section>

      </div>

      {/* Right Col: Bill Review & Cart Items Recap (1/3 width) */}
      <div className="lg:col-span-1 space-y-6">
        
        {/* Order review */}
        <section className="bg-white border border-gray-100 rounded-3xl p-6 shadow-2xs space-y-5">
          <h2 className="text-sm font-black text-gray-900 border-b border-gray-50 pb-3 uppercase tracking-wider">
            Order Summary
          </h2>

          <div className="space-y-3.5 max-h-60 overflow-y-auto pr-1 no-scrollbar">
            {cartItems.map((item) => (
              <div key={item.menuItem.id} className="flex justify-between items-center gap-4 text-xs">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-[10px] shrink-0">{item.menuItem.veg ? '🟢' : '🔴'}</span>
                  <span className="font-semibold text-gray-800 truncate">{item.menuItem.name}</span>
                </div>
                <span className="text-gray-400 font-bold shrink-0">x {item.quantity}</span>
                <span className="font-bold text-gray-800 shrink-0">₹{item.menuItem.price * item.quantity}</span>
              </div>
            ))}
          </div>

          {/* Pricing Math */}
          <div className="space-y-2 text-2xs text-gray-500 border-t border-gray-50 pt-4">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-semibold text-gray-700">₹{subtotal}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery Fee</span>
              {deliveryFee === 0 ? <span className="text-green-600 font-extrabold">FREE</span> : <span className="font-semibold text-gray-700">₹{deliveryFee}</span>}
            </div>
            <div className="flex justify-between">
              <span>GST & Restaurant Charges</span>
              <span className="font-semibold text-gray-700">₹{gst}</span>
            </div>
            <div className="flex justify-between">
              <span>Platform Fee</span>
              <span className="font-semibold text-gray-700">₹{platformFee}</span>
            </div>

            {discount > 0 && (
              <div className="flex justify-between text-green-600 font-bold bg-green-50/50 p-2 rounded-lg text-xs">
                <span>Coupon Discount</span>
                <span>-₹{discount}</span>
              </div>
            )}

            <div className="flex justify-between border-t border-gray-100 pt-3 text-xs font-black text-gray-900">
              <span>Total Bill</span>
              <span className="text-sm text-brand-orange">₹{grandTotal}</span>
            </div>
          </div>

          {/* Checkout Place trigger */}
          <button
            onClick={handlePlaceOrder}
            className="w-full rounded-xl bg-brand-orange py-3.5 px-4 font-bold text-white shadow-lg shadow-orange-500/20 hover:bg-orange-600 transition active:scale-95 text-center flex items-center justify-center gap-2"
          >
            <span>Place Order</span>
            <span>(₹{grandTotal})</span>
          </button>

          <div className="flex items-center gap-2 justify-center text-3xs font-semibold text-gray-400">
            <Shield className="h-3.5 w-3.5 text-gray-300" />
            <span>Secure Transactions Encrypted</span>
          </div>
        </section>

      </div>

    </div>
  );
};
export default Checkout;
