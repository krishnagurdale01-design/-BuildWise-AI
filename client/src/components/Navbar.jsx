import React, { useState, useContext } from 'react';
import { BookingContext } from '../context/BookingContext';
import { Menu, X, Sparkles, Calendar, MessageSquare, Compass, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const { activePage, setActivePage, bookings, language, setLanguage, t } = useContext(BookingContext);
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { id: 'home', label: t('home'), icon: Compass },
    { id: 'rooms', label: t('rooms'), icon: Calendar },
    { id: 'chat', label: t('chat'), icon: MessageSquare },
    { id: 'amenities', label: t('amenities'), icon: Sparkles },
    { id: 'contact', label: t('contact'), icon: ShieldCheck },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-primary/10 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Luxury Brand Logo */}
        <div 
          className="flex cursor-pointer items-center gap-2"
          onClick={() => setActivePage('home')}
        >
          <Sparkles className="h-6 w-6 text-gold animate-pulse-slow" />
          <span className="font-serif text-2xl font-bold tracking-[0.2em] text-white">
            {t('brand')}
          </span>
          <span className="hidden font-serif text-[9px] tracking-[0.4em] text-primary/80 sm:block sm:pt-2">
            {t('subBrand')}
          </span>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-8">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActivePage(item.id)}
                className={`relative flex items-center gap-2 font-sans text-xs font-semibold tracking-wider transition-colors duration-300 py-2 uppercase ${
                  isActive ? 'text-gold' : 'text-gray-400 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
                {isActive && (
                  <motion.div
                    layoutId="activeNavLine"
                    className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-gold-dark via-gold to-gold-light"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right side Actions */}
        <div className="hidden md:flex items-center gap-6">
          {/* Language Selector Pill */}
          <div className="flex rounded-full border border-gold/30 bg-navy-light/40 p-[2px] font-sans text-[10px]">
            <button
              onClick={() => setLanguage('EN')}
              className={`px-3 py-1 rounded-full uppercase font-bold tracking-wider transition-all duration-300 ${
                language === 'EN'
                  ? 'bg-gold text-navy-dark shadow-md'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLanguage('HI')}
              className={`px-3 py-1 rounded-full uppercase font-bold tracking-wider transition-all duration-300 ${
                language === 'HI'
                  ? 'bg-gold text-navy-dark shadow-md'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              HI
            </button>
          </div>

          {/* Dashboard Trigger with badge */}
          <button
            onClick={() => setActivePage('dashboard')}
            className={`relative flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 ${
              activePage === 'dashboard'
                ? 'border-gold text-gold bg-gold/5'
                : 'border-white/10 text-gray-300 hover:border-gold hover:text-white'
            }`}
            title={t('dashboard')}
          >
            <Calendar className="h-5 w-5" />
            {bookings.length > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-gold text-[10px] font-bold text-navy-dark border border-navy-dark animate-bounce">
                {bookings.length}
              </span>
            )}
          </button>

          {/* AI Booking Launcher */}
          <button
            onClick={() => setActivePage('chat')}
            className="group relative overflow-hidden rounded-full p-[1px] focus:outline-none focus:ring-2 focus:ring-gold/50"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-gold-dark via-gold to-gold-light transition-all duration-500 group-hover:scale-105" />
            <div className="relative flex items-center gap-2 rounded-full bg-navy-dark px-5 py-2 transition-colors duration-300 group-hover:bg-transparent">
              <Sparkles className="h-4 w-4 text-gold group-hover:text-navy-dark transition-colors duration-300" />
              <span className="font-sans text-[10px] font-bold uppercase tracking-wider text-white group-hover:text-navy-dark transition-colors duration-300">
                {t('bookWithAI')}
              </span>
            </div>
          </button>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex md:hidden items-center gap-3">
          {/* Mobile Language Toggle */}
          <button
            onClick={() => setLanguage(language === 'EN' ? 'HI' : 'EN')}
            className="rounded-full border border-gold/30 bg-gold/5 px-2.5 py-1 text-[10px] font-bold text-gold uppercase"
          >
            {language}
          </button>

          <button
            onClick={() => setActivePage('dashboard')}
            className="relative flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-gray-300"
          >
            <Calendar className="h-4 w-4" />
            {bookings.length > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-gold text-[8px] font-bold text-navy-dark">
                {bookings.length}
              </span>
            )}
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-300 hover:text-white"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="border-t border-primary/10 bg-navy-dark/95 backdrop-blur-xl md:hidden overflow-hidden"
          >
            <div className="flex flex-col gap-4 px-6 py-6">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActivePage(item.id);
                      setIsOpen(false);
                    }}
                    className={`flex items-center gap-3 py-2 text-left font-sans text-sm font-medium uppercase tracking-wider transition-colors ${
                      isActive ? 'text-gold' : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </button>
                );
              })}
              <button
                onClick={() => {
                  setActivePage('dashboard');
                  setIsOpen(false);
                }}
                className={`flex items-center gap-3 py-2 text-left font-sans text-sm font-medium uppercase tracking-wider transition-colors ${
                  activePage === 'dashboard' ? 'text-gold' : 'text-gray-400 hover:text-white'
                }`}
              >
                <Calendar className="h-4 w-4" />
                {t('dashboard')} ({bookings.length})
              </button>
              <button
                onClick={() => {
                  setActivePage('chat');
                  setIsOpen(false);
                }}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-gold-dark to-gold px-4 py-3 font-sans text-xs font-semibold uppercase tracking-widest text-navy-dark hover:brightness-110"
              >
                <Sparkles className="h-4 w-4" />
                {t('bookWithAI')}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
