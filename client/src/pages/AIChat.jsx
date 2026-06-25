import React, { useState, useContext, useRef, useEffect } from 'react';
import { BookingContext } from '../context/BookingContext';
import { Sparkles, Send, Mic, MicOff, Plus, ChevronLeft, ChevronRight, MessageSquare, Compass, Info, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const formatMessageText = (text) => {
  if (!text) return '';
  
  const lines = text.split('\n');
  let inList = false;
  let listItems = [];
  const renderedElements = [];
  
  const parseInline = (str) => {
    let html = str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/`(.*?)`/g, '<code class="bg-white/10 px-1.5 py-0.5 rounded font-mono text-gold text-xs">$1</code>');
    return html;
  };
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    
    if (line.startsWith('* ') || line.startsWith('- ')) {
      if (!inList) {
        inList = true;
        listItems = [];
      }
      listItems.push(parseInline(line.substring(2)));
      continue;
    }
    
    if (inList && !line.startsWith('* ') && !line.startsWith('- ')) {
      inList = false;
      const currentListItems = [...listItems];
      renderedElements.push(
        <ul key={`list-${i}`} className="list-disc pl-5 space-y-1.5 my-2 text-xs md:text-sm text-gray-300">
          {currentListItems.map((item, idx) => (
            <li key={idx} dangerouslySetInnerHTML={{ __html: item }} />
          ))}
        </ul>
      );
    }
    
    if (line.startsWith('### ')) {
      renderedElements.push(<h4 key={`h3-${i}`} className="text-xs md:text-sm font-bold text-gold mt-4 mb-2 font-serif animate-fade-in" dangerouslySetInnerHTML={{ __html: parseInline(line.substring(4)) }} />);
    } else if (line.startsWith('## ')) {
      renderedElements.push(<h3 key={`h2-${i}`} className="text-sm md:text-base font-bold text-gold mt-5 mb-2 font-serif animate-fade-in" dangerouslySetInnerHTML={{ __html: parseInline(line.substring(3)) }} />);
    } else if (line.startsWith('# ')) {
      renderedElements.push(<h2 key={`h1-${i}`} className="text-base md:text-lg font-bold text-gold mt-6 mb-3 font-serif animate-fade-in" dangerouslySetInnerHTML={{ __html: parseInline(line.substring(2)) }} />);
    } else if (line !== '') {
      renderedElements.push(<p key={`p-${i}`} className="mb-2 leading-relaxed animate-fade-in" dangerouslySetInnerHTML={{ __html: parseInline(line) }} />);
    }
  }
  
  if (inList) {
    const currentListItems = [...listItems];
    renderedElements.push(
      <ul key={`list-end`} className="list-disc pl-5 space-y-1.5 my-2 text-xs md:text-sm text-gray-300 animate-fade-in">
        {currentListItems.map((item, idx) => (
          <li key={idx} dangerouslySetInnerHTML={{ __html: item }} />
        ))}
      </ul>
    );
  }
  
  return renderedElements;
};

export default function AIChat() {
  const {
    chatThreads,
    activeThreadId,
    chatMessages,
    isTyping,
    sendMessageToAI,
    triggerRoomBooking,
    createNewChatThread,
    selectThread,
    language,
    t,
    isDemoMode
  } = useContext(BookingContext);

  const [inputText, setInputText] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isRecording, setIsRecording] = useState(false);
  const [waveHeights, setWaveHeights] = useState([10, 20, 10, 30, 15, 25, 10, 40, 20, 15, 10]);
  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, isTyping]);

  // Voice recording simulation animation
  useEffect(() => {
    let interval;
    if (isRecording) {
      interval = setInterval(() => {
        setWaveHeights(Array.from({ length: 11 }, () => Math.floor(Math.random() * 35) + 5));
      }, 100);
    } else {
      setWaveHeights([10, 15, 10, 12, 10, 15, 10, 12, 10, 15, 10]);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    sendMessageToAI(inputText);
    setInputText('');
  };

  const handleSuggestClick = (q) => {
    sendMessageToAI(q);
  };

  const toggleVoiceInput = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      // Fallback if Speech API is not supported in the current environment
      if (!isRecording) {
        setIsRecording(true);
        setTimeout(() => {
          setIsRecording(false);
          sendMessageToAI(
            language === 'HI'
              ? 'क्या आप मुझे अपने सबसे महंगे पेंटहाउस कमरे के विवरण और सुविधाएं दिखा सकते हैं?'
              : 'Can you show me your most expensive penthouse room details and amenities?'
          );
        }, 3500);
      } else {
        setIsRecording(false);
      }
      return;
    }

    if (!isRecording) {
      try {
        const recognition = new SpeechRecognition();
        recognition.lang = language === 'HI' ? 'hi-IN' : 'en-US'; // Set speech dialect dynamically!
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;

        recognition.onstart = () => {
          setIsRecording(true);
        };

        recognition.onresult = (event) => {
          const speechResult = event.results[0][0].transcript;
          setInputText(speechResult);
          setTimeout(() => {
            sendMessageToAI(speechResult);
            setInputText('');
          }, 1200);
        };

        recognition.onerror = (event) => {
          console.error('Speech recognition error:', event.error);
          setIsRecording(false);
        };

        recognition.onend = () => {
          setIsRecording(false);
        };

        recognition.start();
        recognitionRef.current = recognition;
      } catch (err) {
        console.error('Speech initialization failed', err);
        setIsRecording(false);
      }
    } else {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (e) {}
      }
      setIsRecording(false);
    }
  };

  const suggestChips = t('suggestChips') || [];

  return (
    <div className="relative flex h-[calc(100vh-80px)] overflow-hidden font-sans">
      {/* Decorative blurs */}
      <div className="glow-spot top-[10%] left-[20%] w-[350px] h-[350px] bg-gold/5" />
      
      {/* Left Sidebar - Chat History */}
      <AnimatePresence initial={false}>
        {sidebarOpen && (
          <motion.aside
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 280, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="hidden md:flex flex-col border-r border-white/5 bg-navy-dark/70 backdrop-blur-md z-10"
          >
            {/* Sidebar actions */}
            <div className="p-4 border-b border-white/5">
              <button
                onClick={createNewChatThread}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-gold/40 bg-gold/5 py-2.5 text-xs font-semibold uppercase tracking-widest text-gold hover:bg-gold hover:text-navy-dark transition-all duration-300"
              >
                <Plus className="h-4 w-4" />
                {t('newConversation')}
              </button>
            </div>

            {/* Threads scroll */}
            <div className="flex-1 overflow-y-auto p-3 space-y-2">
              <p className="text-[10px] uppercase font-semibold text-gray-500 tracking-widest pl-2 mb-2">
                {t('recentConsult')}
              </p>
              {chatThreads.map((thread) => {
                const isActive = thread.id === activeThreadId;
                return (
                  <button
                    key={thread.id}
                    onClick={() => selectThread(thread.id)}
                    className={`flex w-full items-center gap-3 rounded-xl p-3 text-left transition-all ${
                      isActive 
                        ? 'border border-gold/25 bg-gold/5 text-gold' 
                        : 'border border-transparent text-gray-400 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <MessageSquare className="h-4.5 w-4.5 shrink-0" />
                    <div className="overflow-hidden">
                      <p className="text-xs font-medium truncate">{thread.title}</p>
                      <p className="text-[9px] opacity-60 mt-0.5">{thread.date}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main chat window */}
      <main className="flex-1 flex flex-col h-full bg-navy-dark/30 z-10">
        {/* Chat Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 bg-navy-dark/40">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="hidden md:flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 hover:border-gold text-gray-400 hover:text-white"
            >
              {sidebarOpen ? <ChevronLeft className="h-4.5 w-4.5" /> : <ChevronRight className="h-4.5 w-4.5" />}
            </button>

            {/* AI Avatar badge */}
            <div className="relative">
              <div className="h-10 w-10 rounded-full border border-gold bg-gradient-to-br from-navy-dark to-gold-dark/40 flex items-center justify-center text-gold">
                <Sparkles className="h-5 w-5 animate-pulse" />
              </div>
              <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-500 border border-navy-dark animate-pulse" />
            </div>
            
            <div>
              <h3 className="font-serif text-sm font-bold text-white tracking-wide">{t('chat')}</h3>
              <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                <p className="font-sans text-[10px] text-gray-400 flex items-center gap-1 uppercase tracking-widest">
                  <Award className="h-3 w-3 text-gold" /> VIP Autonomous Assistant
                </p>
                {isDemoMode ? (
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/30 text-amber-500 font-bold uppercase tracking-wider scale-90 origin-left">
                    Demo Mode
                  </span>
                ) : (
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 font-bold uppercase tracking-wider scale-90 origin-left">
                    Gemini Live
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex gap-2">
            <button 
              onClick={createNewChatThread}
              className="flex md:hidden h-8 px-3 items-center justify-center rounded-lg border border-gold/40 text-[10px] font-semibold tracking-wider text-gold uppercase"
            >
              {t('newConversation')}
            </button>
          </div>
        </div>

        {/* Suggested Chips Area */}
        <div className="px-6 py-3 border-b border-white/5 bg-navy-dark/15 flex gap-2 overflow-x-auto scrollbar-none whitespace-nowrap">
          {suggestChips.map((q, i) => (
            <button
              key={i}
              onClick={() => handleSuggestClick(q)}
              className="inline-flex rounded-full border border-primary/15 hover:border-gold bg-navy-light/35 px-4 py-1.5 text-xs text-gray-300 hover:text-gold hover:bg-gold/5 transition-all duration-300 font-sans"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Message Feed */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          {chatMessages.map((msg) => {
            const isAI = msg.sender === 'ai';
            return (
              <div 
                key={msg.id}
                className={`flex gap-4 max-w-4xl ${isAI ? '' : 'flex-row-reverse ml-auto'}`}
              >
                {/* Avatar */}
                {isAI ? (
                  <div className="h-9 w-9 shrink-0 rounded-full border border-gold bg-navy-light/80 flex items-center justify-center text-gold">
                    <Sparkles className="h-4.5 w-4.5" />
                  </div>
                ) : (
                  <div className="h-9 w-9 shrink-0 rounded-full border border-white/10 bg-navy-light/60 flex items-center justify-center text-gray-300 font-bold font-sans text-xs">
                    VIP
                  </div>
                )}

                {/* Message Bubble Container */}
                <div className={`space-y-2 max-w-[85%] ${isAI ? '' : 'text-right'}`}>
                  {/* Bubble body */}
                  <div 
                    className={`rounded-2xl px-5 py-3.5 text-sm leading-relaxed font-sans ${
                      isAI 
                        ? 'bg-navy-light/40 border border-white/5 text-gray-200' 
                        : 'bg-gradient-to-br from-gold-dark/20 to-gold/5 border border-gold/20 text-white text-left'
                    }`}
                  >
                    {/* Render Text / Markdown */}
                    <div className="prose prose-invert max-w-none text-xs md:text-sm font-sans space-y-2">
                      {formatMessageText(msg.text)}
                    </div>
                  </div>

                  {/* CUSTOM RICH COMPONENTS FOR AI RESPONSES */}

                  {/* 1. Suite Grid suggestion */}
                  {isAI && msg.type === 'rooms_suggest' && msg.data && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                      {msg.data.map((room) => (
                        <div 
                          key={room.id} 
                          className="rounded-xl border border-white/5 bg-navy-dark/80 p-3 flex flex-col justify-between"
                        >
                          <img 
                            src={room.image} 
                            alt={room.name} 
                            className="w-full h-32 object-cover rounded-lg mb-3" 
                          />
                          <div>
                            <span className="text-[8px] bg-gold/10 border border-gold/30 text-gold px-2 py-0.5 rounded-full uppercase tracking-wider">
                              {language === 'HI' ? 'हस्ताक्षर अनुभव' : room.tag}
                            </span>
                            <h4 className="font-serif text-sm font-bold text-white mt-1">{room.name}</h4>
                            <p className="text-[10px] text-gray-400 mt-1 line-clamp-2">
                              {language === 'HI' && room.id === 'room-penthouse' ? 'शीर्ष मंजिल पर स्थित, यह सुंदर दृश्य, निजी पूल, २४ घंटे बटलर सेवा और विशेष लिफ्ट प्रदान करता है।' : 
                               language === 'HI' && room.id === 'room-presidential' ? 'आधुनिक डिज़ाइन के साथ क्लासिक स्पर्श। संगमरमर के बाथरूम में जकूज़ी और वीआईपी लाउंज तक पहुंच शामिल है।' :
                               language === 'HI' && room.id === 'room-oasis' ? 'उद्यानों के बीच स्थित शांत विला। निजी बगीचा, आउटडोर शावर और छोटा पूल शामिल है।' :
                               language === 'HI' && room.id === 'room-deluxe' ? 'उद्यानों के नज़ारे पेश करने वाली खिड़कियों और एक शानदार लेखिका वैनिटी के साथ सुंदर कमरा।' : room.description}
                            </p>
                          </div>
                          <div className="mt-3 flex justify-between items-center border-t border-white/5 pt-2">
                            <div>
                              <p className="text-[8px] text-gray-400 uppercase tracking-widest">{t('ratePerNight')}</p>
                              <p className="font-sans text-xs font-bold text-white">${room.price}</p>
                            </div>
                            <button
                              onClick={() => triggerRoomBooking(room)}
                              className="rounded-full bg-gradient-to-r from-gold-dark to-gold px-3.5 py-1.5 text-[10px] font-bold text-navy-dark uppercase hover:brightness-110 active:scale-95 transition-all"
                            >
                              {t('btnReserve')}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* 2. Single Amenity details */}
                  {isAI && msg.type === 'amenity_detail' && msg.data && (
                    <div className="rounded-xl border border-gold/20 bg-navy-light/20 p-4 pt-3 flex flex-col md:flex-row gap-4 items-start max-w-xl">
                      <div className="space-y-1 md:w-3/5 font-sans">
                        <h4 className="font-serif text-sm font-bold text-gold">
                          {language === 'HI' && msg.data.id === 'amenity-spa' ? 'ऑरेलिया रॉयल स्पा' : 
                           language === 'HI' && msg.data.id === 'amenity-pool' ? 'इन्फिनिटी पूल और केबाना' : msg.data.name}
                        </h4>
                        <div className="text-[9px] text-gray-400 flex flex-wrap gap-x-3 gap-y-1 pt-1">
                          <span>{language === 'HI' ? 'समय' : 'Hours'}: {msg.data.hours}</span>
                          <span>{language === 'HI' ? 'स्थान' : 'Loc'}: {language === 'HI' && msg.data.id === 'amenity-spa' ? 'ग्राउंड लेवल, ईस्ट विंग' : language === 'HI' && msg.data.id === 'amenity-pool' ? 'टेरेस लेवल, वेस्ट विंग' : msg.data.location}</span>
                        </div>
                        <p className="text-[10px] text-gray-300 leading-relaxed mt-2">
                          {language === 'HI' && msg.data.id === 'amenity-spa' ? 'अरोमाथेरेपी, गोल्ड-लीफ फेशियल, हॉट स्टोन मसाज और सौना के साथ शांति का एक नखलिस्तान।' : 
                           language === 'HI' && msg.data.id === 'amenity-pool' ? 'समुद्र की ओर देखने वाला एक गर्म खारे पानी का इन्फिनिटी पूल, जिसके किनारे कबाना बने हैं।' : msg.data.description}
                        </p>
                      </div>
                      <div className="shrink-0 rounded-lg overflow-hidden border border-white/10 w-full md:w-2/5">
                        <img 
                          src={msg.data.id === 'amenity-spa' 
                            ? 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=300' 
                            : 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=300'}
                          alt={msg.data.name}
                          className="w-full h-24 object-cover"
                        />
                      </div>
                    </div>
                  )}

                  {/* 3. List Amenities summary */}
                  {isAI && msg.type === 'list_amenities' && msg.data && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2 max-w-lg">
                      {msg.data.map((amenity) => (
                        <div 
                          key={amenity.id}
                          className="p-2.5 rounded-lg border border-white/5 bg-navy-light/10 text-center font-sans space-y-1 hover:border-gold/30 cursor-pointer"
                        >
                          <p className="text-[10px] font-bold text-white leading-tight">
                            {language === 'HI' && amenity.id === 'amenity-pool' ? 'इन्फिनिटी पूल' :
                             language === 'HI' && amenity.id === 'amenity-spa' ? 'रॉयल स्पा' :
                             language === 'HI' && amenity.id === 'amenity-gym' ? 'एथलेटिक क्लब' :
                             language === 'HI' && amenity.id === 'amenity-restaurant' ? 'मिशेलिन रेस्टोरेंट' :
                             language === 'HI' && amenity.id === 'amenity-conference' ? 'कांफ्रेंस हॉल' :
                             language === 'HI' && amenity.id === 'amenity-wifi' ? 'वाईफाई इंटरनेट' :
                             language === 'HI' && amenity.id === 'amenity-parking' ? 'valet पार्किंग' :
                             language === 'HI' && amenity.id === 'amenity-airport' ? 'हवाई अड्डा ट्रांसफर' : amenity.name}
                          </p>
                          <p className="text-[8px] text-gray-400 truncate">{amenity.hours}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Timestamp */}
                  <p className="text-[9px] text-gray-500 uppercase tracking-widest">{msg.timestamp}</p>
                </div>
              </div>
            );
          })}

          {/* Typing Loading Indicator */}
          {isTyping && (
            <div className="flex gap-4 max-w-4xl">
              <div className="h-9 w-9 rounded-full border border-gold bg-navy-light/80 flex items-center justify-center text-gold">
                <Sparkles className="h-4.5 w-4.5" />
              </div>
              <div className="space-y-1">
                <div className="rounded-2xl px-5 py-3.5 bg-navy-light/40 border border-white/5 flex items-center gap-1 h-[44px]">
                  <div className="typing-dot" />
                  <div className="typing-dot" />
                  <div className="typing-dot" />
                </div>
                <p className="text-[8px] text-gray-500 uppercase tracking-widest pl-2">{t('conciergeWriting')}</p>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Form area */}
        <div className="p-4 border-t border-white/5 bg-navy-dark/40 flex flex-col gap-2">
          {/* Simulated Speech Wave panel */}
          {isRecording && (
            <div className="flex items-center justify-center gap-3 bg-gold/5 border border-gold/25 py-2.5 rounded-xl text-xs font-sans text-gold">
              <div className="flex items-end gap-[3px] h-6">
                {waveHeights.map((h, i) => (
                  <div
                    key={i}
                    style={{ height: `${h}px` }}
                    className="w-[2px] bg-gold rounded transition-all duration-100"
                  />
                ))}
              </div>
              <span className="font-semibold uppercase tracking-widest animate-pulse">
                {t('auditoryStream')}
              </span>
            </div>
          )}

          <form onSubmit={handleSend} className="flex gap-2 relative">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={isRecording ? t('listening') : t('placeholderChat')}
              disabled={isRecording}
              className="flex-1 rounded-full border border-white/10 bg-navy-light/35 px-6 py-3.5 font-sans text-xs md:text-sm text-white placeholder-gray-500 focus:border-gold focus:outline-none"
            />
            
            {/* Mic Toggle Button */}
            <button
              type="button"
              onClick={toggleVoiceInput}
              className={`flex h-12 w-12 items-center justify-center rounded-full border transition-all duration-300 shrink-0 ${
                isRecording 
                  ? 'border-red-500 bg-red-500/10 text-red-400' 
                  : 'border-white/10 bg-white/5 text-gray-400 hover:border-gold hover:text-gold'
              }`}
              title="Voice Stream Command"
            >
              {isRecording ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
            </button>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isRecording}
              className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-gold-dark to-gold text-navy-dark hover:brightness-110 active:scale-95 transition-all shadow-[0_2px_15px_rgba(212,175,55,0.15)] shrink-0"
            >
              <Send className="h-5 w-5" />
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
