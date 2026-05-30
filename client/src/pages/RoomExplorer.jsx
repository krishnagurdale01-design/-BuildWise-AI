import React, { useState, useContext, useEffect } from 'react';
import { BookingContext } from '../context/BookingContext';
import { roomsData } from '../data/hotelData';
import { Sparkles, SlidersHorizontal, Users, DollarSign, Award, Grid3X3, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function RoomExplorer() {
  const { triggerRoomBooking, language, t } = useContext(BookingContext);

  // Filter States
  const [roomType, setRoomType] = useState('All');
  const [maxPrice, setMaxPrice] = useState(1300);
  const [minOccupancy, setMinOccupancy] = useState(1);
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [filteredRooms, setFilteredRooms] = useState(roomsData);

  // Apply filters
  useEffect(() => {
    const updated = roomsData.filter((room) => {
      if (roomType !== 'All' && room.type !== roomType) return false;
      if (room.price > maxPrice) return false;
      if (room.occupancy < minOccupancy) return false;
      if (onlyAvailable && !room.available) return false;
      return true;
    });
    setFilteredRooms(updated);
  }, [roomType, maxPrice, minOccupancy, onlyAvailable]);

  const handleResetFilters = () => {
    setRoomType('All');
    setMaxPrice(1300);
    setMinOccupancy(1);
    setOnlyAvailable(false);
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 font-sans relative">
      <div className="glow-spot top-[10%] right-[-10%] w-[400px] h-[400px] bg-gold/5" />

      {/* Header */}
      <div className="mb-10 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4 border-b border-white/5 pb-6">
        <div>
          <h1 className="font-serif text-2xl md:text-4xl font-bold text-white">
            {t('explorerTitle')}
          </h1>
          <p className="font-sans text-xs text-gray-400 uppercase tracking-widest mt-1">
            {t('explorerSub')}
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <Grid3X3 className="h-4 w-4 text-gold" />
          <span>
            {t('showingSuites')
              .replace('{n}', filteredRooms.length)
              .replace('{t}', roomsData.length)}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left Side: Filter Control Panel */}
        <aside className="glass-panel p-6 rounded-2xl h-fit space-y-6">
          <div className="flex items-center justify-between border-b border-white/5 pb-3">
            <h3 className="font-serif text-base font-bold text-white flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-gold" /> {t('filters')}
            </h3>
            <button 
              onClick={handleResetFilters}
              className="text-[10px] text-gold hover:underline uppercase font-semibold tracking-wider flex items-center gap-1"
            >
              <Trash2 className="h-3 w-3" /> {t('reset')}
            </button>
          </div>

          {/* Type Filter */}
          <div className="space-y-3">
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider">
              {t('sanctuaryType')}
            </label>
            <div className="flex flex-col gap-2">
              {['All', 'Penthouse', 'Suite', 'Villa', 'Deluxe'].map((type) => (
                <button
                  key={type}
                  onClick={() => setRoomType(type)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                    (type === roomType)
                      ? 'bg-gold/10 border border-gold/40 text-gold font-bold'
                      : 'border border-transparent text-gray-400 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {type === 'All' ? t('allAccommodations') : language === 'HI' ? `${type === 'Penthouse' ? 'पेंटहाउस' : type === 'Suite' ? 'सुइट' : type === 'Villa' ? 'विला' : 'डेस्कटॉप'}` : `${type}s`}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Slider */}
          <div className="space-y-3">
            <div className="flex justify-between text-xs font-semibold text-gray-400 uppercase tracking-wider">
              <span>{t('maxPrice')}</span>
              <span className="text-gold font-sans">${maxPrice}</span>
            </div>
            <input
              type="range"
              min="300"
              max="1500"
              step="50"
              value={maxPrice}
              onChange={(e) => setMaxPrice(parseInt(e.target.value))}
              className="w-full accent-gold bg-navy-light h-1.5 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-[9px] text-gray-500">
              <span>$300</span>
              <span>$1,500</span>
            </div>
          </div>

          {/* Occupancy Counter */}
          <div className="space-y-3">
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider">
              {t('minGuests')}
            </label>
            <div className="flex items-center justify-between rounded-lg border border-white/10 bg-navy-light/20 p-2">
              <button
                onClick={() => setMinOccupancy(Math.max(1, minOccupancy - 1))}
                className="h-7 w-7 rounded bg-navy-light flex items-center justify-center text-xs hover:text-white"
              >
                -
              </button>
              <span className="text-xs font-bold text-white flex items-center gap-1.5 font-sans">
                <Users className="h-3.5 w-3.5 text-gold" /> {minOccupancy}
              </span>
              <button
                onClick={() => setMinOccupancy(Math.min(4, minOccupancy + 1))}
                className="h-7 w-7 rounded bg-navy-light flex items-center justify-center text-xs hover:text-white"
              >
                +
              </button>
            </div>
          </div>

          {/* Available Switch */}
          <div className="flex items-center justify-between pt-2">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
              {t('availOnly')}
            </span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={onlyAvailable}
                onChange={(e) => setOnlyAvailable(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-9 h-5 bg-navy-light peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-gray-400 after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-gold peer-checked:after:bg-navy-dark peer-checked:after:border-transparent"></div>
            </label>
          </div>
        </aside>

        {/* Right Side: Rooms Grid */}
        <div className="lg:col-span-3">
          <AnimatePresence mode="wait">
            {filteredRooms.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="glass-panel p-12 text-center rounded-2xl border border-white/5 space-y-4"
              >
                <div className="mx-auto h-12 w-12 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                  <Sparkles className="h-6 w-6" />
                </div>
                <h3 className="font-serif text-lg font-bold text-white">{t('noSuitesFound')}</h3>
                <p className="font-sans text-xs text-gray-400 max-w-sm mx-auto leading-relaxed">
                  {t('noSuitesDesc')}
                </p>
                <button
                  onClick={handleResetFilters}
                  className="rounded-full bg-gradient-to-r from-gold-dark to-gold px-6 py-2.5 font-sans text-xs font-bold uppercase tracking-wider text-navy-dark hover:brightness-110"
                >
                  {t('btnResetFilters')}
                </button>
              </motion.div>
            ) : (
              <motion.div
                layout
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                {filteredRooms.map((room) => (
                  <motion.div
                    layout
                    key={room.id}
                    className="glass-panel overflow-hidden rounded-2xl flex flex-col group"
                  >
                    {/* Image Area */}
                    <div className="h-60 overflow-hidden relative">
                      <img
                        src={room.image}
                        alt={room.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/60 via-transparent to-transparent" />
                      <span className="absolute top-4 left-4 rounded-full bg-navy-dark/80 border border-gold/30 px-3 py-1 text-[8px] font-semibold uppercase tracking-widest text-gold backdrop-blur-sm">
                        {language === 'HI' ? 'हस्ताक्षर अनुभव' : room.tag}
                      </span>
                      <span className="absolute bottom-4 right-4 text-xs font-serif font-bold text-white flex items-center gap-1 drop-shadow-md">
                        ★ {room.rating} <span className="text-[10px] text-gray-300 font-sans">({room.reviews})</span>
                      </span>
                    </div>

                    {/* Details */}
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4 font-sans">
                      <div className="space-y-2">
                        <div className="flex justify-between items-start">
                          <h3 className="font-serif text-lg md:text-xl font-bold text-white leading-tight">
                            {room.name}
                          </h3>
                          <span className="text-[9px] font-bold text-gold uppercase tracking-widest shrink-0 pl-3">
                            {language === 'HI' ? `${room.type === 'Penthouse' ? 'पेंटहाउस' : room.type === 'Suite' ? 'सुइट' : room.type === 'Villa' ? 'विला' : 'डेस्कटॉप'}` : room.type}
                          </span>
                        </div>
                        <p className="text-xs text-gray-400 leading-relaxed font-light line-clamp-3">
                          {language === 'HI' && room.id === 'room-penthouse' ? 'शीर्ष मंजिल पर स्थित, यह सुंदर दृश्य, निजी पूल, २४ घंटे बटलर सेवा और विशेष लिफ्ट प्रदान करता है।' : 
                           language === 'HI' && room.id === 'room-presidential' ? 'आधुनिक डिज़ाइन के साथ क्लासिक स्पर्श। संगमरमर के बाथरूम में जकूज़ी और वीआईपी लाउंज तक पहुंच शामिल है।' :
                           language === 'HI' && room.id === 'room-oasis' ? 'उद्यानों के बीच स्थित शांत विला। निजी बगीचा, आउटडोर शावर और छोटा पूल शामिल है।' :
                           language === 'HI' && room.id === 'room-deluxe' ? 'उद्यानों के नज़ारे पेश करने वाली खिड़कियों और एक शानदार लेखिका वैनिटी के साथ सुंदर कमरा।' : room.description}
                        </p>
                      </div>

                      {/* Specs */}
                      <div className="grid grid-cols-3 gap-2 border-y border-white/5 py-3 text-[10px] text-gray-400 text-center font-sans">
                        <div>
                          <p className="font-semibold text-white">{room.size}</p>
                          <p className="text-[8px] opacity-70 mt-0.5">{t('roomArea')}</p>
                        </div>
                        <div className="border-x border-white/5">
                          <p className="font-semibold text-white">{room.bed}</p>
                          <p className="text-[8px] opacity-70 mt-0.5">{t('bedSetup')}</p>
                        </div>
                        <div>
                          <p className="font-semibold text-white">{room.occupancy} {language === 'HI' ? 'मेहमान' : 'Guests'}</p>
                          <p className="text-[8px] opacity-70 mt-0.5">{t('capacity')}</p>
                        </div>
                      </div>

                      {/* Bottom prices & button */}
                      <div className="flex justify-between items-center pt-2">
                        <div>
                          <p className="text-[9px] text-gray-400 uppercase tracking-widest">{t('ratePerNight')}</p>
                          <p className="font-sans text-xl font-bold text-white">
                            ${room.price} <span className="text-[10px] text-gray-400 font-normal">/ {language === 'HI' ? 'रात' : 'night'}</span>
                          </p>
                        </div>
                        <button
                          onClick={() => triggerRoomBooking(room)}
                          className="rounded-full bg-gradient-to-r from-gold-dark via-gold to-gold-light px-5 py-3 text-xs font-bold uppercase tracking-wider text-navy-dark shadow-[0_2px_15px_rgba(212,175,55,0.15)] hover:brightness-110"
                        >
                          {t('btnBookSuite')}
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
