import React, { useContext } from 'react';
import { BookingContext } from '../context/BookingContext';
import { amenitiesData } from '../data/hotelData';
import { Waves, Sparkles, Dumbbell, UtensilsCrossed, Briefcase, Wifi, Car, Plane, Clock, MapPin, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

// Mapping strings to Lucide icon components
const iconMap = {
  Waves: Waves,
  Sparkles: Sparkles,
  Dumbbell: Dumbbell,
  UtensilsCrossed: UtensilsCrossed,
  Briefcase: Briefcase,
  Wifi: Wifi,
  Car: Car,
  Plane: Plane,
};

const getTranslatedAmenity = (amenity, lang) => {
  if (lang !== 'HI') return amenity;
  
  const hiTranslations = {
    'amenity-pool': {
      name: 'इन्फिनिटी पूल और केबाना',
      location: 'वेस्ट विंग, टेरेस लेवल',
      description: 'समुद्र की ओर देखने वाला एक गर्म खारे पानी का इन्फिनिटी पूल, जिसके किनारे कबाना बने हैं जहां कॉकटेल और फल परोसे जाते हैं।'
    },
    'amenity-spa': {
      name: 'ऑरेलिया रॉयल स्पा',
      location: 'ईस्ट विंग, ग्राउंड लेवल',
      description: 'अरोमाथेरेपी, गोल्ड-लीफ फेशियल, हॉट स्टोन मसाज, स्टीम सौना और संवेदी जल पथों के साथ शांति का एक नखलिस्तान।'
    },
    'amenity-gym': {
      name: 'अभिजात वर्ग एथलेटिक क्लब',
      location: 'वेस्ट विंग, फर्स्ट फ्लोर',
      description: 'अत्याधुनिक टेक्नोजिम मशीनों, पेलोटन बाइक, व्यक्तिगत प्रशिक्षकों और कोल्ड-प्रेस्ड जूस बार से सुसज्जित जिम।'
    },
    'amenity-restaurant': {
      name: 'ल स्टार मिशेलिन रेस्टोरेंट',
      location: 'टावर ए, शीर्ष मंजिल',
      description: 'मुख्य शेफ द्वारा तैयार बढ़िया भोजन, जो उत्तम जैविक तत्वों और विश्व स्तरीय वाइन के साथ परोसा जाता है (केवल रात का भोजन)।'
    },
    'amenity-conference': {
      name: 'इंपीरियल शिखर बैठक हॉल',
      location: 'सेंट्रल ब्लॉक, सेकेंड फ्लोर',
      description: 'सटीक ध्वनिकी, ग्लास प्रेजेंटेशन दीवारों और वीडियो कॉन्फ्रेंसिंग से सुसज्जित उत्कृष्ट कॉर्पोरेट बैठक स्थान।'
    },
    'amenity-wifi': {
      name: 'गीगाबिट फाइबर वाई-फाई इंटरनेट',
      location: 'रिसॉर्ट परिसर (समुद्र तट सहित)',
      description: 'पूरे रिसॉर्ट में, समुद्र तट पर और लक्जरी वाहनों में सहज कनेक्टिविटी सुनिश्चित करने वाला हाई-स्पीड वाई-फाई।'
    },
    'amenity-parking': {
      name: 'वैले और चार्जिंग ओएसिस',
      location: 'मुख्य प्रवेश द्वार',
      description: 'मेहमानों के लिए चौबीसों घंटे सुरक्षा की निगरानी में मानार्थ वैले पार्किंग और इलेक्ट्रिक वाहन सुपरचार्जर स्टेशन।'
    },
    'amenity-airport': {
      name: 'हेलीपैड और वीआईपी ड्राइवर',
      location: 'उत्तरी लॉन और ड्राइवर डिपो',
      description: 'निजी हेलीकॉप्टर हेलीपैड लैंडिंग अधिकारों, या रोल्स-रॉयस फैंटम के हमारे काफिले द्वारा हवाई अड्डे से आना-जाना।'
    }
  };

  return {
    ...amenity,
    ...(hiTranslations[amenity.id] || {})
  };
};

export default function Amenities() {
  const { setActivePage, sendMessageToAI, language, t } = useContext(BookingContext);

  const handleBookAmenity = (name) => {
    setActivePage('chat');
    // Pre-fill chat with the booking request
    setTimeout(() => {
      sendMessageToAI(
        language === 'HI' 
          ? `मैं ${name} बुक करने के बारे में विवरण चाहता हूँ` 
          : `I would like details on booking the ${name}`
      );
    }, 4000);
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 font-sans relative">
      <div className="glow-spot top-[20%] left-[-10%] w-[500px] h-[500px] bg-gold/5" />
      <div className="glow-spot bottom-[10%] right-[-15%] w-[450px] h-[450px] bg-primary/5" />

      {/* Header */}
      <div className="mb-12 text-center md:text-left border-b border-white/5 pb-6">
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-white">
          {t('amenitiesTitle')}
        </h1>
        <p className="font-sans text-xs text-gray-400 uppercase tracking-widest mt-1">
          {t('amenitiesSub')}
        </p>
      </div>

      {/* Interactive Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {amenitiesData.map((rawAmenity) => {
          const amenity = getTranslatedAmenity(rawAmenity, language);
          const Icon = iconMap[amenity.icon] || Sparkles;
          return (
            <motion.div
              layout
              key={amenity.id}
              className="glass-panel group overflow-hidden rounded-2xl flex flex-col justify-between"
            >
              <div className="p-6 space-y-4">
                {/* Header: Icon & Category */}
                <div className="flex justify-between items-center">
                  <div className="h-10 w-10 rounded-full border border-gold/25 bg-gold/5 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-navy-dark transition-all duration-500">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-[8px] border border-white/10 bg-white/5 text-gray-400 px-2 py-0.5 rounded-full uppercase tracking-wider font-semibold">
                    {language === 'HI' ? `${amenity.category === 'Leisure' ? 'मनोरंजन' : amenity.category === 'Wellness' ? 'कल्याण' : amenity.category === 'Dining' ? 'भोजन' : amenity.category === 'Business' ? 'व्यापार' : amenity.category === 'Transport' ? 'परिवहन' : 'सुविधा'}` : amenity.category}
                  </span>
                </div>

                {/* Details */}
                <div className="space-y-2">
                  <h3 className="font-serif text-base md:text-lg font-bold text-white group-hover:text-gold transition-colors duration-300">
                    {amenity.name}
                  </h3>
                  <p className="text-xs text-gray-400 leading-relaxed font-light line-clamp-4">
                    {amenity.description}
                  </p>
                </div>
              </div>

              {/* Timing & Action Footer */}
              <div className="p-6 pt-0 space-y-4 font-sans">
                <div className="border-t border-white/5 pt-3 text-[10px] text-gray-400 space-y-1 font-sans">
                  <div className="flex items-center gap-1.5 font-sans">
                    <Clock className="h-3 w-3 text-gold" />
                    <span>{amenity.hours}</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-sans">
                    <MapPin className="h-3 w-3 text-gold" />
                    <span className="truncate">{amenity.location}</span>
                  </div>
                </div>

                <button
                  onClick={() => handleBookAmenity(amenity.name)}
                  className="w-full rounded-lg border border-gold/45 hover:bg-gold hover:text-navy-dark text-gold font-sans text-xs font-semibold py-2.5 uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-1.5 group-hover:shadow-[0_2px_15px_rgba(212,175,55,0.1)]"
                >
                  <span>{t('btnRequestAI')}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
