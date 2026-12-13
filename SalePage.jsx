import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { SALE_PRODUCTS } from '../data/productsData';

export default function SalePage() {
  const [searchParams] = useSearchParams();
  const findName = (searchParams.get('find') || '').toLowerCase();

  return (
    <>
      <section className="hero hero--sale">
        <div className="hero__overlay" />
        <div className="hero__content">
          <p className="hero__eyebrow">Limited Time</p>
          <h1 className="hero__heading">End of Season Sale</h1>
          <p className="hero__text">
            Up to 40% off select styles, while stock lasts. Refresh your wardrobe with considered pieces at exceptional prices.
          </p>
          <a href="#shop-heading" className="btn-gold">Shop the Sale</a>
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span aria-current="page">End of Season Sale</span>
          </nav>
        </div>
      </section>

      <section className="arrivals shop-section" aria-labelledby="shop-heading" id="shop-heading">
        <div className="arrivals__grid">
          {SALE_PRODUCTS.map((product) => (
            <ProductCard
              key={product.id}
              product={{ ...product, page: '/sale' }}
              highlighted={findName && product.name.toLowerCase() === findName}
            />
          ))}
        </div>
      </section>
    </>
  );
}
