import React, { useState, useEffect } from 'react';
import { Instagram, Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS, BOUTIQUE_INFO } from '../data/boutiqueData';
import EkamCrest from './EkamCrest';
import './Navbar.css';

export default function Navbar({ onOpenPlaceholderInfo }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container nav-inner">
          <a href="#home" className="brand-mark" aria-label="EKAM Home">
            <EkamCrest size={20} className="brand-crest" />
            <span className="brand-wordmark">{BOUTIQUE_INFO.brandName}</span>
            <span className="brand-devanagari font-devanagari" aria-hidden="true">
              {BOUTIQUE_INFO.devanagari}
            </span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="nav-link">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="nav-icon-btn"
              onClick={() => onOpenPlaceholderInfo('instagram')}
              aria-label="EKAM Official Instagram"
              title="Instagram (Official link to be connected)"
            >
              <Instagram size={17} strokeWidth={1.5} />
            </button>

            <a href="#collections" className="nav-cta">
              <span>Discover the Collection</span>
              <ArrowUpRight size={14} strokeWidth={1.5} />
            </a>

            <button
              type="button"
              className="mobile-menu-toggle"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
            >
              <Menu size={22} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Luxury Overlay Drawer */}
      <div
        className={`mobile-drawer ${mobileOpen ? 'is-open' : ''}`}
        aria-hidden={!mobileOpen}
      >
        <div className="mobile-drawer-header">
          <a
            href="#home"
            className="brand-mark brand-mark-dark"
            onClick={handleLinkClick}
          >
            <EkamCrest size={20} className="brand-crest" />
            <span className="brand-wordmark">{BOUTIQUE_INFO.brandName}</span>
            <span className="brand-devanagari font-devanagari">
              {BOUTIQUE_INFO.devanagari}
            </span>
          </a>
          <button
            type="button"
            className="mobile-close-btn"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <X size={24} strokeWidth={1.4} />
          </button>
        </div>

        <nav className="mobile-drawer-nav" aria-label="Mobile navigation">
          {NAV_LINKS.map((link, idx) => (
            <a
              key={link.href}
              href={link.href}
              className="mobile-nav-link"
              onClick={handleLinkClick}
            >
              <span className="mobile-nav-num">0{idx + 1}</span>
              <span>{link.label}</span>
            </a>
          ))}
        </nav>

        <div className="mobile-drawer-footer">
          <a
            href="#collections"
            className="btn btn-primary mobile-cta-btn"
            onClick={handleLinkClick}
          >
            Discover the Collection
          </a>
          <div className="mobile-drawer-meta">
            <p>{BOUTIQUE_INFO.city}</p>
            <button
              type="button"
              className="mobile-ig-link"
              onClick={() => {
                setMobileOpen(false);
                onOpenPlaceholderInfo('instagram');
              }}
            >
              <Instagram size={15} strokeWidth={1.5} />
              <span>Follow EKAM on Instagram</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
