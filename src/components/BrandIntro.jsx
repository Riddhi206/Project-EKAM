import React from 'react';
import { BOUTIQUE_INFO, assetUrl } from '../data/boutiqueData';
import './BrandIntro.css';

export default function BrandIntro() {
  return (
    <section id="brand-intro" className="section brand-intro">
      <div className="container brand-intro-grid">
        <div className="brand-intro-media reveal">
          <div className="media-frame brand-intro-frame">
            <img
              src={assetUrl('images/brand-intro.jpg')}
              alt="Folded pure Indian handloom silk sarees in champagne ivory, plum, and antique gold zari resting on travertine stone"
              loading="lazy"
            />
            <span className="placeholder-tag">Concept Visual · Replaceable</span>
          </div>
          <p className="media-caption">
            Quiet luxury in every fold — curated textiles awaiting personal discovery.
          </p>
        </div>

        <div className="brand-intro-copy reveal">
          <span className="eyebrow">The House of EKAM</span>

          <h2 className="headline-editorial brand-intro-title">
            More Than a Drape.
            <br />
            <em>A Feeling.</em>
          </h2>

          <div className="brand-intro-divider" aria-hidden="true" />

          <p className="brand-intro-lead">
            At EKAM, every weave carries a story, every silhouette holds an
            expression, and every occasion deserves something extraordinary.
          </p>

          <p className="brand-intro-body">
            A thoughtfully curated world of sarees, ethnic ensembles and
            contemporary occasion wear — where the richness of Indian tradition
            meets the elegance of modern dressing.
          </p>

          <div className="brand-intro-meta">
            <div className="meta-item">
              <span className="meta-label">Opened</span>
              <span className="meta-value">{BOUTIQUE_INFO.openedDate}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Destination</span>
              <span className="meta-value">Rajarampuri, Kolhapur</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
