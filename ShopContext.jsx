import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const ShopContext = createContext(null);

const CART_KEY = 'ariaCart';
const WISHLIST_KEY = 'ariaWishlist';
const THEME_KEY = 'ariaTheme';

function readStorage(key, fallback = []) {
  try {
    const val = JSON.parse(localStorage.getItem(key) || 'null');
    return Array.isArray(val) ? val : fallback;
  } catch {
    return fallback;
  }
}

export function ShopProvider({ children }) {
  const [cart, setCart] = useState(() => readStorage(CART_KEY, []));
  const [wishlist, setWishlist] = useState(() => readStorage(WISHLIST_KEY, []));
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });
  const [toast, setToast] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {}
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {}
  }, [wishlist]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('aria-dark', theme === 'dark');
    root.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {}
  }, [theme]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const showToast = useCallback((msg) => setToast(msg), []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const addToCart = useCallback((product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, quantity: (Number(i.quantity) || 0) + 1 } : i
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: Number(product.price) || 0,
          image: product.image || '',
          quantity: 1
        }
      ];
    });
    showToast(`${product.name} added to your cart`);
  }, [showToast]);

  const updateCartQty = useCallback((id, delta) => {
    setCart((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, quantity: (Number(i.quantity) || 0) + delta } : i))
        .filter((i) => i.quantity > 0)
    );
    showToast('Cart updated');
  }, [showToast]);

  const removeFromCart = useCallback((id) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
    showToast('Item removed from cart');
  }, [showToast]);

  const toggleWishlist = useCallback((product) => {
    setWishlist((prev) => {
      const exists = prev.some((i) => i.id === product.id);
      if (exists) {
        showToast(`${product.name} removed from wishlist`);
        return prev.filter((i) => i.id !== product.id);
      }
      showToast(`${product.name} added to wishlist`);
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: Number(product.price) || 0,
          image: product.image || '',
          page: product.page || '/western'
        }
      ];
    });
  }, [showToast]);

  const removeFromWishlist = useCallback((id) => {
    setWishlist((prev) => prev.filter((i) => i.id !== id));
    showToast('Removed from wishlist');
  }, [showToast]);

  const clearWishlist = useCallback(() => {
    setWishlist([]);
    showToast('Wishlist cleared');
  }, [showToast]);

  const moveAllToCart = useCallback(() => {
    wishlist.forEach((item) => addToCart(item));
    setWishlist([]);
    showToast('All items moved to your cart');
  }, [wishlist, addToCart, showToast]);

  const cartCount = cart.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
  const wishlistCount = wishlist.length;

  return (
    <ShopContext.Provider
      value={{
        cart,
        wishlist,
        theme,
        toggleTheme,
        toast,
        showToast,
        searchOpen,
        setSearchOpen,
        addToCart,
        updateCartQty,
        removeFromCart,
        toggleWishlist,
        removeFromWishlist,
        clearWishlist,
        moveAllToCart,
        cartCount,
        wishlistCount
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error('useShop must be used inside ShopProvider');
  return ctx;
}
