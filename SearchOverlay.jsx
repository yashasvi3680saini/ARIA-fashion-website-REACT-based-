import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { ALL_PRODUCTS } from '../data/productsData';

const POPULAR = ['Suits', 'Lehengas', 'Sarees', 'Dresses', 'Heels', 'Sneakers', 'Handbags', 'Sale'];

export default function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useShop();
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (searchOpen) {
      setQuery('');
      setTimeout(() => inputRef.current && inputRef.current.focus(), 40);
    }
  }, [searchOpen]);

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape' && searchOpen) setSearchOpen(false);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [searchOpen, setSearchOpen]);

  if (!searchOpen) return null;

  const q = query.trim().toLowerCase();
  const matches = q
    ? ALL_PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.sectionLabel.toLowerCase().includes(q)
      ).slice(0, 6)
    : [];

  function handleSubmit(e) {
    e.preventDefault();
    if (!query.trim()) return;
    setSearchOpen(false);
    navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  }

  return (
    <div className="asr">
      <div className="asr__backdrop" onClick={() => setSearchOpen(false)} />
      <div className="asr__panel" role="dialog" aria-modal="true" aria-label="Search ARIA">
        <form className="asr__form" onSubmit={handleSubmit} autoComplete="off">
          <svg viewBox="0 0 24 24" className="asr__icon" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="11" cy="11" r="7" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            ref={inputRef}
            className="asr__input"
            type="search"
            placeholder="Search suits, heels, handbags…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search"
          />
          <button type="button" className="asr__close" onClick={() => setSearchOpen(false)} aria-label="Close search">
            &times;
          </button>
        </form>

        <div className="asr__list">
          {!q ? (
            <>
              <p className="asr__label">Popular searches</p>
              <div className="asr__chips">
                {POPULAR.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    className="asr__chip"
                    onClick={() => {
                      setSearchOpen(false);
                      navigate(`/search?q=${encodeURIComponent(chip)}`);
                    }}
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </>
          ) : matches.length > 0 ? (
            <>
              {matches.map((p) => (
                <Link
                  key={`${p.page}-${p.id}`}
                  className="asr__item"
                  to={`${p.page}?find=${encodeURIComponent(p.name)}`}
                  onClick={() => setSearchOpen(false)}
                >
                  <span className="asr__title">{p.name}</span>
                  <span className="asr__meta">{p.sectionLabel}</span>
                </Link>
              ))}
              <Link
                className="asr__item asr__item--all"
                to={`/search?q=${encodeURIComponent(query.trim())}`}
                onClick={() => setSearchOpen(false)}
              >
                See all results for “{query.trim()}” →
              </Link>
            </>
          ) : (
            <p className="asr__empty">
              No matches for “{query.trim()}”. Try “suits”, “heels” or “handbags”.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
