import React, { useContext } from 'react';
import { BookingContext } from '../context/BookingContext';
import { Sparkles, Calendar, User, Trash2, Award, ClipboardCheck, Clock, MapPin, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const translateStepLabel = (label, lang) => {
  if (lang === 'HI') {
    if (label === 'Booking Confirmed') return 'बुकिंग की पुष्टि हुई';
    if (label === 'Valet Arranged') return 'वीआईपी ड्राइवर व्यवस्था';
    if (label === 'Pre-check Check-in') return 'प्री-चेक चेक-इन';
    if (label === 'Arrival & Welcome VIP Drink') return 'आगमन और वीआईपी वेलकम ड्रिंक';
    if (label === 'Pending') return 'लंबित';
    if (label === 'Arranged') return 'व्यवस्थित';
  }
  return label;
};

export default function Dashboard() {
  const { bookings, cancelBooking, setActivePage, language, t } = useContext(BookingContext);

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 font-sans relative">
      <div className="glow-spot bottom-[10%] left-[-10%] w-[450px] h-[450px] bg-primary/5" />

      {/* Header */}
      <div className="mb-10 text-center md:text-left border-b border-white/5 pb-6">
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-white">
          {t('dashboardTitle')}
        </h1>
        <p className="font-sans text-xs text-gray-400 uppercase tracking-widest mt-1">
          {t('dashboardSub')}
        </p>
      </div>

      {/* Loyalty Card and VIP status */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        <div className="lg:col-span-2 glass-panel p-6 rounded-2xl relative overflow-hidden flex flex-col md:flex-row items-center gap-6 border-gold/20 bg-gradient-to-br from-navy-dark via-navy-light/10 to-navy-dark font-sans">
          <div className="absolute top-0 right-0 w-24 h-24 bg-gold/5 rounded-full blur-xl animate-pulse" />
          <div className="h-14 w-14 shrink-0 rounded-full bg-gold/10 border border-gold flex items-center justify-center text-gold">
            <Award className="h-7 w-7" />
          </div>
          <div className="space-y-2 text-center md:text-left flex-1 font-sans">
            <span className="text-[9px] bg-gold/10 border border-gold/30 text-gold px-2 py-0.5 rounded-full uppercase tracking-wider font-semibold font-sans">
              {t('loyaltyCircle')}
            </span>
            <h3 className="font-serif text-lg font-bold text-white mt-1">{t('loyaltyTitle')}</h3>
            <p className="text-xs text-gray-400 leading-relaxed max-w-md font-sans">
              {t('loyaltyDesc')}
            </p>
          </div>
          <div className="text-center shrink-0 border-t md:border-t-0 md:border-l border-white/5 pt-4 md:pt-0 md:pl-6">
            <p className="text-[9px] text-gray-400 uppercase tracking-widest">{t('memberId')}</p>
            <p className="font-sans text-sm font-bold text-white">AUR-8829-VIP</p>
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl flex flex-col justify-between font-sans">
          <div className="space-y-1">
            <p className="text-[9px] text-gray-400 uppercase tracking-widest">{t('resortContact')}</p>
            <h4 className="font-serif text-sm font-bold text-white">{t('frontDesk')}</h4>
          </div>
          <div className="text-xs text-gray-400 space-y-1 py-4">
            <p>Direct Dial: +1 (800) AURELIA-VIP</p>
            <p>Secure Portal: concierge@aurelia.vip</p>
          </div>
          <button
            onClick={() => setActivePage('chat')}
            className="w-full text-center py-2 bg-white/5 border border-white/10 hover:border-gold hover:bg-gold/5 rounded-lg text-[10px] font-semibold uppercase tracking-wider text-gold transition-all"
          >
            Direct Chat with Concierge
          </button>
        </div>
      </div>

      {/* Bookings Section */}
      <h2 className="font-serif text-xl font-bold text-white mb-6 flex items-center gap-2">
        <ClipboardCheck className="h-5 w-5 text-gold" /> {t('activeReserve')}
      </h2>

      {bookings.length === 0 ? (
        <div className="glass-panel p-12 text-center rounded-3xl border border-white/5 max-w-2xl mx-auto space-y-6">
          <div className="mx-auto h-12 w-12 rounded-full bg-white/5 flex items-center justify-center text-gray-400 border border-white/10">
            <Calendar className="h-5 w-5" />
          </div>
          <div className="space-y-1">
            <h3 className="font-serif text-lg font-bold text-white">{t('noActiveRetreat')}</h3>
            <p className="font-sans text-xs text-gray-400 max-w-sm mx-auto leading-relaxed">
              {t('noActiveDesc')}
            </p>
          </div>
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => setActivePage('chat')}
              className="rounded-full bg-gradient-to-r from-gold-dark to-gold px-6 py-2.5 font-sans text-xs font-bold uppercase tracking-wider text-navy-dark hover:brightness-110"
            >
              {t('btnConsultAI')}
            </button>
            <button
              onClick={() => setActivePage('rooms')}
              className="rounded-full border border-white/10 hover:border-gold px-6 py-2.5 font-sans text-xs font-bold uppercase tracking-wider text-gray-300 hover:text-white"
            >
              {t('btnExploreRooms')}
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          {bookings.map((booking) => (
            <div 
              key={booking.id}
              className="glass-panel rounded-2xl overflow-hidden border border-white/5 bg-navy-dark/40 grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Left Details block (8 cols) */}
              <div className="p-6 lg:col-span-8 flex flex-col md:flex-row gap-6">
                <img
                  src={booking.room.image}
                  alt={booking.room.name}
                  className="w-full md:w-48 h-36 object-cover rounded-xl border border-white/5 shrink-0"
                />

                <div className="space-y-4 font-sans flex-1">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-serif text-lg font-bold text-white leading-tight">
                        {booking.room.name}
                      </h3>
                      <span className="text-[8px] bg-gold/10 border border-gold/30 text-gold px-2 py-0.5 rounded-full uppercase tracking-wider font-semibold font-sans">
                        {language === 'HI' ? `${booking.room.type === 'Penthouse' ? 'पेंटहाउस' : booking.room.type === 'Suite' ? 'सुइट' : booking.room.type === 'Villa' ? 'विला' : 'डेस्कटॉप'}` : booking.room.type}
                      </span>
                    </div>
                    <div className="text-[10px] text-gray-400 flex flex-wrap gap-x-4 gap-y-1 mt-1 font-semibold font-sans">
                      <span>{t('bookingId')}: {booking.id}</span>
                      <span>Rate: ${booking.room.price}/night</span>
                      <span>Length: {booking.nights} {language === 'HI' ? 'रात' : booking.nights === 1 ? 'Night' : 'Nights'}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 border-y border-white/5 py-3 text-xs text-gray-300 font-sans">
                    <div>
                      <p className="text-[9px] text-gray-500 uppercase tracking-widest">{t('checkIn')}</p>
                      <p className="font-semibold">{new Date(booking.checkIn).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}</p>
                      <p className="text-[8px] text-gray-400 mt-0.5">{language === 'HI' ? '3:00 PM से' : 'From 3:00 PM'}</p>
                    </div>
                    <div>
                      <p className="text-[9px] text-gray-500 uppercase tracking-widest">{t('checkOut')}</p>
                      <p className="font-semibold">{new Date(booking.checkOut).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}</p>
                      <p className="text-[8px] text-gray-400 mt-0.5">{language === 'HI' ? '12:00 PM तक' : 'By 12:00 PM'}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 text-[10px] text-gray-400">
                    <span className="bg-navy-light px-2.5 py-1 rounded-full border border-white/5 font-sans">
                      {language === 'HI' ? 'मुख्य अतिथि' : 'Guest'}: {booking.fullName} ({booking.guests} {language === 'HI' ? 'मेहमान' : booking.guests === 1 ? 'Person' : 'People'})
                    </span>
                    <span className="bg-navy-light px-2.5 py-1 rounded-full border border-white/5 font-sans">
                      {t('pillowMenu').replace('Option', '')}: {booking.pillowMenu}
                    </span>
                    {booking.valet && (
                      <span className="bg-gold/10 text-gold border border-gold/30 px-2.5 py-1 rounded-full font-medium font-sans">
                        {language === 'HI' ? 'रोल्स-रॉयस वीआईपी ड्राइवर व्यवस्था' : 'Rolls-Royce Chauffeur Arranged'}
                      </span>
                    )}
                    {booking.champagne && (
                      <span className="bg-gold/10 text-gold border border-gold/30 px-2.5 py-1 rounded-full font-medium font-sans">
                        {language === 'HI' ? 'आगमन पर डोम पेरिग्नन शैंपेन' : 'Dom Pérignon VIP Welcome'}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Timeline stepper block (4 cols) */}
              <div className="p-6 lg:col-span-4 border-t lg:border-t-0 lg:border-l border-white/5 bg-navy-dark/60 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-4 font-sans">
                    <span className="text-[9px] text-gray-400 uppercase tracking-widest">{t('timelineTracker')}</span>
                    <span className="text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded-full uppercase tracking-wider font-semibold">
                      {t('guaranteed')}
                    </span>
                  </div>

                  {/* Stepper Timeline */}
                  <div className="space-y-4 font-sans text-xs">
                    {booking.timeline.map((step, idx) => (
                      <div key={idx} className="flex gap-3">
                        <div className="flex flex-col items-center">
                          <div className={`h-5 w-5 rounded-full flex items-center justify-center ${
                            step.completed 
                              ? 'bg-gold text-navy-dark' 
                              : 'bg-navy-light text-gray-500 border border-white/10'
                          }`}>
                            {step.completed ? <CheckCircle2 className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                          </div>
                          {idx < booking.timeline.length - 1 && (
                            <div className={`w-[2px] h-6 ${step.completed ? 'bg-gold/40' : 'bg-white/5'}`} />
                          )}
                        </div>
                        <div>
                          <p className={`font-semibold ${step.completed ? 'text-white' : 'text-gray-500'}`}>
                            {translateStepLabel(step.label, language)}
                          </p>
                          <p className="text-[9px] text-gray-400 font-medium">
                            {translateStepLabel(step.date, language)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex justify-between items-end border-t border-white/5 pt-4">
                  <div>
                    <p className="text-[9px] text-gray-400 uppercase tracking-widest">{language === 'HI' ? 'कुल भुगतान विवरण' : 'Settlement Summary'}</p>
                    <p className="font-sans text-base font-bold text-white">${booking.totalPrice}</p>
                  </div>
                  <button
                    onClick={() => cancelBooking(booking.id)}
                    className="flex items-center gap-1.5 text-[10px] font-semibold text-red-400 hover:text-red-300 hover:underline uppercase tracking-wider"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> {t('btnCancelStay')}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
