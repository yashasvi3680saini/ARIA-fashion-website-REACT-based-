import React from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { FOOTWEAR_SECTIONS } from '../data/productsData';

export default function FootwearPage() {
  const [searchParams] = useSearchParams();
  const findName = (searchParams.get('find') || '').toLowerCase();

  return (
    <>
      <section className="footwear-hero">
        <div className="footwear-hero__overlay" />
        <div className="footwear-hero__content">
          <p className="footwear-hero__eyebrow">Step In Style</p>
          <h1 className="footwear-hero__heading">The Footwear Edit</h1>
          <p className="footwear-hero__text">
            From statement heels to everyday sneakers — crafted comfort that carries you from morning to midnight.
          </p>
        </div>
      </section>

      {FOOTWEAR_SECTIONS.map((sec, i) => (
        <section className="footwear-section" key={`${sec.title}-${i}`} aria-labelledby={sec.id || undefined}>
          <div className="footwear-section__header">
            {sec.eyebrow && <p className="footwear-section__eyebrow">{sec.eyebrow}</p>}
            <h2 id={sec.id || undefined} className="footwear-section__heading">{sec.title}</h2>
          </div>

          <div className="arrivals__grid">
            {sec.items.map((item) => (
              <ProductCard
                key={`${sec.title}-${item.id}`}
                product={{ ...item, page: '/footwear' }}
                highlighted={findName && item.name.toLowerCase() === findName}
              />
            ))}
          </div>
        </section>
      ))}

      <section className="footwear-quote" aria-label="Brand quote">
        <div className="footwear-quote__inner">
          <span className="footwear-quote__mark">&#8220;</span>
          <p className="footwear-quote__text">
            Give a woman the right shoes, and she can conquer the world — one confident step at a time.
          </p>
          <span className="footwear-quote__divider" />
          <p className="footwear-quote__attribution">The ARIA Footwear Edit</p>
        </div>
      </section>
    </>
  );
}
