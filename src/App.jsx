import React, { useState } from 'react';
import { COLLECTIONS } from './data/boutiqueData';
import { useScrollReveal } from './hooks/useScrollReveal';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BrandIntro from './components/BrandIntro';
import Collections from './components/Collections';
import ExperienceSection from './components/ExperienceSection';
import OccasionsSection from './components/OccasionsSection';
import PhilosophySection from './components/PhilosophySection';
import InstagramGallery from './components/InstagramGallery';
import VisitBoutique from './components/VisitBoutique';
import Footer from './components/Footer';
import EditorialModal from './components/EditorialModal';

export default function App() {
  useScrollReveal();
  const [modalState, setModalState] = useState(null);

  const handleSelectCollection = (item) => {
    setModalState({ type: 'collection', item });
  };

  const handleExploreWeaveName = (weaveName) => {
    const match = COLLECTIONS.find(
      (c) => c.name.toLowerCase() === weaveName.toLowerCase()
    );
    if (match) {
      setModalState({ type: 'collection', item: match });
    }
  };

  const handleSelectInstagramImage = (item) => {
    setModalState({ type: 'instagram', item });
  };

  const handleOpenPlaceholderInfo = (channel, subject = '') => {
    setModalState({ type: 'placeholder', channel, subject });
  };

  return (
    <div className="ekam-app">
      <Navbar onOpenPlaceholderInfo={handleOpenPlaceholderInfo} />

      <main>
        <Hero />
        <BrandIntro />
        <Collections onSelectCollection={handleSelectCollection} />
        <ExperienceSection />
        <OccasionsSection onExploreWeaveName={handleExploreWeaveName} />
        <PhilosophySection />
        <InstagramGallery
          onSelectImage={handleSelectInstagramImage}
          onOpenPlaceholderInfo={handleOpenPlaceholderInfo}
        />
        <VisitBoutique onOpenPlaceholderInfo={handleOpenPlaceholderInfo} />
      </main>

      <Footer onOpenPlaceholderInfo={handleOpenPlaceholderInfo} />

      <EditorialModal
        modalState={modalState}
        onClose={() => setModalState(null)}
        onOpenPlaceholderInfo={handleOpenPlaceholderInfo}
      />
    </div>
  );
}
