import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const { showToast } = useShop();

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      showToast('Please fill out all required fields.');
      return;
    }
    setSent(true);
    setForm({ name: '', email: '', subject: '', message: '' });
    showToast('Message sent! We will reply shortly.');
  }

  return (
    <>
      <section className="page-banner page-banner--contact">
        <div className="page-banner__inner">
          <p className="page-banner__eyebrow">Contact</p>
          <h1 className="page-banner__heading">Contact Us</h1>
          <p className="page-banner__text">Reach out for order help, styling advice, or anything else.</p>
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span aria-current="page">Contact Us</span>
          </nav>
        </div>
      </section>

      <section className="contact-section">
        <div className="contact-section__inner">
          <div className="contact-info">
            <p className="contact-info__eyebrow">Get in Touch</p>
            <h2 className="contact-info__heading">We'd Love to Hear From You</h2>
            <p className="contact-info__text">
              Questions about an order, sizing, or a styling request — our team replies within one business day.
            </p>

            <ul className="contact-info__list">
              <li>
                <span className="contact-info__label">Visit</span>
                <span>42 Ashford Lane, Chandigarh, Punjab 160001, India</span>
              </li>
              <li>
                <span className="contact-info__label">Email</span>
                <a href="mailto:hello@aria.com">hello@aria.com</a>
              </li>
              <li>
                <span className="contact-info__label">Call</span>
                <a href="tel:+911724567890">+91 172 456 7890</a>
              </li>
              <li>
                <span className="contact-info__label">Hours</span>
                <span>Mon – Sat, 10:00 AM – 7:00 PM IST</span>
              </li>
            </ul>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="contact-form__row">
              <div className="form-field">
                <label htmlFor="contact-name">Full name</label>
                <input
                  type="text"
                  id="contact-name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-field">
                <label htmlFor="contact-email">Email address</label>
                <input
                  type="email"
                  id="contact-email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>
            </div>
            <div className="form-field">
              <label htmlFor="contact-subject">Subject</label>
              <input
                type="text"
                id="contact-subject"
                placeholder="Order, sizing, styling…"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
              />
            </div>
            <div className="form-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                rows="5"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                required
              />
            </div>
            <button type="submit" className="btn-gold">Send Message</button>
            {sent && (
              <p className="contact-form__success is-visible" role="status">
                Thank you — your message has been sent. We'll be in touch shortly.
              </p>
            )}
          </form>
        </div>
      </section>
    </>
  );
}
