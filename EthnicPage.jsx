import React from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { ETHNIC_SECTIONS } from '../data/productsData';

export default function EthnicPage() {
  const [searchParams] = useSearchParams();
  const findName = (searchParams.get('find') || '').toLowerCase();

  return (
    <>
      <section className="ethnic-hero">
        <div className="ethnic-hero__overlay" />
        <div className="ethnic-hero__content">
          <p className="ethnic-hero__eyebrow">Timeless Threads</p>
          <h1 className="ethnic-hero__heading">The Ethnic Edit</h1>
          <p className="ethnic-hero__text">
            Handpicked Sarees, Lehengas, Suits — where heritage craftsmanship meets modern elegance.
          </p>
        </div>
      </section>

      {ETHNIC_SECTIONS.map((sec, i) => (
        <section className="ethnic-section" key={`${sec.title}-${i}`} aria-labelledby={sec.id || undefined}>
          <div className="ethnic-section__header">
            {sec.eyebrow && <p className="ethnic-section__eyebrow">{sec.eyebrow}</p>}
            <h2 id={sec.id || undefined} className="ethnic-section__heading">{sec.title}</h2>
          </div>

          <div className="arrivals__grid">
            {sec.items.map((item) => (
              <ProductCard
                key={`${sec.title}-${item.id}`}
                product={{ ...item, page: '/ethnic' }}
                highlighted={findName && item.name.toLowerCase() === findName}
              />
            ))}
          </div>
        </section>
      ))}

      <section className="ethnic-quote" aria-label="Brand quote">
        <div className="ethnic-quote__inner">
          <span className="ethnic-quote__mark">&#8220;</span>
          <p className="ethnic-quote__text">
            "Every fold of a lehenga holds a memory; every thread of a suit tells a tale of tradition dressed in today's light."
          </p>
          <span className="ethnic-quote__divider" />
          <p className="ethnic-quote__attribution">The ARIA Ethnic Edit</p>
        </div>
      </section>
    </>
  );
}
