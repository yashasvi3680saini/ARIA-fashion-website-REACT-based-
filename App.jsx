import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { ShopProvider, useShop } from './context/ShopContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SearchOverlay from './components/SearchOverlay';

import HomePage from './pages/HomePage';
import WesternPage from './pages/WesternPage';
import EthnicPage from './pages/EthnicPage';
import AccessoriesPage from './pages/AccessoriesPage';
import FootwearPage from './pages/FootwearPage';
import SalePage from './pages/SalePage';
import ContactPage from './pages/ContactPage';
import CartPage from './pages/CartPage';
import WishlistPage from './pages/WishlistPage';
import SearchPage from './pages/SearchPage';
import LoginPage from './pages/LoginPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function LayoutShell() {
  const { pathname } = useLocation();
  const { toast } = useShop();
  const isLogin = pathname === '/login';

  return (
    <>
      <ScrollToTop />
      {!isLogin && <Navbar />}
      <SearchOverlay />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/western" element={<WesternPage />} />
        <Route path="/ethnic" element={<EthnicPage />} />
        <Route path="/accessories" element={<AccessoriesPage />} />
        <Route path="/footwear" element={<FootwearPage />} />
        <Route path="/sale" element={<SalePage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/login" element={<LoginPage />} />
      </Routes>
      {!isLogin && <Footer />}
      <div className={`wl-toast${toast ? ' is-visible' : ''}`} role="status">
        {toast}
      </div>
    </>
  );
}

export default function App() {
  return (
    <ShopProvider>
      <BrowserRouter>
        <LayoutShell />
      </BrowserRouter>
    </ShopProvider>
  );
}
