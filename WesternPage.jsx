import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { WESTERN_PRODUCTS } from '../data/productsData';

export default function WesternPage() {
  const [sort, setSort] = useState('featured');
  const [searchParams] = useSearchParams();
  const findName = (searchParams.get('find') || '').toLowerCase();

  const sorted = [...WESTERN_PRODUCTS].sort((a, b) => {
    if (sort === 'price-asc') return a.price - b.price;
    if (sort === 'price-desc') return b.price - a.price;
    return 0;
  });

  return (
    <>
      <section className="page-banner page-banner--western">
        <div className="page-banner__inner">
          <p className="page-banner__eyebrow">Western</p>
          <h1 className="page-banner__heading">Western Collection</h1>
          <p className="page-banner__text">Effortless separates and statement pieces, tailored for everyday elegance.</p>
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span aria-current="page">Western Collection</span>
          </nav>
        </div>
      </section>

      <section className="arrivals shop-section" aria-labelledby="shop-heading">
        <div className="filter-bar">
          <div className="filter-bar__meta">
            <span>{sorted.length} products</span>
          </div>
          <div className="filter-bar__sort">
            <label htmlFor="western-sort">Sort by:</label>
            <select id="western-sort" value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="arrivals__grid">
          {sorted.map((product) => (
            <ProductCard
              key={product.id}
              product={{ ...product, page: '/western' }}
              highlighted={findName && product.name.toLowerCase() === findName}
            />
          ))}
        </div>
      </section>

      <section className="western-quote" aria-label="Brand quote">
        <div className="western-quote__inner">
          <span className="western-quote__mark">&#8220;</span>
          <p className="western-quote__text">
            Confidence isn't loud — it's a well-cut silhouette, a raw hem, and knowing exactly who you are the moment you walk in.
          </p>
          <span className="western-quote__divider" />
          <p className="western-quote__attribution">The ARIA Western Edit</p>
        </div>
      </section>
    </>
  );
}
