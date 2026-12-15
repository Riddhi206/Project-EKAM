import React from 'react';
import { assetUrl } from '../data/boutiqueData';
import EkamCrest from './EkamCrest';
import './PhilosophySection.css';

export default function PhilosophySection() {
  return (
    <section id="philosophy" className="section philosophy-section">
      <div className="container philosophy-grid">
        <div className="philosophy-copy reveal">
          <span className="eyebrow eyebrow-light">Brand Philosophy</span>

          <h2 className="headline-editorial philosophy-title">
            Tradition,
            <br />
            <em>Reimagined.</em>
          </h2>

          <div className="philosophy-rule" aria-hidden="true" />

          <p className="philosophy-lead">
            India&apos;s textile traditions are a world of extraordinary beauty.
          </p>

          <p className="philosophy-body">
            At EKAM, we bring together the richness of traditional weaves and
            the beauty of contemporary expression, creating a curated experience
            for women who appreciate elegance, individuality and the art of
            dressing.
          </p>

          <div className="philosophy-signature">
            <EkamCrest size={28} className="philosophy-crest" />
            <span className="font-devanagari philosophy-deva">एकं</span>
            <span className="philosophy-meaning">
              Singular in grace. Rooted in heritage. Curated for today.
            </span>
          </div>
        </div>

        <div className="philosophy-visual reveal">
          <div className="media-frame philosophy-frame">
            <img
              src={assetUrl('images/philosophy-editorial.jpg')}
              alt="Woman in an ivory and antique gold handloom silk organza saree framed beneath a sunlit sandstone archway"
              loading="lazy"
            />
            <span className="placeholder-tag">Concept Campaign Visual</span>
          </div>
        </div>
      </div>
    </section>
  );
}
