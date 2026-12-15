import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { CartDrawer } from '../components/CartDrawer';
import { ConflictModal } from '../components/ConflictModal';

export const MainLayout: React.FC = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50/50">
      {/* Navigation Header */}
      <Navbar onCartToggle={() => setIsCartOpen(!isCartOpen)} />

      {/* Slide-over Cart Panel */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

      {/* Multi-Restaurant Alert Modal */}
      <ConflictModal />

      {/* Main Pages Content Container */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 md:px-6 py-6 pb-16">
        <Outlet />
      </main>

      {/* Brand Footer */}
      <Footer />
    </div>
  );
};
export default MainLayout;
