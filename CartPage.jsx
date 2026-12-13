import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

const FREE_SHIPPING_ABOVE = 5000;
const SHIPPING_FEE = 99;
const money = (n) => '₹' + Number(n || 0).toLocaleString('en-IN');

const STYLE_IMAGES = [
  { id: 'western', title: 'Modern silhouettes', image: 'https://i.pinimg.com/736x/9a/96/69/9a9669cb43c9f0a0e6fd3c314f1d8fea.jpg', to: '/western' },
  { id: 'ethnic', title: 'Festive classics', image: 'https://i.pinimg.com/736x/7e/2c/60/7e2c60f02770552330b021cf83822baa.jpg', to: '/ethnic' },
  { id: 'accessories', title: 'Finishing touches', image: 'https://i.pinimg.com/736x/4b/20/6a/4b206ad5f9fff55f68342601fd91886d.jpg', to: '/accessories' }
];

export default function CartPage() {
  const { cart, cartCount, updateCartQty, removeFromCart, showToast } = useShop();
  const [processing, setProcessing] = useState(false);
  const checkoutRef = useRef(null);
  const headingRef = useRef(null);

  const subtotal = cart.reduce((sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 0), 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_ABOVE ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;

  function handleCheckout() {
    if (!cart.length) {
      showToast('Your cart is empty. Add an item first.');
      return;
    }
    setProcessing(true);
    new Promise((resolve) => setTimeout(() => resolve('Checkout is ready for the next step.'), 700))
      .then((msg) => showToast(msg))
      .finally(() => {
        setProcessing(false);
        checkoutRef.current && checkoutRef.current.focus();
      });
  }

  return (
    <main className="cart-page">
      <div className="cart-page__inner">
        <div className="cart-page__heading">
          <p className="cart-page__eyebrow">Your Selection</p>
          <h1 className="cart-page__title" ref={headingRef} tabIndex="-1">Shopping Cart</h1>
          <p className="cart-page__subtitle">Review the pieces you've chosen before you continue.</p>
        </div>

        <div className="cart-layout">
          <section className="cart-card" aria-labelledby="cart-items-heading">
            <div className="cart-card__header">
              <h2 id="cart-items-heading">Your Items</h2>
              <span className="cart-count-text">{cartCount} {cartCount === 1 ? 'item' : 'items'}</span>
            </div>

            {cart.length ? (
              <div className="cart-items">
                {cart.map((item) => (
                  <article className="cart-item" key={item.id}>
                    <img
                      className="cart-item__image"
                      src={item.image || STYLE_IMAGES[0].image}
                      alt={item.name}
                    />
                    <div>
                      <h3 className="cart-item__name">{item.name}</h3>
                      <p className="cart-item__price">{money(item.price)}</p>
                      <div className="cart-item__actions">
                        <div className="cart-qty" aria-label={`Quantity for ${item.name}`}>
                          <button type="button" aria-label="Decrease quantity" onClick={() => updateCartQty(item.id, -1)}>−</button>
                          <span>{item.quantity}</span>
                          <button type="button" aria-label="Increase quantity" onClick={() => updateCartQty(item.id, 1)}>+</button>
                        </div>
                        <button
                          type="button"
                          className="cart-remove"
                          onClick={() => {
                            removeFromCart(item.id);
                            headingRef.current && headingRef.current.focus();
                          }}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                    <div className="cart-item__total">{money(item.price * item.quantity)}</div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="cart-empty">
                <div className="cart-empty__icon">🛍</div>
                <h3>Your cart is empty</h3>
                <p>Add something beautiful from our collection.</p>
                <Link to="/ethnic" className="btn-gold">Continue Shopping</Link>
              </div>
            )}
          </section>

          <aside className="cart-card cart-summary" aria-labelledby="summary-heading">
            <h2 id="summary-heading">Order Summary</h2>
            <div className="cart-summary__row">
              <span>Subtotal</span>
              <span>{money(subtotal)}</span>
            </div>
            <div className="cart-summary__row">
              <span>Shipping</span>
              <span>{shipping === 0 ? 'FREE' : money(shipping)}</span>
            </div>
            <div className="cart-summary__divider" />
            <div className="cart-summary__total">
              <span>Total</span>
              <strong>{money(total)}</strong>
            </div>
            <p className="cart-summary__note">
              <strong>Free shipping</strong> on orders above {money(FREE_SHIPPING_ABOVE)}.
            </p>
            <button
              ref={checkoutRef}
              type="button"
              className="btn-gold cart-checkout-btn"
              onClick={handleCheckout}
              disabled={processing}
            >
              {processing ? 'Processing…' : 'Proceed to Checkout'}
            </button>
            <Link to="/" className="btn-outline cart-continue">Continue Shopping</Link>
          </aside>
        </div>

        <section className="react-edit" aria-labelledby="cart-edit-title">
          <div className="react-edit__head">
            <p className="react-edit__eyebrow">Complete the look</p>
            <h2 id="cart-edit-title" className="react-edit__title">Explore the ARIA Edit</h2>
          </div>
          <div className="react-edit__grid">
            {STYLE_IMAGES.map((item) => (
              <Link className="react-edit__card" to={item.to} key={item.id}>
                <img src={item.image} alt={item.title} loading="lazy" />
                <div>
                  <h3>{item.title}</h3>
                  <p>Explore collection →</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
