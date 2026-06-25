import React, { createContext, useState, useEffect } from 'react';
import { getAIResponse, roomsData } from '../data/hotelData';
import { getTranslation } from '../data/translations';
import axios from 'axios';

export const BookingContext = createContext();

export const BookingProvider = ({ children }) => {
  const [activePage, setActivePage] = useState('home');
  const [bookings, setBookings] = useState([]);
  const [language, setLanguage] = useState('EN');
  const [chatThreads, setChatThreads] = useState([
    { id: 'thread-1', title: 'Luxury Stay Inquiry', date: 'Just now' },
    { id: 'thread-2', title: 'Spa & Dining Reservation', date: '2 hours ago' }
  ]);
  const [activeThreadId, setActiveThreadId] = useState('thread-1');
  const [chatMessages, setChatMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [isDemoMode, setIsDemoMode] = useState(true);

  // Translation helper bound to state
  const t = (key) => getTranslation(key, language);

  // Load bookings from localStorage on mount
  useEffect(() => {
    const savedBookings = localStorage.getItem('aurelia_bookings');
    if (savedBookings) {
      try {
        setBookings(JSON.parse(savedBookings));
      } catch (e) {
        console.error('Failed to parse local bookings', e);
      }
    }
  }, []);

  // Update initial welcome message of active thread based on language
  useEffect(() => {
    if (activeThreadId === 'thread-1') {
      setChatMessages([
        {
          id: 'msg-1',
          sender: 'ai',
          text: t('aiWelcome'),
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          type: 'text'
        }
      ]);
    }
  }, [language, activeThreadId]);

  // Save bookings to localStorage when it changes
  const saveBookings = (newBookings) => {
    setBookings(newBookings);
    localStorage.setItem('aurelia_bookings', JSON.stringify(newBookings));
  };

  const addBooking = (bookingDetails) => {
    const newBooking = {
      id: `AUR-${Date.now().toString().slice(-6)}-${Math.floor(1000 + Math.random() * 9000)}`,
      status: 'Confirmed',
      paymentStatus: 'Paid via Aurelia Premium Pass',
      timeline: [
        { label: 'Booking Confirmed', date: new Date().toLocaleDateString(), completed: true },
        { label: 'Valet Arranged', date: bookingDetails.valet ? 'Arranged' : 'N/A', completed: bookingDetails.valet },
        { label: 'Pre-check Check-in', date: 'Pending', completed: false },
        { label: 'Arrival & Welcome VIP Drink', date: 'Pending', completed: false }
      ],
      ...bookingDetails
    };
    const updated = [newBooking, ...bookings];
    saveBookings(updated);
    return newBooking;
  };

  const cancelBooking = (id) => {
    const updated = bookings.filter(b => b.id !== id);
    saveBookings(updated);
  };

  const sendMessageToAI = (text) => {
    if (!text.trim()) return;

    // Add user message
    const userMessage = {
      id: `msg-user-${Date.now()}`,
      sender: 'user',
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: 'text'
    };

    const updatedMessages = [...chatMessages, userMessage];
    setChatMessages(updatedMessages);
    setIsTyping(true);

    // Call the server API
    axios.post('http://localhost:5000/api/chat', {
      messages: updatedMessages.map(m => ({ sender: m.sender, text: m.text })),
      language: language
    })
    .then(res => {
      const aiMessage = {
        id: `msg-ai-${Date.now()}`,
        sender: 'ai',
        text: res.data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        type: res.data.type || 'text',
        data: res.data.data || null
      };
      
      setChatMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
      setIsDemoMode(!!res.data.isMock);
    })
    .catch(err => {
      console.warn("Failed to reach chat server. Using local fallback.", err);
      // Fallback
      const response = getAIResponse(text, language);
      const aiMessage = {
        id: `msg-ai-${Date.now()}`,
        sender: 'ai',
        text: response.text + "\n\n*(Note: Running in local fallback mode. Start the Express server on port 5000 to enable full AI capabilities.)*",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        type: response.type,
        data: response.data
      };
      setChatMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
      setIsDemoMode(true);
    });
  };

  const triggerRoomBooking = (room) => {
    setSelectedRoom(room);
    setBookingModalOpen(true);
  };

  const createNewChatThread = () => {
    const newId = `thread-${Date.now()}`;
    const newThread = {
      id: newId,
      title: language === 'HI' ? 'नया परामर्श चैट' : 'New Concierge Chat',
      date: 'Just now'
    };
    setChatThreads([newThread, ...chatThreads]);
    setActiveThreadId(newId);
    setChatMessages([
      {
        id: `msg-welcome-${Date.now()}`,
        sender: 'ai',
        text: language === 'HI' 
          ? 'सादर प्रणाम। मैंने आपके लिए एक नया निजी चैनल शुरू किया है। इस समय मैं आपकी ऑरेलिया यात्रा को कैसे कस्टमाइज़ करूँ?'
          : 'Greetings. I have initialized a new private channel for you. How may I customize your Aurelia experience at this moment?',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        type: 'text'
      }
    ]);
  };

  const selectThread = (threadId) => {
    setActiveThreadId(threadId);
    if (threadId === 'thread-1') {
      setChatMessages([
        {
          id: 'msg-1',
          sender: 'ai',
          text: t('aiWelcome'),
          timestamp: '12:00 PM',
          type: 'text'
        }
      ]);
    } else if (threadId === 'thread-2') {
      setChatMessages([
        {
          id: 'msg-2a',
          sender: 'user',
          text: language === 'HI' ? 'मुझे स्पा और भोजन के समय के बारे में जानना है।' : 'I want to know about spa treatments and restaurant booking hours.',
          timestamp: '10:15 AM',
          type: 'text'
        },
        {
          id: 'msg-2b',
          sender: 'ai',
          text: language === 'HI'
            ? '**ऑरेलिया रॉयल स्पा** ईस्ट विंग के ग्राउंड लेवल पर स्थित है और दैनिक **08:00 AM से 09:00 PM** तक खुला रहता है। हम सिग्नेचर फेशियल और हॉट स्टोन मसाज प्रदान करते हैं। भोजन के लिए, हमारा मिशेलिन-स्टार **L’Étoile रेस्टोरेंट** शाम **06:00 PM से 11:00 PM** तक खुला रहता है।'
            : 'The **Aurelia Royal Spa** is situated on the Ground Level, East Wing, and is open from **08:00 AM to 09:00 PM** daily. We offer signature facials and aromatherapies. For dinner, our Michelin-starred **L’Étoile Restaurant** welcomes guests from **06:00 PM to 11:00 PM**. I highly recommend scheduling reservations in advance.',
          timestamp: '10:16 AM',
          type: 'text'
        }
      ]);
    }
  };

  return (
    <BookingContext.Provider
      value={{
        activePage,
        setActivePage,
        bookings,
        chatThreads,
        activeThreadId,
        chatMessages,
        isTyping,
        bookingModalOpen,
        setBookingModalOpen,
        selectedRoom,
        setSelectedRoom,
        addBooking,
        cancelBooking,
        sendMessageToAI,
        triggerRoomBooking,
        createNewChatThread,
        selectThread,
        language,
        setLanguage,
        t,
        isDemoMode
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};
