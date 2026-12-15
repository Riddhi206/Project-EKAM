import React from 'react';
import {
  MapPin,
  Clock,
  Instagram,
  MessageCircle,
  Navigation,
} from 'lucide-react';
import { BOUTIQUE_INFO, assetUrl } from '../data/boutiqueData';
import './VisitBoutique.css';

export default function VisitBoutique({ onOpenPlaceholderInfo }) {
  return (
    <section id="visit" className="section visit-section">
      <div className="container visit-grid">
        <div className="visit-media reveal">
          <div className="media-frame visit-frame">
            <img
              src={assetUrl('images/boutique-visit.jpg')}
              alt="Concept boutique interior corner featuring fluted teak cabinetry, travertine pedestal, and soft linen drapery"
              loading="lazy"
            />
            <span className="placeholder-tag">
              Concept Boutique Visual · Replaceable
            </span>
          </div>

          <div className="visit-map-card">
            <div className="visit-map-header">
              <span className="visit-map-label">Rajarampuri, Kolhapur</span>
              <a
                href={BOUTIQUE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="visit-map-link"
              >
                <Navigation size={13} strokeWidth={1.6} />
                <span>Open Directions</span>
              </a>
            </div>
            <div className="visit-map-embed">
              <svg
                viewBox="0 0 600 240"
                className="visit-editorial-map"
                role="img"
                aria-label="Stylised neighbourhood map of Rajarampuri, Kolhapur"
              >
                <rect width="600" height="240" fill="#F4EDE2" />
                {/* Subtle Kolhapur street grid */}
                <g stroke="#DDD1BF" strokeWidth="1">
                  <line x1="0" y1="54" x2="600" y2="54" />
                  <line x1="0" y1="112" x2="600" y2="112" />
                  <line x1="0" y1="176" x2="600" y2="176" />
                  <line x1="120" y1="0" x2="120" y2="240" />
                  <line x1="220" y1="0" x2="220" y2="240" />
                  <line x1="320" y1="0" x2="320" y2="240" />
                  <line x1="420" y1="0" x2="420" y2="240" />
                  <line x1="510" y1="0" x2="510" y2="240" />
                </g>
                {/* Main Avenue */}
                <line
                  x1="0"
                  y1="112"
                  x2="600"
                  y2="112"
                  stroke="#C9B79D"
                  strokeWidth="3.5"
                />
                <line
                  x1="320"
                  y1="0"
                  x2="320"
                  y2="240"
                  stroke="#C9B79D"
                  strokeWidth="2.5"
                />
                {/* District Labels */}
                <text
                  x="38"
                  y="42"
                  fill="#8B7D72"
                  fontSize="9.5"
                  letterSpacing="2.4"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  SHAHUPURI
                </text>
                <text
                  x="456"
                  y="198"
                  fill="#8B7D72"
                  fontSize="9.5"
                  letterSpacing="2.4"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  SYKES EXTENSION
                </text>
                <text
                  x="44"
                  y="132"
                  fill="#6E625E"
                  fontSize="10"
                  letterSpacing="2.8"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  RAJARAMPURI MAIN ROAD
                </text>
                {/* EKAM Destination Pin */}
                <circle
                  cx="320"
                  cy="112"
                  r="24"
                  fill="rgba(84, 27, 38, 0.1)"
                  stroke="#9E7E4E"
                  strokeWidth="1"
                />
                <circle cx="320" cy="112" r="7" fill="#541B26" />
                <circle cx="320" cy="112" r="2.4" fill="#FAF6EE" />
                <rect
                  x="252"
                  y="56"
                  width="136"
                  height="32"
                  fill="#FCF9F3"
                  stroke="#C5A87A"
                  strokeWidth="1"
                />
                <text
                  x="320"
                  y="76"
                  textAnchor="middle"
                  fill="#1F1718"
                  fontSize="12"
                  letterSpacing="3.5"
                  fontFamily="Cormorant Garamond, Georgia, serif"
                >
                  EKAM · एकं
                </text>
              </svg>
              <a
                href={BOUTIQUE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="visit-map-overlay-cta"
              >
                View Rajarampuri on Google Maps
              </a>
            </div>
          </div>
        </div>

        <div className="visit-details reveal">
          <span className="eyebrow">Kolhapur Destination</span>
          <h2 className="headline-editorial visit-title">
            An Experience Awaits You.
          </h2>
          <p className="visit-lead">
            {BOUTIQUE_INFO.brandName}, {BOUTIQUE_INFO.city}
          </p>

          <div className="visit-info-list">
            <div className="visit-info-row">
              <MapPin size={18} strokeWidth={1.5} className="visit-icon" />
              <div>
                <span className="visit-info-label">Boutique Address</span>
                <p className="visit-info-value">
                  {BOUTIQUE_INFO.addressPlaceholder}
                </p>
              </div>
            </div>

            <div className="visit-info-row">
              <Clock size={18} strokeWidth={1.5} className="visit-icon" />
              <div>
                <span className="visit-info-label">Boutique Hours</span>
                <p className="visit-info-value">
                  {BOUTIQUE_INFO.timingsPlaceholder}
                </p>
              </div>
            </div>
          </div>

          <div className="visit-actions">
            <a
              href={BOUTIQUE_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Visit the Boutique
            </a>

            <button
              type="button"
              className="btn btn-outline"
              onClick={() => onOpenPlaceholderInfo('whatsapp')}
            >
              <MessageCircle size={15} strokeWidth={1.5} />
              <span>WhatsApp Enquiry</span>
            </button>

            <button
              type="button"
              className="btn btn-outline"
              onClick={() => onOpenPlaceholderInfo('instagram')}
            >
              <Instagram size={15} strokeWidth={1.5} />
              <span>Instagram</span>
            </button>
          </div>

          <p className="visit-demo-note">
            Proposal Preview: Exact street address, store timings, official
            WhatsApp concierge number, and Instagram handle are marked as
            replaceable placeholders for verification by EKAM&apos;s owners.
          </p>
        </div>
      </div>
    </section>
  );
}
