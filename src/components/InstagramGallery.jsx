import React from 'react';
import { Instagram, ArrowUpRight } from 'lucide-react';
import { INSTAGRAM_GALLERY } from '../data/boutiqueData';
import './InstagramGallery.css';

export default function InstagramGallery({ onSelectImage, onOpenPlaceholderInfo }) {
  return (
    <section id="world-of-ekam" className="section instagram-section">
      <div className="container">
        <div className="ig-header reveal">
          <div className="ig-header-copy">
            <span className="eyebrow">Digital Journal</span>
            <h2 className="headline-editorial ig-title">
              Inside the World of EKAM
            </h2>
            <p className="ig-subtitle">
              Discover new arrivals, festive inspiration, beautiful drapes and
              moments from the EKAM experience.
            </p>
          </div>

          <button
            type="button"
            className="btn btn-outline ig-follow-btn"
            onClick={() => onOpenPlaceholderInfo('instagram')}
          >
            <Instagram size={16} strokeWidth={1.5} />
            <span>Follow EKAM on Instagram</span>
            <ArrowUpRight size={14} strokeWidth={1.5} />
          </button>
        </div>

        <div className="ig-mosaic reveal">
          {INSTAGRAM_GALLERY.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className={`ig-tile ig-tile-${idx + 1}`}
              onClick={() => onSelectImage(item)}
              aria-label={`View gallery frame: ${item.caption}`}
            >
              <div className="media-frame ig-frame">
                <img src={item.image} alt={item.caption} loading="lazy" />
                <div className="ig-hover-overlay">
                  <span className="ig-hover-caption">{item.caption}</span>
                </div>
              </div>
            </button>
          ))}
        </div>

        <p className="ig-footnote">
          Gallery preview uses replaceable editorial frames. Official EKAM
          Instagram feed link will be connected upon launch.
        </p>
      </div>
    </section>
  );
}
