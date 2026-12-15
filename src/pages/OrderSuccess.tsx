import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { CheckCircle2, ShoppingBag, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export const OrderSuccess: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Retrieve values passed during navigation
  const { orderId, grandTotal } = location.state || {
    orderId: `BITE-${Math.floor(100000 + Math.random() * 900000)}`,
    grandTotal: 350
  };

  // Simple animation configurations
  const checkmarkVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        type: 'spring' as const,
        stiffness: 260,
        damping: 20,
        delay: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring' as const,
        stiffness: 100,
        damping: 15,
        delay: 0.3
      }
    }
  };

  return (
    <div className="flex flex-col items-center justify-center py-10 md:py-20 text-center max-w-xl mx-auto">
      
      {/* 1. Checkmark Circle animation */}
      <motion.div
        variants={checkmarkVariants}
        initial="hidden"
        animate="visible"
        className="flex h-24 w-24 items-center justify-center rounded-full bg-green-50 text-green-500 shadow-lg shadow-green-500/10"
      >
        <CheckCircle2 className="h-14 w-14 fill-green-50 text-green-500" />
      </motion.div>

      {/* 2. Success text details */}
      <motion.div
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        className="mt-8 space-y-4 w-full"
      >
        <h1 className="text-xl md:text-2xl font-black text-gray-900 tracking-tight leading-tight">
          Order Placed Successfully!
        </h1>
        <p className="text-xs md:text-sm text-brand-gray max-w-md mx-auto leading-relaxed">
          Your payment was processed and your food order has been sent to the restaurant. It is currently being prepared.
        </p>

        {/* Order Receipt Details Block */}
        <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-2xs space-y-4 text-left">
          <div className="flex justify-between border-b border-gray-50 pb-3 text-xs">
            <span className="text-gray-400 font-semibold">Order ID</span>
            <span className="font-extrabold text-gray-800">{orderId}</span>
          </div>

          <div className="flex justify-between border-b border-gray-50 pb-3 text-xs">
            <span className="text-gray-400 font-semibold">Estimated Delivery Time</span>
            <span className="font-extrabold text-brand-orange">25 - 30 Mins</span>
          </div>

          <div className="flex justify-between text-xs">
            <span className="text-gray-400 font-semibold">Total Paid</span>
            <span className="font-extrabold text-gray-800">₹{grandTotal}</span>
          </div>
        </div>

        {/* Progress Tracker Animation */}
        <div className="relative pt-6">
          <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 bg-gray-200 rounded-full" />
          <motion.div
            initial={{ width: '0%' }}
            animate={{ width: '25%' }}
            transition={{ duration: 1.5, ease: 'easeOut', delay: 0.5 }}
            className="absolute left-0 top-1/2 h-1 -translate-y-1/2 bg-brand-orange rounded-full"
          />
          <div className="relative flex justify-between text-[9px] font-bold text-gray-400 uppercase tracking-wider">
            <div className="text-brand-orange">Ordered</div>
            <div>Preparing</div>
            <div>On the way</div>
            <div>Arrived</div>
          </div>
        </div>

        {/* Redirect action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-6 w-full">
          <button
            onClick={() => navigate('/profile')}
            className="flex-1 rounded-xl border border-gray-200 bg-white py-3.5 px-4 text-xs font-bold text-gray-600 hover:bg-gray-50 transition active:scale-95 text-center flex items-center justify-center gap-1.5"
          >
            <span>Track Order Details</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          
          <button
            onClick={() => navigate('/')}
            className="flex-1 rounded-xl bg-brand-orange py-3.5 px-4 text-xs font-bold text-white shadow-lg shadow-orange-500/20 hover:bg-orange-600 transition active:scale-95 text-center flex items-center justify-center gap-1.5"
          >
            <ShoppingBag className="h-4.5 w-4.5" />
            <span>Continue Cravings</span>
          </button>
        </div>
      </motion.div>

    </div>
  );
};
export default OrderSuccess;
