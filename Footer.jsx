import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

export default function Footer() {
  const [email, setEmail] = useState('');
  const { showToast } = useShop();

  function handleSubscribe(e) {
    e.preventDefault();
    if (!email.trim()) return;
    showToast('Thank you for subscribing!');
    setEmail('');
  }

  return (
    <footer className="site-footer">
      <div className="footer__newsletter">
        <div className="footer__newsletter-inner">
          <div className="footer__newsletter-text">
            <p className="footer__eyebrow">Stay in the Loop</p>
            <h2 className="footer__newsletter-heading">Join the ARIA List</h2>
            <p className="footer__newsletter-copy">
              New arrivals, private sales, and styling notes — delivered to your inbox, nothing else.
            </p>
          </div>

          <form className="footer__newsletter-form" aria-label="Newsletter signup" onSubmit={handleSubscribe}>
            <label htmlFor="footer-email" className="visually-hidden">Email address</label>
            <input
              type="email"
              id="footer-email"
              name="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="btn-gold">Subscribe</button>
          </form>
        </div>
      </div>

      <div className="footer__main">
        <div className="footer__col footer__col--brand">
          <Link to="/" className="footer__logo">ARIA</Link>
          <p className="footer__brand-copy">
            Considered fashion for the everyday. Crafted in small runs, designed to last beyond the season.
          </p>
          <div className="footer__socials">
            <a href="#instagram" onClick={(e) => e.preventDefault()} className="social-link" aria-label="Instagram">
              <svg viewBox="0 0 24 24" className="icon" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" />
              </svg>
            </a>
            <a href="#pinterest" onClick={(e) => e.preventDefault()} className="social-link" aria-label="Pinterest">
              <svg viewBox="0 0 24 24" className="icon" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="9" />
                <path d="M9.5 19c1-3.2 1.6-5.8 2-8.2.3-1.7 2.6-2 3.4-.6.5.9.2 2.1-.3 3.4-.7 1.8.4 3.2 2.1 2.9 2-.4 3.1-2.7 3.1-5 0-3.1-2.6-5.4-5.9-5.4-4 0-6.2 2.7-6.2 5.5 0 1 .4 2.1 1 2.7" />
              </svg>
            </a>
            <a href="#facebook" onClick={(e) => e.preventDefault()} className="social-link" aria-label="Facebook">
              <svg viewBox="0 0 24 24" className="icon" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M15 8.5h-2c-.6 0-1 .4-1 1V12h3l-.4 3h-2.6v7h-3v-7H8v-3h1.6V9.2C9.6 6.9 11 5.5 13.1 5.5H15v3z" />
              </svg>
            </a>
          </div>
        </div>

        <nav className="footer__col" aria-label="Shop">
          <h3 className="footer__col-title">Shop</h3>
          <ul className="footer__links">
            <li><Link to="/western" className="footer-link">Western</Link></li>
            <li><Link to="/ethnic" className="footer-link">Ethnic</Link></li>
            <li><Link to="/accessories" className="footer-link">Accessories</Link></li>
            <li><Link to="/footwear" className="footer-link">Footwear</Link></li>
            <li><Link to="/sale" className="footer-link">Sale</Link></li>
          </ul>
        </nav>

        <nav className="footer__col" aria-label="Help">
          <h3 className="footer__col-title">Help</h3>
          <ul className="footer__links">
            <li><Link to="/contact" className="footer-link">Contact Us</Link></li>
            <li><Link to="/cart" className="footer-link">Your Cart</Link></li>
            <li><Link to="/wishlist" className="footer-link">Your Wishlist</Link></li>
            <li><Link to="/search" className="footer-link">Search</Link></li>
          </ul>
        </nav>

        <nav className="footer__col" aria-label="About">
          <h3 className="footer__col-title">About</h3>
          <ul className="footer__links">
            <li><Link to="/" className="footer-link">Our Story</Link></li>
            <li><Link to="/" className="footer-link">Sustainability</Link></li>
            <li><Link to="/contact" className="footer-link">Careers</Link></li>
            <li><Link to="/contact" className="footer-link">Press</Link></li>
          </ul>
        </nav>

        <div className="footer__col">
          <h3 className="footer__col-title">Visit</h3>
          <address className="footer__address">
            42 Ashford Lane<br />
            Chandigarh, Punjab 160001<br />
            India
          </address>
          <a href="mailto:hello@aria.com" className="footer-link footer__email">
            hello@aria.com
          </a>
        </div>
      </div>

      <div className="footer__bottom">
        <p className="footer__copyright">&copy; 2026 ARIA. All rights reserved.</p>
        <ul className="footer__legal">
          <li><a href="#privacy" onClick={(e) => e.preventDefault()} className="footer-link footer-link--small">Privacy Policy</a></li>
          <li><a href="#terms" onClick={(e) => e.preventDefault()} className="footer-link footer-link--small">Terms of Service</a></li>
          <li><a href="#cookies" onClick={(e) => e.preventDefault()} className="footer-link footer-link--small">Cookie Settings</a></li>
        </ul>
      </div>
    </footer>
  );
}
