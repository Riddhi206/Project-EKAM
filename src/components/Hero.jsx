import React from 'react';
import { ArrowDown } from 'lucide-react';
import { assetUrl } from '../data/boutiqueData';
import './Hero.css';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-media">
        <img
          src={assetUrl('images/hero-editorial.jpg')}
          alt="Editorial fashion model wearing a deep burgundy and antique gold silk handloom saree in a heritage sandstone courtyard"
          className="hero-image"
        />
        <div className="hero-scrim" aria-hidden="true" />
      </div>

      <div className="container hero-content">
        <div className="hero-inner">
          <span className="eyebrow eyebrow-light hero-eyebrow">
            Rajarampuri, Kolhapur · Curated Digital Concept
          </span>

          <h1 className="hero-title font-serif">
            An Art of Being Indian.
          </h1>

          <p className="hero-subtitle">
            Timeless weaves. Contemporary elegance. A celebration of every woman
            and every occasion.
          </p>

          <div className="hero-actions">
            <a href="#brand-intro" className="btn btn-ivory">
              Discover EKAM
            </a>
            <a href="#collections" className="btn btn-outline-ivory">
              Explore the Collections
            </a>
          </div>
        </div>
      </div>

      <div className="hero-bottom-bar container">
        <span className="hero-placeholder-note">
          Concept Campaign Imagery — Replaceable Editorial Placeholder
        </span>
        <a href="#brand-intro" className="hero-scroll-cue" aria-label="Scroll to brand introduction">
          <span>Scroll</span>
          <ArrowDown size={14} strokeWidth={1.5} />
        </a>
      </div>
    </section>
  );
}
