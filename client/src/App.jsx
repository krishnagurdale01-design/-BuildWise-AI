import React, { useContext } from 'react';
import { BookingProvider, BookingContext } from './context/BookingContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import LandingPage from './pages/LandingPage';
import AIChat from './pages/AIChat';
import RoomExplorer from './pages/RoomExplorer';
import Dashboard from './pages/Dashboard';
import Amenities from './pages/Amenities';
import Contact from './pages/Contact';
import { Sparkles, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function AppContent() {
  const { activePage, setActivePage } = useContext(BookingContext);

  // Map active page to its component
  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <LandingPage key="home" />;
      case 'rooms':
        return <RoomExplorer key="rooms" />;
      case 'chat':
        return <AIChat key="chat" />;
      case 'dashboard':
        return <Dashboard key="dashboard" />;
      case 'amenities':
        return <Amenities key="amenities" />;
      case 'contact':
        return <Contact key="contact" />;
      default:
        return <LandingPage key="home" />;
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-x-hidden">
      {/* Background Decorative Blur Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-gold/5 blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-primary/5 blur-[150px] pointer-events-none z-0"></div>

      <div className="z-10 flex flex-col min-h-screen justify-between">
        {/* Navigation Bar */}
        <Navbar />

        {/* Content Wrapper */}
        <main className="flex-1 w-full relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Footer - Hidded on the full viewport AI Concierge chat panel */}
        {activePage !== 'chat' && <Footer />}

        {/* Unified Booking checkout overlay */}
        <BookingModal />

        {/* Omnipresent Floating AI Concierge Drawer Trigger */}
        {activePage !== 'chat' && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1, type: 'spring' }}
            onClick={() => setActivePage('chat')}
            className="fixed bottom-6 right-6 z-40 group flex items-center gap-2 rounded-full border border-gold/45 bg-navy-dark/90 px-4 py-3 text-gold shadow-2xl backdrop-blur-md hover:bg-gradient-to-r hover:from-gold-dark hover:to-gold hover:text-navy-dark hover:shadow-[0_4px_25px_rgba(212,175,55,0.4)] active:scale-95 transition-all duration-300 font-sans text-xs font-bold uppercase tracking-wider"
          >
            <Sparkles className="h-4 w-4 animate-bounce" />
            <span>AI Concierge</span>
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse shrink-0 ml-1" />
          </motion.button>
        )}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BookingProvider>
      <AppContent />
    </BookingProvider>
  );
}
