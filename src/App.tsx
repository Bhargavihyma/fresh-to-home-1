import React from 'react';
import Navigation from './components/Navigation';
import ImageSlider from './components/ImageSlider';
import ServiceTabs from './components/ServiceTabs';
import CTASection from './components/CTASection';

function App() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <section id="home">
          <ImageSlider />
        </section>
        <ServiceTabs />
        <CTASection />
      </main>
    </div>
  );
}

export default App;