import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { HOME_ARRIVALS, REACT_EDIT_PRODUCTS, CATEGORY_CARDS } from '../data/productsData';

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const searchRef = useRef(null);

  useEffect(() => {
    let mounted = true;
    Promise.resolve(REACT_EDIT_PRODUCTS).then((data) => {
      if (mounted) setProducts(data);
    });
    return () => {
      mounted = false;
    };
  }, []);

  const visible = products.filter(
    (p) =>
      (category === 'All' || p.category === category) &&
      p.name.toLowerCase().includes(query.toLowerCase())
  );
  const categories = ['All', 'Western', 'Ethnic', 'Accessories', 'Footwear'];

  return (
    <>
      <section className="hero">
        <div className="hero__overlay" />
        <div className="hero__content">
          <p className="hero__eyebrow">Autumn / Summer</p>
          <h1 className="hero__heading">Luxury in Every Detail</h1>
          <h2 className="hero__subheading">Made for Everyday Luxury</h2>
          <p className="hero__text">
            Elevate your wardrobe with premium designs that combine effortless style, exceptional quality, and contemporary fashion.
          </p>
          <Link to="/ethnic" className="btn-gold">Shop Now</Link>
        </div>
      </section>

      <section className="category" aria-labelledby="category-heading">
        <div className="category__header">
          <p className="category__eyebrow">Curated Edit</p>
          <h2 id="category-heading" className="category__heading">Shop by Category</h2>
        </div>

        <div className="category__grid">
          {CATEGORY_CARDS.map((card) => (
            <article className="category-card" key={card.title}>
              <div className="category-card__image-wrap">
                <img src={card.image} alt={card.alt} className="category-card__image" loading="lazy" />
                <div className="category-card__overlay" />
              </div>
              <div className="category-card__info">
                <h3 className="category-card__title">{card.title}</h3>
                <Link to={card.to} className="btn-outline-gold">Explore</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="arrivals" aria-labelledby="arrivals-heading">
        <div className="arrivals__header">
          <p className="arrivals__eyebrow">Just In</p>
          <h2 id="arrivals-heading" className="arrivals__heading">New Arrivals</h2>
        </div>

        <div className="arrivals__grid">
          {HOME_ARRIVALS.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>

      <section className="react-edit" aria-labelledby="react-edit-title">
        <div className="react-edit__head">
          <p className="react-edit__eyebrow">A React-Powered Edit</p>
          <h2 id="react-edit-title" className="react-edit__title">Find Your Next Favourite</h2>
          <p>Browse the collection with instant filters.</p>
        </div>

        <div className="react-edit__tools">
          <input
            ref={searchRef}
            className="react-edit__search"
            type="search"
            placeholder="Search this edit…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search featured products"
          />
          <button
            className="btn-outline"
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('All');
              searchRef.current && searchRef.current.focus();
            }}
          >
            Reset
          </button>
        </div>

        <div className="react-edit__filters" aria-label="Filter featured products">
          {categories.map((c) => (
            <button
              type="button"
              key={c}
              className={category === c ? 'active' : ''}
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>

        {visible.length ? (
          <div className="react-edit__grid">
            {visible.map((product) => (
              <Link className="react-edit__card" to={product.to} key={product.id}>
                <img src={product.image} alt={product.name} loading="lazy" />
                <div>
                  <h3>{product.name}</h3>
                  <p>{product.price}</p>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="react-edit__empty">No pieces match your search. Try another name or category.</p>
        )}
      </section>

      <section className="featured" aria-labelledby="featured-heading">
        <div className="featured__inner">
          <div className="featured__image-wrap">
            <img
              src="https://i.pinimg.com/1200x/3f/5c/4d/3f5c4d69a9160363fc01dd2c6e07ea6a.jpg"
              alt="Model wearing summer essentials lifestyle fashion"
              className="featured__image"
              loading="lazy"
            />
          </div>

          <div className="featured__content">
            <p className="featured__eyebrow">Featured Collection</p>
            <h2 id="featured-heading" className="featured__heading">The Signature Summer Collection</h2>
            <p className="featured__text">
              Discover timeless pieces crafted with exceptional attention to detail and modern elegance. Designed to complement every occasion, our collection brings together effortless style, premium quality, and lasting sophistication.
            </p>
            <Link to="/western" className="btn-gold-outline">Explore Collection</Link>
          </div>
        </div>
      </section>
    </>
  );
}
