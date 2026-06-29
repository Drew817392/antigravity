import React, { useState, useEffect } from 'react';
import { ActiveTab } from './types';
import SecureGate from './components/SecureGate';
import Header from './components/Header';
import HomeView from './components/HomeView';
import WorkView from './components/WorkView';
import SkillsView from './components/SkillsView';
import ProjectsView from './components/ProjectsView';
import ContactView from './components/ContactView';
import Footer from './components/Footer';
import BottomNav from './components/BottomNav';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [activeTab, setActiveTab] = useState<ActiveTab>('inicio');

  // Load persistence from localStorage so reviewer doesn't get locked out on hot reload
  useEffect(() => {
    const isSavedUnlocked = localStorage.getItem('portfolio_unlocked');
    if (isSavedUnlocked === 'true') {
      setIsUnlocked(true);
    }
  }, []);

  const handleUnlock = () => {
    setIsUnlocked(true);
    localStorage.setItem('portfolio_unlocked', 'true');
  };

  const handleLogout = () => {
    setIsUnlocked(false);
    localStorage.removeItem('portfolio_unlocked');
    setActiveTab('inicio');
  };

  // Switch tabs/views
  const renderActiveView = () => {
    switch (activeTab) {
      case 'inicio':
        return <HomeView setActiveTab={setActiveTab} />;
      case 'work':
        return <WorkView />;
      case 'skills':
        return <SkillsView />;
      case 'projects':
        return <ProjectsView />;
      case 'about':
        return <ContactView />;
      default:
        return <HomeView setActiveTab={setActiveTab} />;
    }
  };

  // Scroll to top on tab changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  return (
    <AnimatePresence mode="wait">
      {!isUnlocked ? (
        <motion.div key="gate" className="w-full">
          <SecureGate onUnlock={handleUnlock} />
        </motion.div>
      ) : (
        <div key="portfolio-app" className="min-h-screen bg-background text-on-background flex flex-col justify-between selection:bg-primary-container/30">
          <div>
            {/* Header / TopAppBar */}
            <Header 
              activeTab={activeTab} 
              setActiveTab={setActiveTab} 
              onLogout={handleLogout} 
            />

            {/* Main Stage View Container */}
            <main className="max-w-7xl mx-auto px-5 md:px-16 pt-8 pb-16 relative">
              <AnimatePresence mode="wait">
                <div key={activeTab}>
                  {renderActiveView()}
                </div>
              </AnimatePresence>
            </main>
          </div>

          {/* Bottom Footer block */}
          <Footer />

          {/* Bottom Mobile Tab Bar */}
          <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
        </div>
      )}
    </AnimatePresence>
  );
}
