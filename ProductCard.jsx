import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';

export default function ProductCard({ product, highlighted = false }) {
  const { addToCart, toggleWishlist, wishlist } = useShop();
  const [added, setAdded] = useState(false);

  const isWishlisted = wishlist.some((i) => i.id === product.id);
  const rating = product.rating || 5;

  function handleAdd() {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1000);
  }

  return (
    <article className={`product-card${highlighted ? ' search-hit' : ''}`}>
      <div className="product-card__image-wrap">
        {product.badge && <span className="product-card__badge">{product.badge}</span>}

        <button
          type="button"
          className={`btn-wishlist${isWishlisted ? ' is-active' : ''}`}
          aria-label={`${isWishlisted ? 'Remove' : 'Add'} ${product.name} ${isWishlisted ? 'from' : 'to'} wishlist`}
          aria-pressed={isWishlisted}
          onClick={() => toggleWishlist(product)}
        >
          <svg viewBox="0 0 24 24" className="icon" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 21s-7.5-4.6-10-9.1C.5 8.4 2.3 5 5.8 5c2 0 3.4 1.1 4.2 2.4C10.8 6.1 12.2 5 14.2 5c3.5 0 5.3 3.4 3.8 6.9C19.5 16.4 12 21 12 21z" />
          </svg>
        </button>

        <img
          src={product.image}
          alt={product.alt || product.name}
          className="product-card__image"
          loading="lazy"
        />
      </div>

      <div className="product-card__info">
        <h3 className="product-card__name">{product.name}</h3>

        <p className="product-card__price">
          {product.oldPrice > 0 && (
            <span className="product-card__price--old">
              ₹{Number(product.oldPrice).toLocaleString('en-IN')}
            </span>
          )}
          ₹{Number(product.price).toLocaleString('en-IN')}
        </p>

        <div className="star-rating" aria-label={`Rated ${rating} out of 5 stars`}>
          {[1, 2, 3, 4, 5].map((star) => (
            <span key={star}>{star <= rating ? '★' : '☆'}</span>
          ))}
        </div>

        <button
          type="button"
          className={`btn-add-cart${added ? ' added' : ''}`}
          onClick={handleAdd}
          disabled={added}
        >
          {added ? 'Added ✓' : 'Add to Cart'}
        </button>
      </div>
    </article>
  );
}
