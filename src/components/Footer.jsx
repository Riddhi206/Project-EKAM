import React from 'react';
import { Instagram, MapPin, MessageCircle } from 'lucide-react';
import { NAV_LINKS, BOUTIQUE_INFO } from '../data/boutiqueData';
import EkamCrest from './EkamCrest';
import './Footer.css';

export default function Footer({ onOpenPlaceholderInfo }) {
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            <EkamCrest size={26} className="footer-crest" />
            <span className="footer-wordmark">{BOUTIQUE_INFO.brandName}</span>
            <span className="footer-deva font-devanagari">
              {BOUTIQUE_INFO.devanagari}
            </span>
          </a>
          <p className="footer-tagline font-serif">
            {BOUTIQUE_INFO.tagline}
          </p>
          <p className="footer-location">
            {BOUTIQUE_INFO.city} · Opened {BOUTIQUE_INFO.openedDate}
          </p>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          <span className="footer-col-title">Navigation</span>
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="footer-link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-connect">
          <span className="footer-col-title">Connect</span>
          <div className="footer-connect-links">
            <button
              type="button"
              className="footer-action-link"
              onClick={() => onOpenPlaceholderInfo('instagram')}
            >
              <Instagram size={15} strokeWidth={1.5} />
              <span>Instagram (Official Link Pending)</span>
            </button>

            <button
              type="button"
              className="footer-action-link"
              onClick={() => onOpenPlaceholderInfo('whatsapp')}
            >
              <MessageCircle size={15} strokeWidth={1.5} />
              <span>WhatsApp Boutique Enquiry</span>
            </button>

            <a
              href={BOUTIQUE_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-action-link"
            >
              <MapPin size={15} strokeWidth={1.5} />
              <span>Rajarampuri, Kolhapur</span>
            </a>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <p className="footer-copyright">
          © 2026 EKAM. All rights reserved.
        </p>
        <p className="footer-proposal-note">
          Digital Boutique Proposal Concept · Placeholder imagery &amp; details
          ready for official brand curation.
        </p>
      </div>
    </footer>
  );
}
