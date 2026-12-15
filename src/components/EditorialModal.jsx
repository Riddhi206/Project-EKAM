import React, { useEffect } from 'react';
import { X, MapPin, MessageCircle, Instagram } from 'lucide-react';
import { BOUTIQUE_INFO } from '../data/boutiqueData';
import './EditorialModal.css';

export default function EditorialModal({
  modalState,
  onClose,
  onOpenPlaceholderInfo,
}) {
  useEffect(() => {
    if (!modalState) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [modalState, onClose]);

  if (!modalState) return null;

  return (
    <div
      className="editorial-modal-backdrop"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className={`editorial-modal-panel ${
          modalState.type === 'placeholder' ? 'is-compact' : ''
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close modal"
        >
          <X size={20} strokeWidth={1.5} />
        </button>

        {modalState.type === 'collection' && (
          <div className="modal-collection-grid">
            <div className="media-frame modal-collection-media">
              <img
                src={modalState.item.image}
                alt={modalState.item.name}
              />
              <span className="placeholder-tag">Concept Lookbook Visual</span>
            </div>

            <div className="modal-collection-body">
              <span className="eyebrow">
                {modalState.item.index} · {modalState.item.group}
              </span>
              <h3 className="headline-editorial modal-collection-title">
                {modalState.item.name}
              </h3>
              <p className="modal-collection-sub">
                {modalState.item.shortDescription}
              </p>

              <div className="modal-divider" />

              <p className="modal-editorial-note">
                {modalState.item.editorialNote}
              </p>

              <div className="modal-highlights">
                <span className="modal-section-label">Curated Notes</span>
                <ul>
                  {modalState.item.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>

              <div className="modal-occasions">
                <span className="modal-section-label">Ideal For</span>
                <div className="modal-occasion-tags">
                  {modalState.item.occasions.map((occ) => (
                    <span key={occ} className="modal-tag">
                      {occ}
                    </span>
                  ))}
                </div>
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => onOpenPlaceholderInfo('whatsapp', modalState.item.name)}
                >
                  <MessageCircle size={15} strokeWidth={1.5} />
                  <span>Enquire via WhatsApp</span>
                </button>
                <a
                  href="#visit"
                  className="btn btn-outline"
                  onClick={onClose}
                >
                  <MapPin size={15} strokeWidth={1.5} />
                  <span>Experience in Boutique</span>
                </a>
              </div>
            </div>
          </div>
        )}

        {modalState.type === 'instagram' && (
          <div className="modal-ig-lightbox">
            <div className="media-frame modal-ig-frame">
              <img src={modalState.item.image} alt={modalState.item.caption} />
            </div>
            <div className="modal-ig-caption-bar">
              <p>{modalState.item.caption}</p>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => onOpenPlaceholderInfo('instagram')}
              >
                <Instagram size={15} strokeWidth={1.5} />
                <span>Follow EKAM on Instagram</span>
              </button>
            </div>
          </div>
        )}

        {modalState.type === 'placeholder' && (
          <div className="modal-placeholder-box">
            <span className="eyebrow">Concept Demo Integration</span>
            <h3 className="headline-editorial modal-placeholder-title">
              {modalState.channel === 'instagram'
                ? 'Official Instagram Link'
                : 'Boutique WhatsApp Concierge'}
            </h3>
            {modalState.channel === 'instagram' ? (
              <p className="modal-placeholder-copy">
                This button will connect directly to EKAM&apos;s official
                Instagram profile once provided by the boutique owners. In this
                proposal concept, no unverified social handle has been
                invented.
              </p>
            ) : (
              <p className="modal-placeholder-copy">
                On launch, this action opens a direct WhatsApp conversation with
                EKAM&apos;s boutique team in Rajarampuri, Kolhapur
                {modalState.subject
                  ? ` regarding "${modalState.subject}"`
                  : ''}
                . Connect the official boutique WhatsApp number before publishing.
              </p>
            )}
            <div className="modal-placeholder-meta">
              <span>{BOUTIQUE_INFO.brandName} · {BOUTIQUE_INFO.city}</span>
            </div>
            <button type="button" className="btn btn-primary" onClick={onClose}>
              Return to Concept
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
