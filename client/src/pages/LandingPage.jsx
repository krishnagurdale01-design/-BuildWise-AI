import React, { useContext, useState, useEffect } from 'react';
import { BookingContext } from '../context/BookingContext';
import { Sparkles, Calendar, ArrowRight, Star, ChevronLeft, ChevronRight, Waves, ShieldCheck, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const getTestimonials = (lang) => [
  {
    name: 'Lady Penelope Sterling',
    role: lang === 'HI' ? 'वीआईपी प्लैटिनम सदस्य' : 'VIP Platinum Member',
    review: lang === 'HI' 
      ? 'आतिथ्य का एक उत्कृष्ट नमूना। एआई कंसीयर्ज ने एक मिनट से भी कम समय में हमारे यॉट ट्रांसफर की व्यवस्था की और मिशेलिन-स्टार टेबल बुक की। रॉयल पेंटहाउस के दृश्य अद्भुत हैं।'
      : 'An absolute masterpiece of hospitality. The AI Concierge arranged our yacht transfers and booked our Michelin-starred table in under a minute. The Royal Penthouse views are completely unmatched.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150'
  },
  {
    name: 'Sir Charles Audley',
    role: lang === 'HI' ? 'रॉयल सर्कल सदस्य' : 'Royal Circle Member',
    review: lang === 'HI'
      ? 'एकांत, विलासिता और तकनीक का सही मिश्रण। उद्यान विला एक शांत अभयारण्य हैं। एआई चैट के माध्यम से एरोमाथेरेपी तकिए और निजी बटलर सेवा का अनुरोध करना बहुत आसान था।'
      : 'Seclusion, luxury, and technology blended perfectly. The garden villas are a quiet sanctuary. Requesting aromatherapy pillows and private beachside butler service through the AI chat worked flawlessly.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150'
  },
  {
    name: 'Clara Delacroix',
    role: lang === 'HI' ? 'कुलीन यात्री' : 'Elite Voyager',
    review: lang === 'HI'
      ? 'ऑरेलिया रॉयल स्पा उपचार उत्कृष्ट था। समर्पित एआई सहायक होने से हमें बिना किसी प्रतीक्षा के विवरणों का समन्वय करने में मदद मिली। यह पांच सितारा सेवा का स्वर्ण मानक है।'
      : 'The Aurelia Royal Spa treatment was transcendent. Having a dedicated AI assistant allowed us to coordinate details without wait times. It is the gold standard for five-star service.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150'
  }
];

export default function LandingPage() {
  const { setActivePage, language, t } = useContext(BookingContext);
  const [testiIndex, setTestiIndex] = useState(0);
  const testimonials = getTestimonials(language);

  useEffect(() => {
    const timer = setInterval(() => {
      setTestiIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const handlePrevTesti = () => {
    setTestiIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNextTesti = () => {
    setTestiIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <div className="relative overflow-hidden">
      {/* Decorative Glow Spots */}
      <div className="glow-spot top-[10%] left-[-10%] w-[500px] h-[500px] bg-gold/10" />
      <div className="glow-spot bottom-[20%] right-[-10%] w-[600px] h-[600px] bg-primary/10" />

      {/* Hero Section */}
      <section className="relative mx-auto max-w-7xl px-6 pt-12 md:pt-24 pb-20 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="space-y-6 max-w-4xl"
        >
          {/* VIP Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/5 px-4 py-1.5 backdrop-blur-sm">
            <Sparkles className="h-4 w-4 text-gold" />
            <span className="font-sans text-[10px] md:text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              {t('vipBadge')}
            </span>
          </div>

          {/* Premium Headline */}
          <h1 className="font-serif text-3xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl leading-tight">
            {t('heroTitle1')} <br />
            <span className="gold-gradient-text gold-glow">{t('heroTitle2')}</span>
          </h1>

          {/* Description */}
          <p className="mx-auto max-w-2xl font-sans text-xs md:text-sm leading-relaxed text-gray-300">
            {t('heroDesc')}
          </p>

          {/* CTA Buttons */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            {/* AI Booking */}
            <button
              onClick={() => setActivePage('chat')}
              className="w-full sm:w-auto rounded-full bg-gradient-to-r from-gold-dark via-gold to-gold-light px-8 py-4 font-sans text-xs font-bold uppercase tracking-wider text-navy-dark hover:brightness-110 active:scale-[0.98] transition-all shadow-[0_4px_30px_rgba(212,175,55,0.25)] flex items-center justify-center gap-2"
            >
              <Sparkles className="h-4 w-4" />
              {t('ctaAI')}
            </button>

            {/* Room Explorer */}
            <button
              onClick={() => setActivePage('rooms')}
              className="w-full sm:w-auto rounded-full border border-white/10 bg-white/5 hover:border-gold hover:text-white px-8 py-4 font-sans text-xs font-bold uppercase tracking-wider text-gray-300 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            >
              <span>{t('ctaRooms')}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </motion.div>

        {/* Hero Luxury Image Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mt-16 relative w-full max-w-5xl rounded-2xl border border-white/10 overflow-hidden shadow-2xl"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
          <img
            src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1500" // Premium resort pool lobby
            alt="Aurelia Palace Sanctuary"
            className="w-full h-[350px] md:h-[500px] object-cover hover:scale-105 transition-transform duration-10000"
          />
        </motion.div>
      </section>

      {/* Stats Counter Section */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {[
            { value: '4.98 ★', label: t('statsRating') },
            { value: '180 m²', label: t('statsSize') },
            { value: '24/7', label: t('statsButler') },
            { value: '100%', label: t('statsDispatch') }
          ].map((stat, i) => (
            <div key={i} className="glass-panel p-6 rounded-2xl text-center">
              <p className="font-serif text-2xl md:text-3xl font-bold text-gold gold-glow">{stat.value}</p>
              <p className="font-sans text-[8px] md:text-[9px] text-gray-400 uppercase tracking-widest mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Amenities Teaser Section */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-white">
              {t('signaturePillars')}
            </h2>
            <p className="font-sans text-xs md:text-sm text-gray-400 mt-2 max-w-xl">
              {t('pillarsDesc')}
            </p>
          </div>
          <button
            onClick={() => setActivePage('amenities')}
            className="flex items-center gap-2 text-gold font-sans text-[10px] uppercase font-semibold tracking-wider hover:underline"
          >
            <span>{t('viewAllPillars')}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {[
            {
              title: language === 'HI' ? 'ऑरेलिया रॉयल स्पा' : 'Aurelia Royal Spa',
              desc: language === 'HI' ? 'वैश्विक विशेषज्ञों द्वारा संचालित अरोमाथेरेपी, हॉट स्टोन मसाज और गोल्ड-लीफ फेशियल।' : 'Serenity lounge, hot stone massages, and gold-leaf facials curated by global experts.',
              img: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800'
            },
            {
              title: language === 'HI' ? 'मिशेलिन स्टार डाइनिंग' : 'Michelin Star Dining',
              desc: language === 'HI' ? 'मुख्य शेफ एलेक्सिस डी वालोइस द्वारा तैयार बढ़िया भोजन, उत्तम वाइन के साथ परोसा गया।' : 'Sensory gastronomy curated by Head Chef Alexis de Valois, paired with vintage wines.',
              img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=800'
            },
            {
              title: language === 'HI' ? 'वीआईपी ड्राइवर और हेलीपैड' : 'VIP Chauffeur & Heli-pad',
              desc: language === 'HI' ? 'रोल्स रॉयस फैंटम एयरपोर्ट ट्रांसफर या एआई के माध्यम से हेलीपैड लैंडिंग व्यवस्था।' : 'Rolls Royce Phantom airport transfers or helipad land-approvals scheduled via AI.',
              img: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=800'
            }
          ].map((item, index) => (
            <div
              key={index}
              onClick={() => setActivePage('amenities')}
              className="glass-panel group overflow-hidden rounded-2xl cursor-pointer"
            >
              <div className="h-56 overflow-hidden relative">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-navy-dark/30 group-hover:bg-transparent transition-all" />
              </div>
              <div className="p-6 space-y-2">
                <h3 className="font-serif text-base md:text-lg font-bold text-white group-hover:text-gold transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="font-sans text-[11px] text-gray-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="mx-auto max-w-7xl px-6 py-12 bg-navy-dark/20 rounded-3xl border border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gold/5 via-transparent to-primary/5 pointer-events-none" />
        <div className="text-center mb-12">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-white">{t('legacyTitle')}</h2>
          <p className="font-sans text-[9px] uppercase tracking-[0.3em] text-gold mt-2">{t('legacySub')}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: t('legacyTitle1'),
              desc: t('legacyDesc1')
            },
            {
              title: t('legacyTitle2'),
              desc: t('legacyDesc2')
            },
            {
              title: t('legacyTitle3'),
              desc: t('legacyDesc3')
            }
          ].map((item, i) => (
            <div key={i} className="glass-panel p-8 rounded-2xl border border-gold/10 space-y-4">
              <div className="h-10 w-10 rounded-full bg-gold/10 flex items-center justify-center text-gold font-bold font-sans text-xs">
                {i + 1}
              </div>
              <h3 className="font-serif text-base md:text-lg font-bold text-white">{item.title}</h3>
              <p className="font-sans text-[11px] text-gray-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Carousel Section */}
      <section className="mx-auto max-w-5xl px-6 py-24 text-center relative">
        <h2 className="font-serif text-xl md:text-2xl font-bold text-white mb-12">
          {t('testimonialTitle')}
        </h2>

        <div className="relative min-h-[220px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={testiIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="space-y-6 max-w-3xl"
            >
              {/* Stars */}
              <div className="flex justify-center gap-1">
                {[...Array(testimonials[testiIndex].rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                ))}
              </div>

              {/* Review Text */}
              <p className="font-serif text-base md:text-lg italic text-gray-200 leading-relaxed px-4">
                "{testimonials[testiIndex].review}"
              </p>

              {/* Profile */}
              <div className="flex items-center justify-center gap-3">
                <img
                  src={testimonials[testiIndex].avatar}
                  alt={testimonials[testiIndex].name}
                  className="w-12 h-12 rounded-full border border-gold/40 object-cover"
                />
                <div className="text-left">
                  <p className="font-sans text-xs font-semibold text-white">
                    {testimonials[testiIndex].name}
                  </p>
                  <p className="font-sans text-[8px] md:text-[9px] text-gold tracking-widest uppercase mt-0.5">
                    {testimonials[testiIndex].role}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel buttons */}
        <div className="mt-8 flex justify-center gap-4">
          <button
            onClick={handlePrevTesti}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 hover:border-gold text-gray-400 hover:text-white"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={handleNextTesti}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 hover:border-gold text-gray-400 hover:text-white"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </section>

      {/* AI Invitation CTA */}
      <section className="mx-auto max-w-7xl px-6 pb-12">
        <div className="relative overflow-hidden rounded-3xl border border-gold/30 bg-gradient-to-r from-navy-dark/90 via-navy-light/40 to-navy-dark/95 p-8 md:p-12 text-center flex flex-col items-center">
          <div className="absolute inset-0 bg-gradient-to-r from-gold/5 via-transparent to-transparent pointer-events-none" />
          <Sparkles className="h-10 w-10 text-gold mb-6 animate-bounce" />
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-white max-w-xl leading-tight">
            {t('readyTitle')}
          </h2>
          <p className="font-sans text-xs md:text-sm text-gray-300 mt-3 max-w-lg leading-relaxed">
            {t('readyDesc')}
          </p>
          <button
            onClick={() => setActivePage('chat')}
            className="mt-8 rounded-full bg-gradient-to-r from-gold-dark via-gold to-gold-light px-8 py-3.5 font-sans text-xs font-bold uppercase tracking-wider text-navy-dark hover:brightness-110 active:scale-[0.98] transition-all flex items-center gap-2"
          >
            <Sparkles className="h-4 w-4" />
            {t('engageAI')}
          </button>
        </div>
      </section>
    </div>
  );
}
