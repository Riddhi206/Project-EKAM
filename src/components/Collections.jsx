import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { COLLECTIONS, COLLECTION_FILTERS } from '../data/boutiqueData';
import './Collections.css';

export default function Collections({ onSelectCollection }) {
  const [activeFilter, setActiveFilter] = useState('All Weaves');

  const visibleCollections =
    activeFilter === 'All Weaves'
      ? COLLECTIONS
      : COLLECTIONS.filter((item) => item.group === activeFilter);

  return (
    <section id="collections" className="section collections-section">
      <div className="container">
        <div className="collections-header reveal">
          <div className="collections-header-left">
            <span className="eyebrow">Curated Categories</span>
            <h2 className="headline-editorial collections-title">
              The Collections
            </h2>
          </div>

          <div className="collections-header-right">
            <p className="collections-intro">
              Nine signature textile worlds — from Maharashtrian Paithani and
              heirloom Kanjivaram to luminous organzas and modern celebratory
              silhouettes.
            </p>

            <div className="collections-filters" role="tablist" aria-label="Filter collections">
              {COLLECTION_FILTERS.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === filter}
                  className={`filter-tab ${activeFilter === filter ? 'is-active' : ''}`}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="collections-grid">
          {visibleCollections.map((item, idx) => (
            <article
              key={item.id}
              className={`collection-card ${idx === 0 && activeFilter === 'All Weaves' ? 'is-featured' : ''}`}
            >
              <button
                type="button"
                className="collection-card-btn"
                onClick={() => onSelectCollection(item)}
                aria-label={`Explore ${item.name}`}
              >
                <div className="media-frame collection-media">
                  <img
                    src={item.image}
                    alt={`${item.name} — curated Indian ethnic wear editorial visual`}
                    loading="lazy"
                  />
                  <span className="collection-index">{item.index}</span>
                  <span className="placeholder-tag">Editorial Placeholder</span>
                </div>

                <div className="collection-meta">
                  <div className="collection-meta-top">
                    <span className="collection-group">{item.group}</span>
                    <span className="collection-action-icon" aria-hidden="true">
                      <ArrowUpRight size={16} strokeWidth={1.4} />
                    </span>
                  </div>

                  <h3 className="collection-name font-serif">{item.name}</h3>
                  <p className="collection-desc">{item.shortDescription}</p>
                </div>
              </button>
            </article>
          ))}
        </div>

        <p className="collections-footnote">
          Curated pieces are selected individually in-boutique. Imagery shown
          represents editorial concept placeholders for owner presentation.
        </p>
      </div>
    </section>
  );
}
