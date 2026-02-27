import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/home/Hero';
import { BrowseCategories } from './components/home/BrowseCategories';
import { PromoBanner } from './components/home/PromoBanner';
import { FeaturedCafes } from './components/home/FeaturedCafes';
import { BrowsePage } from './pages/BrowsePage';

function App() {
  return (
    <div className="min-h-screen bg-uet-background font-sans text-gray-900 flex flex-col">
      <Navbar />

      <main className="flex-grow flex flex-col">
        <Routes>
          <Route path="/" element={
            <>
              <Hero />
              <BrowseCategories />
              <PromoBanner />
              <FeaturedCafes />
            </>
          } />
          <Route path="/browse" element={<BrowsePage />} />
          <Route path="/dashboard" element={<BrowsePage />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
