import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ALL_PRODUCTS } from '../data/productsData';

const POPULAR = ['Suits', 'Lehengas', 'Sarees', 'Dresses', 'Heels', 'Sneakers', 'Handbags', 'Sale'];

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQ = searchParams.get('q') || '';
  const [input, setInput] = useState(initialQ);

  useEffect(() => {
    setInput(searchParams.get('q') || '');
  }, [searchParams]);

  const q = initialQ.trim().toLowerCase();
  const results = q
    ? ALL_PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.sectionLabel.toLowerCase().includes(q)
      )
    : [];

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = input.trim();
    if (trimmed) setSearchParams({ q: trimmed });
    else setSearchParams({});
  }

  return (
    <main className="search-page">
      <div className="search-page__inner">
        <div className="search-page__heading">
          <p className="search-page__eyebrow">Find Your Piece</p>
          <h1 className="search-page__title">Search ARIA</h1>
        </div>

        <form className="sp-form" onSubmit={handleSubmit} role="search" autoComplete="off">
          <input
            type="search"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Try “suits”, “heels”, “handbags”…"
            aria-label="Search the collection"
          />
          <button type="submit">Search</button>
        </form>

        <div className="sp-chips">
          {POPULAR.map((chip) => (
            <button
              key={chip}
              type="button"
              className="sp-chip"
              onClick={() => setSearchParams({ q: chip })}
            >
              {chip}
            </button>
          ))}
        </div>

        <p className="sp-summary" role="status">
          {!q
            ? 'Type something above, or pick a popular search.'
            : results.length
            ? `${results.length} ${results.length === 1 ? 'result' : 'results'} for “${initialQ.trim()}”`
            : `No results for “${initialQ.trim()}”`}
        </p>

        {results.length > 0 && (
          <>
            <h2 className="sp-heading">Products</h2>
            <div className="sp-products">
              {results.map((p, i) => (
                <Link
                  key={`${p.page}-${p.id}-${i}`}
                  className="sp-product"
                  to={`${p.page}?find=${encodeURIComponent(p.name)}`}
                >
                  <span className="sp-product__name">{p.name}</span>
                  <span className="sp-product__meta">{p.sectionLabel}</span>
                  <span className="sp-product__go">View →</span>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
}
