import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { ACCESSORIES_PRODUCTS } from '../data/productsData';

export default function AccessoriesPage() {
  const [sort, setSort] = useState('featured');
  const [searchParams] = useSearchParams();
  const findName = (searchParams.get('find') || '').toLowerCase();

  const sorted = [...ACCESSORIES_PRODUCTS].sort((a, b) => {
    if (sort === 'price-asc') return a.price - b.price;
    if (sort === 'price-desc') return b.price - a.price;
    return 0;
  });

  return (
    <>
      <section className="page-banner page-banner--accessories">
        <div className="page-banner__inner">
          <p className="page-banner__eyebrow">Accessories</p>
          <h1 className="page-banner__heading">Accessories</h1>
          <p className="page-banner__text">The finishing details — bags, jewellery and eyewear built to outlast trends.</p>
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span aria-current="page">Accessories</span>
          </nav>
        </div>
      </section>

      <section className="arrivals shop-section" aria-labelledby="shop-heading">
        <div className="filter-bar">
          <div className="filter-bar__meta">
            <span>{sorted.length} products</span>
          </div>
          <div className="filter-bar__sort">
            <label htmlFor="acc-sort">Sort by:</label>
            <select id="acc-sort" value={sort} onChange={(e) => setSort(e.target.value)}>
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
              product={{ ...product, page: '/accessories' }}
              highlighted={findName && product.name.toLowerCase() === findName}
            />
          ))}
        </div>
      </section>

      <section className="accessories-quote" aria-label="Brand quote">
        <div className="accessories-quote__inner">
          <span className="accessories-quote__mark">"</span>
          <p className="accessories-quote__text">
            The right piece isn't an afterthought — it's the earring that catches light, the bag that finishes the story, the detail everyone remembers.
          </p>
          <span className="accessories-quote__divider" />
          <p className="accessories-quote__attribution">The ARIA Accessories Edit</p>
        </div>
      </section>
    </>
  );
}
