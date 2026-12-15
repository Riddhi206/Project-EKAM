import React from 'react';
import { assetUrl } from '../data/boutiqueData';
import './ExperienceSection.css';

export default function ExperienceSection() {
  return (
    <section id="experience" className="section experience-section">
      <div className="container">
        <div className="experience-grid">
          <div className="experience-story reveal">
            <span className="eyebrow">The EKAM Experience</span>
            <h2 className="headline-editorial experience-title">
              Come for the Weaves.
              <br />
              <em>Stay for the Experience.</em>
            </h2>

            <div className="experience-copy">
              <p className="experience-lead">
                Some pieces are meant to be discovered in person.
              </p>
              <p>
                The texture of silk, the fall of a drape, the play of colour
                and the feeling of finding something that feels unmistakably
                yours.
              </p>
              <p>
                EKAM invites you to explore, experience and celebrate the art of
                dressing.
              </p>
            </div>

            <div className="experience-pill-row">
              <span className="experience-pillar">Gaddi Saree Viewing</span>
              <span className="experience-pillar">Curated Saree Alcoves</span>
              <span className="experience-pillar">Personalised Draping</span>
            </div>

            <p className="experience-demo-note">
              Note: Interior &amp; draping visuals shown here are concept
              placeholders and will be replaced with official EKAM Kolhapur
              storefront &amp; showroom photographs.
            </p>
          </div>

          <div className="experience-visuals reveal">
            <div className="experience-main-frame media-frame">
              <img
                src={assetUrl('images/boutique-experience-1.jpg')}
                alt="Minimalist luxury boutique interior concept with warm limewash walls, teak cabinetry, and silk sarees on brass rails"
                loading="lazy"
              />
              <span className="placeholder-tag">Concept Salon Visual · Replaceable</span>
            </div>

            <div className="experience-sub-row">
              <div className="experience-sub-frame media-frame">
                <img
                  src={assetUrl('images/boutique-experience-2.jpg')}
                  alt="Hands adjusting antique gold zari pallu pleats of a plum and champagne silk saree"
                  loading="lazy"
                />
                <span className="placeholder-tag">Concept Visual</span>
              </div>

              <div className="experience-sub-frame media-frame">
                <img
                  src={assetUrl('images/experience-textile-detail.jpg')}
                  alt="Close-up detail of woven silk brocade and antique gold zari border"
                  loading="lazy"
                />
                <span className="placeholder-tag">Concept Detail</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
