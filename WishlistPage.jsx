import React from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

export default function WishlistPage() {
  const { wishlist, addToCart, removeFromWishlist, clearWishlist, moveAllToCart } = useShop();

  return (
    <main className="wishlist-page">
      <div className="wishlist-page__inner">
        <div className="wishlist-page__heading">
          <p className="wishlist-page__eyebrow">Saved For Later</p>
          <h1 className="wishlist-page__title">Your Wishlist</h1>
          <p className="wishlist-page__subtitle">The pieces you love, all in one place.</p>
        </div>

        {wishlist.length > 0 ? (
          <>
            <div className="wl-toolbar">
              <span className="wl-count">{wishlist.length} {wishlist.length === 1 ? 'item' : 'items'}</span>
              <div className="wl-toolbar__actions">
                <button type="button" className="wl-btn" onClick={clearWishlist}>Clear All</button>
                <button type="button" className="wl-btn" onClick={moveAllToCart}>Move All to Cart</button>
              </div>
            </div>

            <div className="wl-grid">
              {wishlist.map((item) => {
                const targetPage = item.page && item.page.startsWith('/') ? item.page : '/western';
                return (
                  <article className="wl-card" key={item.id}>
                    <Link className="wl-card__media" to={`${targetPage}?find=${encodeURIComponent(item.name)}`}>
                      <img src={item.image} alt={item.name} loading="lazy" />
                    </Link>
                    <button
                      type="button"
                      className="wl-card__remove"
                      onClick={() => removeFromWishlist(item.id)}
                      aria-label={`Remove ${item.name}`}
                    >
                      &times;
                    </button>
                    <div className="wl-card__body">
                      <h3 className="wl-card__name">{item.name}</h3>
                      <p className="wl-card__price">₹{Number(item.price).toLocaleString('en-IN')}</p>
                      <button
                        type="button"
                        className="wl-btn wl-btn--primary"
                        onClick={() => {
                          addToCart(item);
                          removeFromWishlist(item.id);
                        }}
                      >
                        Move to Cart
                      </button>
                      <Link className="wl-card__view" to={`${targetPage}?find=${encodeURIComponent(item.name)}`}>
                        View in store
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </>
        ) : (
          <div className="wl-empty">
            <svg className="wl-empty__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
              <path d="M12 21s-7.5-4.6-10-9.1C.5 8.4 2.3 5 5.8 5c2 0 3.4 1.1 4.2 2.4C10.8 6.1 12.2 5 14.2 5c3.5 0 5.3 3.4 3.8 6.9C19.5 16.4 12 21 12 21z" />
            </svg>
            <h3>Your wishlist is empty</h3>
            <p>Tap the heart on any piece to save it here.</p>
            <Link to="/western" className="wl-btn">Start Shopping</Link>
          </div>
        )}
      </div>
    </main>
  );
}
