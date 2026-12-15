import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { OCCASIONS } from '../data/boutiqueData';
import './OccasionsSection.css';

export default function OccasionsSection({ onExploreWeaveName }) {
  const [activeId, setActiveId] = useState(OCCASIONS[0].id);
  const activeOccasion = OCCASIONS.find((o) => o.id === activeId) || OCCASIONS[0];

  return (
    <section id="occasions" className="section occasions-section">
      <div className="container">
        <div className="occasions-header reveal">
          <span className="eyebrow">Occasion Editorial</span>
          <h2 className="headline-editorial occasions-title">
            For Every Occasion That Matters.
          </h2>
          <p className="occasions-subtitle">
            Curated dressing chapters — from wedding rituals and bridal trousseaus
            to festive evenings and effortless daily grace.
          </p>
        </div>

        <div className="occasions-stage reveal">
          <div className="occasions-list" role="tablist" aria-label="Occasions">
            {OCCASIONS.map((occasion, idx) => {
              const isActive = occasion.id === activeId;
              return (
                <button
                  key={occasion.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`occasion-tab ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveId(occasion.id)}
                >
                  <div className="occasion-tab-head">
                    <span className="occasion-num">0{idx + 1}</span>
                    <span className="occasion-name font-serif">
                      {occasion.title}
                    </span>
                    <ArrowRight
                      size={16}
                      strokeWidth={1.4}
                      className="occasion-arrow"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="occasion-tab-sub">{occasion.subtitle}</p>
                </button>
              );
            })}
          </div>

          <div className="occasion-showcase" role="tabpanel">
            <div className="media-frame occasion-media">
              <img
                key={activeOccasion.id}
                src={activeOccasion.image}
                alt={`${activeOccasion.title} — ${activeOccasion.subtitle}`}
                className="occasion-image"
              />
              <span className="placeholder-tag">Campaign Concept Visual</span>
            </div>

            <div className="occasion-detail">
              <span className="occasion-detail-kicker">
                {activeOccasion.subtitle}
              </span>
              <h3 className="occasion-detail-title font-serif">
                {activeOccasion.title}
              </h3>
              <p className="occasion-detail-copy">
                {activeOccasion.description}
              </p>

              <div className="occasion-weaves">
                <span className="occasion-weaves-label">Suggested Weaves</span>
                <div className="occasion-weave-links">
                  {activeOccasion.recommendedWeaves.map((weaveName) => (
                    <button
                      key={weaveName}
                      type="button"
                      className="occasion-weave-chip"
                      onClick={() => onExploreWeaveName(weaveName)}
                    >
                      {weaveName}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
