import React, { useState, useContext } from 'react';
import { BookingContext } from '../context/BookingContext';
import { faqsData } from '../data/hotelData';
import { Sparkles, HelpCircle, Mail, Send, ChevronDown, ChevronUp, MapPin, Phone, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const getTranslatedFaqs = (lang) => {
  if (lang !== 'HI') return faqsData;
  return [
    {
      question: 'चेक-इन और चेक-आउट का समय क्या है?',
      answer: 'मानक चेक-इन दोपहर 3:00 PM बजे शुरू होता है। चेक-आउट का समय दोपहर 12:00 PM बजे तक है। यदि आपको जल्दी आगमन या देर से चेकआउट की आवश्यकता है, तो कृपया वीआईपी समायोजन के लिए दरबान डेस्क से संपर्क करें (उपलब्धता के अधीन)।'
    },
    {
      question: 'क्या आपके रेस्तरां में कोई विशेष ड्रेस कोड है?',
      answer: 'हमारे मिशेलिन-स्टार रेस्तरां, L’Étoile में "स्मार्ट एलिगेंट" ड्रेस कोड का पालन किया जाता है। सज्जनों से कॉलर वाली शर्ट और बंद जूते पहनने का अनुरोध किया जाता है। शाम 6:00 बजे के बाद स्पोर्ट्सवियर, सैंडल और समुद्र तट के कपड़े पहनने की अनुमति नहीं है।'
    },
    {
      question: 'क्या आप संपत्ति पर पालतू जानवरों की अनुमति देते हैं?',
      answer: 'हाँ, ऑरेलिया एक पालतू-अनुकूल (pet-friendly) रिसॉर्ट है। हम पालतू जानवरों के अनुकूल बिस्तर, जैविक कुत्ते के अनुकूल मेनू और पेट-सिटिंग सेवाएं प्रदान करते हैं। सफाई शुल्क लागू है और वजन की सीमा अधिकतम 15 किलोग्राम है।'
    },
    {
      question: 'मैं एयरपोर्ट पिक-अप या वीआईपी ट्रांसफर कैसे शेड्यूल करूँ?',
      answer: 'आप हमारे एआई कंसीयर्ज के माध्यम से या valet@aureliaplace.com पर ईमेल करके वाहन बुक कर सकते हैं। हमें आपकी उड़ान संख्या और आगमन के समय की जानकारी कम से कम 24 घंटे पहले आवश्यक है।'
    },
    {
      question: 'क्या मैं अपना आरक्षण रद्द या संशोधित कर सकता हूँ?',
      answer: 'लचीली बुकिंग के लिए, चेक-इन से 48 घंटे पहले तक रद्दीकरण निःशुल्क किया जा सकता है। विशेष डील या पेंटहाउस बुकिंग गैर-रिफंडेबल हो सकती है। आप अपने डैशबोर्ड पर इसकी स्थिति देख सकते हैं।'
    }
  ];
};

export default function Contact() {
  const { language, t } = useContext(BookingContext);
  const [faqOpenIndex, setFaqOpenIndex] = useState(null);
  const faqs = getTranslatedFaqs(language);
  
  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleToggleFaq = (index) => {
    setFaqOpenIndex(faqOpenIndex === index ? null : index);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setSubmitted(true);
    // Reset Form
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  // Get real-time AI summary analysis of contact form input
  const getAISummary = () => {
    if (!message) return language === 'HI' ? 'विवरण की प्रतीक्षा है...' : 'Awaiting details...';
    const text = message.toLowerCase();
    let action = language === 'HI' ? 'सामान्य परामर्श पूछताछ' : 'General Consultation Inquiry';
    let urgency = language === 'HI' ? 'सामान्य' : 'Routine';
    
    if (text.includes('urgent') || text.includes('emergency') || text.includes('immediate') || text.includes('soon') || text.includes('तुरंत') || text.includes('जल्दी')) {
      urgency = language === 'HI' ? 'वीआईपी प्राथमिकता उच्च' : 'VIP Priority High';
    }
    
    if (text.includes('cancel') || text.includes('refund') || text.includes('change') || text.includes('रद्द')) {
      action = language === 'HI' ? 'आरक्षण संशोधन कार्यवाही' : 'Reservation Modification Action';
    } else if (text.includes('valet') || text.includes('pickup') || text.includes('shuttle') || text.includes('flight') || text.includes('car') || text.includes('पिकअप') || text.includes('गाड़ी')) {
      action = language === 'HI' ? 'वीआईपी रसद परिनियोजन ड्राइवर' : 'VIP Logistics Deployment Chauffeur';
    } else if (text.includes('food') || text.includes('restaurant') || text.includes('dinner') || text.includes('menu') || text.includes('भोजन') || text.includes('खाना')) {
      action = language === 'HI' ? 'ल स्टार मिशेलिन भोजन समीक्षा' : 'L’Étoile Gastronomy Reservation Review';
    }

    return (
      <div className="space-y-2 font-sans text-xs">
        <div className="flex justify-between">
          <span className="text-gray-400">{language === 'HI' ? 'वर्गीकृत श्रेणी:' : 'Classified Stream:'}</span>
          <span className="text-gold font-semibold">{action}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-400">{language === 'HI' ? 'प्राथमिकता स्तर:' : 'Urgency Standard:'}</span>
          <span className={`font-semibold ${urgency.includes('High') || urgency.includes('उच्च') ? 'text-red-400 font-bold' : 'text-emerald-400'}`}>{urgency}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-400">{language === 'HI' ? 'दरबान डेस्क स्थिति:' : 'Concierge Desk:'}</span>
          <span className="text-white">{language === 'HI' ? 'ऑरेलिया बटलर डेस्क को सूचित किया गया' : 'Aurelia Front Desk Alerted'}</span>
        </div>
      </div>
    );
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 font-sans relative">
      <div className="glow-spot top-[10%] left-[-15%] w-[450px] h-[450px] bg-gold/5" />
      <div className="glow-spot bottom-[10%] right-[10%] w-[500px] h-[500px] bg-primary/5" />

      {/* Header */}
      <div className="mb-12 text-center md:text-left border-b border-white/5 pb-6">
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-white">
          {t('supportTitle')}
        </h1>
        <p className="font-sans text-xs text-gray-400 uppercase tracking-widest mt-1">
          {t('supportSub')}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
        {/* Left Column: Form & Map Placeholder (7 cols) */}
        <div className="lg:col-span-7 space-y-8">
          {/* AI Contact Form */}
          <div className="glass-panel p-6 rounded-2xl border border-white/5">
            <h3 className="font-serif text-lg font-bold text-white mb-6 flex items-center gap-2">
              <Mail className="h-5 w-5 text-gold" /> {t('writeFrontOffice')}
            </h3>

            {submitted ? (
              <div className="rounded-xl border border-gold/30 bg-gold/5 p-6 text-center space-y-3">
                <Sparkles className="h-8 w-8 text-gold mx-auto animate-pulse" />
                <h4 className="font-serif text-base font-bold text-white">{t('inquiryRelayed')}</h4>
                <p className="font-sans text-xs text-gray-400 max-w-xs mx-auto leading-relaxed">
                  {t('inquiryDesc')}
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-2 text-xs text-gold underline hover:text-white"
                >
                  {language === 'HI' ? 'एक और संदेश लिखें' : 'Write another message'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-2">
                      {language === 'HI' ? 'पूरा नाम' : 'Full Name'}
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Alexis de Valois"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-lg border border-white/10 bg-navy-light/40 px-4 py-2.5 text-xs text-white focus:border-gold focus:outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-2">
                      {language === 'HI' ? 'ईमेल पता' : 'Email Address'}
                    </label>
                    <input
                      type="email"
                      placeholder="e.g. alexis@valois.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-lg border border-white/10 bg-navy-light/40 px-4 py-2.5 text-xs text-white focus:border-gold focus:outline-none"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-2">
                    {t('lblSubject')}
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Early arrival arrangement request"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-navy-light/40 px-4 py-2.5 text-xs text-white focus:border-gold focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-2">
                    {t('lblDetails')}
                  </label>
                  <textarea
                    rows={4}
                    placeholder={language === 'HI' ? 'अपने अनुरोध का विवरण प्रदान करें (उदा. "मुझे फ्लाइट संख्या LH432 के लिए पिकअप चाहिए...")' : 'Provide details of your request. (e.g. "I need to schedule a valet pickup for flight LH432...")'}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-navy-light/40 px-4 py-2.5 text-xs text-white placeholder-gray-500 focus:border-gold focus:outline-none resize-none"
                    required
                  />
                </div>

                {/* AI Review Sub-panel */}
                <div className="rounded-lg bg-navy-light/20 border border-gold/15 p-4 space-y-2">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-gold" />
                    <span className="text-[10px] font-bold text-white uppercase tracking-widest font-serif">
                      {t('aiAnalysis')}
                    </span>
                  </div>
                  {getAISummary()}
                </div>

                <button
                  type="submit"
                  className="w-full rounded-lg bg-gradient-to-r from-gold-dark via-gold to-gold-light py-3 font-sans text-xs font-bold uppercase tracking-widest text-navy-dark hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                >
                  <Send className="h-3.5 w-3.5" /> {t('btnDispatch')}
                </button>
              </form>
            )}
          </div>

          {/* Luxury Location Map */}
          <div className="glass-panel p-6 rounded-2xl border border-white/5 space-y-4">
            <h4 className="font-serif text-sm font-bold text-white flex items-center gap-2">
              <MapPin className="h-4.5 w-4.5 text-gold" /> {t('resortCoords')}
            </h4>
            <div className="relative h-60 rounded-xl overflow-hidden border border-white/10 bg-[#0c1220] flex items-center justify-center">
              <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent pointer-events-none" />
              
              {/* Radar Circle */}
              <div className="absolute h-32 w-32 rounded-full border border-gold/20 flex items-center justify-center animate-ping pointer-events-none" />
              <div className="absolute h-16 w-16 rounded-full border border-gold/40 bg-gold/5 flex items-center justify-center pointer-events-none" />

              <div className="relative text-center space-y-2 font-sans z-10 p-4">
                <MapPin className="h-8 w-8 text-gold mx-auto animate-bounce" />
                <p className="text-xs font-bold text-white tracking-wide">{t('brand')} {t('subBrand')}</p>
                <p className="text-[10px] text-gray-400 max-w-xs mx-auto">
                  700 Golden Sands Boulevard, Palm Peninsula, Atlantic Shorelines
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 text-[10px] text-gray-400 font-sans">
              <div className="flex items-center gap-1.5 font-sans">
                <Phone className="h-3.5 w-3.5 text-gold" />
                <span>+1 (800) AURELIA-VIP</span>
              </div>
              <div className="flex items-center gap-1.5 font-sans">
                <Shield className="h-3.5 w-3.5 text-gold" />
                <span>{language === 'HI' ? 'निजी बीच प्रवेश मार्ग' : 'Private Beach Cove Entry'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: FAQ Accordion (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-panel p-6 rounded-2xl border border-white/5 space-y-6">
            <div>
              <h3 className="font-serif text-lg font-bold text-white flex items-center gap-2">
                <HelpCircle className="h-5 w-5 text-gold" /> {t('faqTitle')}
              </h3>
              <p className="font-sans text-[10px] text-gray-400 uppercase tracking-widest mt-1">
                {t('faqSub')}
              </p>
            </div>

            {/* Accordion list */}
            <div className="space-y-4">
              {faqs.map((faq, index) => {
                const isOpen = faqOpenIndex === index;
                return (
                  <div 
                    key={index}
                    className="border-b border-white/5 pb-4 space-y-2 font-sans"
                  >
                    <button
                      onClick={() => handleToggleFaq(index)}
                      className="w-full flex justify-between items-center text-left text-xs font-medium text-white hover:text-gold transition-colors"
                    >
                      <span className="pr-4">{faq.question}</span>
                      {isOpen ? <ChevronUp className="h-4 w-4 text-gold shrink-0" /> : <ChevronDown className="h-4 w-4 text-gold shrink-0" />}
                    </button>
                    
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <p className="text-[11px] text-gray-400 leading-relaxed font-light pt-2">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
