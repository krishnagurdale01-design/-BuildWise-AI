import React, { useState, useContext, useEffect } from 'react';
import { BookingContext } from '../context/BookingContext';
import { X, Calendar, User, Mail, CreditCard, Sparkles, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function BookingModal() {
  const { 
    bookingModalOpen, 
    setBookingModalOpen, 
    selectedRoom, 
    setSelectedRoom, 
    addBooking, 
    setActivePage,
    language,
    t
  } = useContext(BookingContext);

  if (!bookingModalOpen || !selectedRoom) return null;

  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  
  // Custom VIP services
  const [valet, setValet] = useState(false);
  const [champagne, setChampagne] = useState(false);
  const [pillowMenu, setPillowMenu] = useState('Classic Goose Down');

  // Credit Card mock states
  const [cardNumber, setCardNumber] = useState('4532 7812 9011 5422');
  const [cardHolder, setCardHolder] = useState('GUEST EXCELLENCY');
  const [cardExpiry, setCardExpiry] = useState('12/29');
  const [cardCvv, setCardCvv] = useState('777');
  
  const [error, setError] = useState('');
  const [nights, setNights] = useState(1);
  const [totalPrice, setTotalPrice] = useState(selectedRoom.price);

  useEffect(() => {
    if (checkIn && checkOut) {
      const d1 = new Date(checkIn);
      const d2 = new Date(checkOut);
      const diffTime = Math.abs(d2 - d1);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      if (diffDays > 0) {
        setNights(diffDays);
        setTotalPrice(diffDays * selectedRoom.price + (valet ? 150 : 0) + (champagne ? 90 : 0));
      } else {
        setNights(1);
        setTotalPrice(selectedRoom.price + (valet ? 150 : 0) + (champagne ? 90 : 0));
      }
    } else {
      setTotalPrice(selectedRoom.price + (valet ? 150 : 0) + (champagne ? 90 : 0));
    }
  }, [checkIn, checkOut, selectedRoom, valet, champagne]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!checkIn || !checkOut || !fullName || !email) {
      setError(language === 'HI' ? 'कृपया सभी आवश्यक फ़ील्ड भरें।' : 'Please finalize all required credentials.');
      return;
    }
    
    // Add reservation details
    addBooking({
      room: selectedRoom,
      checkIn,
      checkOut,
      guests,
      fullName,
      email,
      valet,
      champagne,
      pillowMenu,
      totalPrice,
      nights
    });

    // Reset and redirect
    setSelectedRoom(null);
    setBookingModalOpen(false);
    setActivePage('dashboard');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto px-4 py-8">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setBookingModalOpen(false)}
          className="fixed inset-0 bg-navy-dark/90 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="relative z-10 w-full max-w-4xl rounded-2xl border border-gold/30 bg-navy-dark/95 p-6 shadow-2xl md:p-8"
        >
          {/* Close button */}
          <button
            onClick={() => setBookingModalOpen(false)}
            className="absolute top-4 right-4 text-gray-400 hover:text-white"
          >
            <X className="h-6 w-6" />
          </button>

          {/* Heading */}
          <div className="mb-6 flex items-center gap-3 border-b border-white/5 pb-4">
            <Sparkles className="h-6 w-6 text-gold" />
            <div>
              <h2 className="font-serif text-2xl font-bold text-white">{t('modalTitle')}</h2>
              <p className="font-sans text-xs text-gray-400 uppercase tracking-widest mt-0.5">
                {t('modalSub')} - {selectedRoom.name}
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Left Column: Guest Info & Dates */}
            <div className="space-y-6">
              <h3 className="font-serif text-lg font-medium text-gold border-b border-primary/10 pb-2">
                {t('sectionParams')}
              </h3>

              {/* Dates */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-2">
                    {t('checkIn')}
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="w-full rounded-lg border border-white/10 bg-navy-light/40 px-4 py-2.5 font-sans text-sm text-white focus:border-gold focus:outline-none"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-2">
                    {t('checkOut')}
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="w-full rounded-lg border border-white/10 bg-navy-light/40 px-4 py-2.5 font-sans text-sm text-white focus:border-gold focus:outline-none"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Occupancy and Guests */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-2">
                    {t('guestsCount')} (Max {selectedRoom.occupancy})
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(parseInt(e.target.value))}
                    className="w-full rounded-lg border border-white/10 bg-navy-light/40 px-4 py-2.5 font-sans text-sm text-white focus:border-gold focus:outline-none"
                  >
                    {[...Array(selectedRoom.occupancy).keys()].map((n) => (
                      <option key={n + 1} value={n + 1} className="bg-navy-dark">
                        {n + 1} {language === 'HI' ? 'अतिथि' : n === 0 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-2">
                    {t('pillowMenu')}
                  </label>
                  <select
                    value={pillowMenu}
                    onChange={(e) => setPillowMenu(e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-navy-light/40 px-4 py-2.5 font-sans text-sm text-white focus:border-gold focus:outline-none"
                  >
                    <option value={language === 'HI' ? 'क्लासिक गूस डाउन' : 'Classic Goose Down'} className="bg-navy-dark">
                      {language === 'HI' ? 'क्लासिक गूस डाउन' : 'Classic Goose Down'}
                    </option>
                    <option value={language === 'HI' ? 'लैवेंडर अरोमाथेरेपी' : 'Lavender aromatherapy'} className="bg-navy-dark">
                      {language === 'HI' ? 'लैवेंडर अरोमाथेरेपी' : 'Lavender aromatherapy'}
                    </option>
                    <option value={language === 'HI' ? 'ऑर्थोपेडिक मेमोरी फोम' : 'Orthopedic memory foam'} className="bg-navy-dark">
                      {language === 'HI' ? 'ऑर्थोपेडिक मेमोरी फोम' : 'Orthopedic memory foam'}
                    </option>
                    <option value={language === 'HI' ? 'ऑर्गेनिक ऊन' : 'Hypoallergenic organic wool'} className="bg-navy-dark">
                      {language === 'HI' ? 'ऑर्गेनिक ऊन' : 'Hypoallergenic organic wool'}
                    </option>
                  </select>
                </div>
              </div>

              {/* Personal Details */}
              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-2">
                    {t('leadName')}
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="e.g. Alexis de Valois"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full rounded-lg border border-white/10 bg-navy-light/40 pl-10 pr-4 py-2.5 font-sans text-sm text-white focus:border-gold focus:outline-none"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-2">
                    {t('vipEmail')}
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <input
                      type="email"
                      placeholder="e.g. alexis@valois.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-lg border border-white/10 bg-navy-light/40 pl-10 pr-4 py-2.5 font-sans text-sm text-white focus:border-gold focus:outline-none"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* VIP Extras */}
              <div className="space-y-3 pt-2">
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  {t('enhancements')}
                </label>
                <div className="space-y-2">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={valet}
                      onChange={(e) => setValet(e.target.checked)}
                      className="h-4 w-4 rounded border-white/10 bg-navy-light text-gold focus:ring-0 focus:ring-offset-0"
                    />
                    <div className="font-sans text-xs">
                      <span className="text-white font-medium">{t('chauffeurOpt')} </span>
                      <span className="text-gold">(+$150)</span>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={champagne}
                      onChange={(e) => setChampagne(e.target.checked)}
                      className="h-4 w-4 rounded border-white/10 bg-navy-light text-gold focus:ring-0"
                    />
                    <div className="font-sans text-xs">
                      <span className="text-white font-medium">{t('champagneOpt')} </span>
                      <span className="text-gold">(+$90)</span>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            {/* Right Column: Checkout & Billing */}
            <div className="space-y-6">
              <h3 className="font-serif text-lg font-medium text-gold border-b border-primary/10 pb-2">
                {t('sectionSettlement')}
              </h3>

              {/* Gold Credit Card Visualization */}
              <div className="relative overflow-hidden rounded-xl border border-gold/40 bg-gradient-to-br from-gold-dark via-gold to-gold-light p-6 shadow-xl text-navy-dark font-sans">
                <div className="absolute top-[-20%] right-[-10%] w-32 h-32 bg-white/20 rounded-full blur-2xl pointer-events-none"></div>
                <div className="mb-8 flex justify-between items-start font-sans">
                  <div>
                    <p className="font-serif text-xs font-semibold tracking-widest uppercase">
                      {t('cardPass')}
                    </p>
                    <p className="text-[10px] opacity-75 uppercase">
                      {t('cardElite')}
                    </p>
                  </div>
                  <Sparkles className="h-6 w-6 opacity-75" />
                </div>

                <div className="mb-6 font-sans">
                  <p className="font-sans text-xl font-bold tracking-widest">
                    {cardNumber}
                  </p>
                </div>

                <div className="flex justify-between items-end font-sans">
                  <div>
                    <p className="text-[9px] uppercase tracking-wider opacity-60">{t('cardHolder')}</p>
                    <p className="text-sm font-semibold tracking-wider uppercase">
                      {cardHolder || 'GUEST EXCELLENCY'}
                    </p>
                  </div>
                  <div className="flex gap-4 font-sans">
                    <div>
                      <p className="text-[9px] uppercase tracking-wider opacity-60">{t('cardExpiry')}</p>
                      <p className="text-sm font-semibold">{cardExpiry}</p>
                    </div>
                    <div>
                      <p className="text-[9px] uppercase tracking-wider opacity-60">{t('cardCvv')}</p>
                      <p className="text-sm font-semibold">***</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Credit Card inputs */}
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-2">
                      {t('cardHolder')}
                    </label>
                    <input
                      type="text"
                      value={cardHolder}
                      onChange={(e) => setCardHolder(e.target.value.toUpperCase())}
                      className="w-full rounded-lg border border-white/10 bg-navy-light/40 px-3 py-2 font-sans text-xs text-white focus:border-gold focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-2">
                      Card Number
                    </label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full rounded-lg border border-white/10 bg-navy-light/40 px-3 py-2 font-sans text-xs text-white focus:border-gold focus:outline-none"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-2">
                      {t('cardExpiry')}
                    </label>
                    <input
                      type="text"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      placeholder="MM/YY"
                      className="w-full rounded-lg border border-white/10 bg-navy-light/40 px-3 py-2 font-sans text-xs text-white focus:border-gold focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-2">
                      {t('cardCvv')}
                    </label>
                    <input
                      type="password"
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value)}
                      maxLength={3}
                      className="w-full rounded-lg border border-white/10 bg-navy-light/40 px-3 py-2 font-sans text-xs text-white focus:border-gold focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Cost Summary Box */}
              <div className="rounded-lg bg-navy-light/35 border border-white/5 p-4 font-sans space-y-2.5">
                <div className="flex justify-between text-xs text-gray-400 font-sans">
                  <span>{t('summaryRoomCharge')} ({nights} {language === 'HI' ? 'रात' : nights === 1 ? 'night' : 'nights'})</span>
                  <span>${selectedRoom.price * nights}</span>
                </div>
                {valet && (
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>{t('summaryChauffeur')}</span>
                    <span>+$150</span>
                  </div>
                )}
                {champagne && (
                  <div className="flex justify-between text-xs text-gray-400 font-sans">
                    <span>{t('summaryChampagne')}</span>
                    <span>+$90</span>
                  </div>
                )}
                <div className="h-[1px] bg-white/5 my-2" />
                <div className="flex justify-between font-serif text-sm font-bold text-white">
                  <span className="text-gold uppercase tracking-wider font-sans text-xs">{t('totalSettlement')}</span>
                  <span>${totalPrice}</span>
                </div>
              </div>

              {error && (
                <div className="flex items-center gap-2 text-red-400 text-xs">
                  <AlertCircle className="h-4 w-4" />
                  <span>{error}</span>
                </div>
              )}

              {/* Submit button */}
              <button
                type="submit"
                className="w-full rounded-lg bg-gradient-to-r from-gold-dark via-gold to-gold-light py-3.5 font-sans text-xs md:text-sm font-bold uppercase tracking-widest text-navy-dark hover:brightness-110 active:scale-[0.98] transition-all shadow-[0_4px_20px_rgba(212,175,55,0.2)]"
              >
                {t('btnConfirmBook')}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
