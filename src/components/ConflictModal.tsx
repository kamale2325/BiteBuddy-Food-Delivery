import React from 'react';
import { useCart } from '../context/CartContext';
import { AlertTriangle } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export const ConflictModal: React.FC = () => {
  const { showConflictModal, conflictItem, restaurantName, resolveConflict } = useCart();

  return (
    <AnimatePresence>
      {showConflictModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => resolveConflict(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl bg-white p-6 shadow-2xl"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-amber-50 text-amber-500">
                <AlertTriangle className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Replace cart items?</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-500">
                  Your cart contains dishes from <span className="font-semibold text-gray-800">"{restaurantName}"</span>.
                  Adding this item will discard your current selection and start a new cart with items from{' '}
                  <span className="font-semibold text-gray-800">"{conflictItem?.resName}"</span>.
                </p>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => resolveConflict(false)}
                className="rounded-xl border border-gray-200 px-4 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-50 active:scale-95"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => resolveConflict(true)}
                className="rounded-xl bg-brand-orange px-5 py-2 text-sm font-semibold text-white shadow-md shadow-orange-500/10 transition hover:bg-orange-600 active:scale-95"
              >
                Yes, Start Fresh
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
