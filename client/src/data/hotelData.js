export const roomsData = [
  {
    id: 'room-penthouse',
    name: 'Aurelia Royal Penthouse',
    type: 'Penthouse',
    price: 1250,
    occupancy: 4,
    size: '180 m²',
    bed: '2 King Beds',
    rating: 4.98,
    reviews: 124,
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&q=80&w=1200', // Luxury hotel room
    description: 'Perched on the top floor, our crown jewel offers sweeping 360-degree ocean views, a private heated infinity edge pool, 24/7 personal butler service, a fully stocked crystal bar, and private lift access.',
    amenities: ['Private Pool', '24/7 Butler', 'Panoramic Balcony', 'Wine Cellar', 'Marble Spa Bath', 'Champagne on Arrival'],
    available: true,
    tag: 'Signature Experience'
  },
  {
    id: 'room-presidential',
    name: 'Presidential Gold Suite',
    type: 'Suite',
    price: 850,
    occupancy: 3,
    size: '120 m²',
    bed: '1 King Bed + 1 Daybed',
    rating: 4.95,
    reviews: 86,
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=1200', // Luxury bed
    description: 'An elegant suite blending contemporary design with classical accents. Features a marble bathroom with a deep soaking jacuzzi, a private executive terrace, and exclusive access to the VIP Lounge.',
    amenities: ['Jacuzzi Bath', 'Executive Lounge Access', 'Private Terrace', 'Smart Home Controls', 'Walk-in Closet'],
    available: true,
    tag: 'Most Popular'
  },
  {
    id: 'room-oasis',
    name: 'Luxe Oasis Villa',
    type: 'Villa',
    price: 600,
    occupancy: 2,
    size: '95 m²',
    bed: '1 King Bed',
    rating: 4.91,
    reviews: 94,
    image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=1200', // Resort bedroom
    description: 'Nestled amidst lush botanical gardens, the Oasis Villa provides ultimate seclusion. Includes a private garden pavilion, a stone outdoor shower, a plunge pool, and custom pillow selection.',
    amenities: ['Garden Plunge Pool', 'Outdoor Stone Shower', 'Pavilion Daybed', 'Espresso Station', 'Pillow Menu'],
    available: true,
    tag: 'Secluded Sanctuary'
  },
  {
    id: 'room-deluxe',
    name: 'Deluxe Sanctuary Room',
    type: 'Deluxe',
    price: 350,
    occupancy: 2,
    size: '55 m²',
    bed: '1 King Bed',
    rating: 4.88,
    reviews: 210,
    image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&q=80&w=1200', // Premium double room
    description: 'A spacious and beautifully designed sanctuary featuring floor-to-ceiling windows looking out to the resort gardens, a lavish writing vanity, and a high-fidelity sound system.',
    amenities: ['Garden View', 'Rainforest Shower', 'Plush Robes', 'Sound System', 'Work Desk'],
    available: true,
    tag: 'Classic Elegance'
  }
];

export const amenitiesData = [
  {
    id: 'amenity-pool',
    name: 'Infinity Pool & Cabanas',
    icon: 'Waves',
    category: 'Leisure',
    hours: '06:00 AM - 10:00 PM',
    location: 'Terrace Level, West Wing',
    description: 'A heated saltwater infinity pool overlooking the ocean, flanked by private curtained cabanas with full service, fresh fruits, and artisan cocktails.'
  },
  {
    id: 'amenity-spa',
    name: 'Aurelia Royal Spa',
    icon: 'Sparkles',
    category: 'Wellness',
    hours: '08:00 AM - 09:00 PM',
    location: 'Ground Level, East Wing',
    description: 'An oasis of serenity offering signature aromatherapy, gold-leaf facials, hot stone massage, steam saunas, and custom sensory water paths.'
  },
  {
    id: 'amenity-gym',
    name: 'Elite Athletic Club',
    icon: 'Dumbbell',
    category: 'Wellness',
    hours: '24 Hours (Staffed 06:00 AM - 10:00 PM)',
    location: 'Floor 1, West Wing',
    description: 'State-of-the-art gym equipped with Technogym machines, Peloton bikes, personal training advisors, and a cold-pressed juice bar.'
  },
  {
    id: 'amenity-restaurant',
    name: 'L’Étoile Michelin Restaurant',
    icon: 'UtensilsCrossed',
    category: 'Dining',
    hours: '06:00 PM - 11:00 PM (Dinner Only)',
    location: 'Top Floor Tower A',
    description: 'Fine dining curated by our Michelin-starred head chef, celebrating sensory gastronomy with local organic ingredients and a prestigious world-class wine pairings list.'
  },
  {
    id: 'amenity-conference',
    name: 'Imperial Summit Hall',
    icon: 'Briefcase',
    category: 'Business',
    hours: 'Booking Required',
    location: 'Floor 2, Central Block',
    description: 'Sophisticated event spaces fitted with custom acoustics, glass presentation walls, ergonomic designer chairs, and full video-conferencing matrices.'
  },
  {
    id: 'amenity-wifi',
    name: 'Gigabit Fiber Internet',
    icon: 'Wifi',
    category: 'Convenience',
    hours: '24 Hours Available',
    location: 'Resort-wide (Including Beachfront)',
    description: 'Complimentary high-speed Wi-Fi network ensuring seamless connectivity across the entire property, beach shoreline, and luxury transportation.'
  },
  {
    id: 'amenity-parking',
    name: 'Valet & Charging Oasis',
    icon: 'Car',
    category: 'Convenience',
    hours: '24 Hours Available',
    location: 'Main Porte-Cochère Entrance',
    description: 'Complimentary valet parking for guests. Includes dedicated security supervision and high-speed electric vehicle charging columns (Tesla Superchargers).'
  },
  {
    id: 'amenity-airport',
    name: 'Helipad & VIP Chauffeur',
    icon: 'Plane',
    category: 'Transport',
    hours: 'Pre-arrangement Required',
    location: 'North Lawn & Chauffeur Depots',
    description: 'VIP airport transfer via private helicopter landing privileges, or by our resort fleet of chauffeur-driven Rolls-Royce Phantoms and high-roof luxury shuttles.'
  }
];

export const faqsData = [
  {
    question: 'What are the check-in and check-out times?',
    answer: 'Standard check-in begins at 3:00 PM. Check-out is scheduled by 12:00 PM. If you require early arrival or late checkout, please contact the AI Concierge or the front desk to arrange VIP adjustments (subject to availability).'
  },
  {
    question: 'Is there a specific dress code at your restaurants?',
    answer: 'Our signature Michelin-starred restaurant, L’Étoile, observes a Smart Elegant dress code. Gentlemen are requested to wear collared shirts and closed shoes. Athletic wear, sandals, and beach attire are not permitted in dining establishments after 6:00 PM.'
  },
  {
    question: 'Do you permit pets on the property?',
    answer: 'Yes, Aurelia is a pet-friendly resort. We offer curated Pet Comfort Suites, custom organic dog menus, and pet-sitting services. A minor cleaning surcharge applies, and pet weight is capped at 15kg/33lbs. Please advise us during booking so we can prep luxury pet bedding.'
  },
  {
    question: 'How do I schedule airport pick-ups or VIP transfers?',
    answer: 'You can arrange transfers via our AI Chat Concierge or by emailing valet@aureliaplace.com. We require your flight number and arrival time at least 24 hours in advance to schedule your Rolls-Royce Chauffeur or helicopter transfer.'
  },
  {
    question: 'Can I cancel or modify my reservation?',
    answer: 'For flexible bookings, cancellations can be processed free of charge up to 48 hours prior to check-in. Promotional or signature penthouse deals may have specific non-refundable structures. You can check your booking status on the Dashboard.'
  }
];

// Helper to match input keyword queries
export const getAIResponse = (message, lang = 'EN') => {
  const query = message.toLowerCase();
  const isHI = lang === 'HI';
  
  if (query.includes('room') || query.includes('suite') || query.includes('penthouse') || query.includes('stay') || query.includes('bed') || query.includes('कमरा') || query.includes('सुइट')) {
    return {
      type: 'rooms_suggest',
      text: isHI 
        ? 'बिल्कुल! मैंने ठहरने के लिए हमारे शानदार कमरों की सूची देखी है। यहाँ हमारे सर्वोत्तम आवास उपलब्ध हैं जिन्हें आप बुक कर सकते हैं:'
        : 'Certainly! I have scanned our luxury directory for your stay. Here are our premier accommodations currently available for booking. You can reserve any of these directly from here:',
      data: roomsData
    };
  }
  
  if (query.includes('price') || query.includes('cost') || query.includes('rate') || query.includes('expensive') || query.includes('कीमत') || query.includes('दाम') || query.includes('किराया')) {
    return {
      type: 'rooms_suggest',
      text: isHI
        ? 'हमारे आवास की दरें उनकी विशिष्टता और सेवा स्तरों के आधार पर भिन्न होती हैं। यहाँ हमारे सुइट्स का विवरण है। तारीखें चुनने के लिए "अभी बुक करें" पर क्लिक करें:'
        : 'Our accommodation rates vary by exclusivity and service levels. Here is the pricing details for our signature suites. Click "Book Now" on any room to customize your dates:',
      data: roomsData
    };
  }
  
  if (query.includes('spa') || query.includes('massage') || query.includes('wellness') || query.includes('treatment') || query.includes('स्पा') || query.includes('मसाज')) {
    return {
      type: 'amenity_detail',
      text: isHI
        ? 'हाँ, **ऑरेलिया रॉयल स्पा** हमारे मेहमानों के सबसे पसंदीदा स्थानों में से एक है! यह **ईस्ट विंग के ग्राउंड लेवल** पर स्थित है और दैनिक **08:00 AM से 09:00 PM** तक खुला रहता है। मेहमान अरोमाथेरेपी और हॉट स्टोन मसाज का आनंद ले सकते हैं। क्या मैं आपके लिए स्पा स्लॉट नोट करूँ?'
        : 'Ah, the **Aurelia Royal Spa** is one of our most popular guest sanctuaries! It is located on the **Ground Level of the East Wing** and operates from **08:00 AM to 09:00 PM**. Guests enjoy aromatherapy, custom gold-leaf facials, and hot stone massage sessions. Would you like me to note a spa booking for your stay?',
      data: amenitiesData.find(a => a.id === 'amenity-spa')
    };
  }

  if (query.includes('pool') || query.includes('swim') || query.includes('water') || query.includes('cabana') || query.includes('पूल') || query.includes('तैर')) {
    return {
      type: 'amenity_detail',
      text: isHI
        ? 'हमारा **इन्फिनिटी पूल और केबाना** वेस्ट विंग के **टेरेस लेवल** पर स्थित हैं। समय **06:00 AM - 10:00 PM** है। यह गर्म खारे पानी का पूल है जो समुद्र की ओर दिखता है। ड्रिंक्स और फलों के साथ कबाना बुकिंग उपलब्ध है।'
        : 'Our **Infinity Pool & Cabanas** are situated on the **Terrace Level of the West Wing**. Hours are **06:00 AM - 10:00 PM**. The saltwater pool is heated and overlooks the ocean. Fully serviced private cabanas are available for reservation with cocktails and fruit plates.',
      data: amenitiesData.find(a => a.id === 'amenity-pool')
    };
  }

  if (query.includes('amenit') || query.includes('facilit') || query.includes('service') || query.includes('gym') || query.includes('restaurant') || query.includes('wifi') || query.includes('dine') || query.includes('dinner') || query.includes('सुविधा') || query.includes('वाईफाई') || query.includes('भोजन')) {
    return {
      type: 'list_amenities',
      text: isHI
        ? 'ऑरेलिया लक्स पैलेस में विश्व स्तरीय पांच सितारा सेवाएं उपलब्ध हैं। यहाँ हमारी मुख्य सुविधाओं का सारांश दिया गया है:'
        : 'Aurelia Luxe Palace features world-class five-star services. Here is a summary of our primary amenities. Feel free to explore them in detail under the *Amenities* page:',
      data: amenitiesData
    };
  }
  
  if (query.includes('location') || query.includes('address') || query.includes('where') || query.includes('map') || query.includes('beach') || query.includes('कहाँ') || query.includes('पता') || query.includes('नक्शा')) {
    return {
      type: 'text',
      text: isHI
        ? 'ऑरेलिया लक्स पैलेस एक शांत तटीय क्षेत्र में स्थित है: **700 गोल्डन सैंड्स बुलेवार्ड, पाम पेनिनसुला**। हम एक निजी समुद्र तट के पास स्थित हैं जो अटलांटिक के लुभावने दृश्य प्रदान करता है। हम अंतरराष्ट्रीय हवाई अड्डे से कार द्वारा लगभग 20 मिनट की दूरी पर हैं।'
        : 'Aurelia Luxe Palace is situated in a private coastal enclave: **700 Golden Sands Boulevard, Palm Peninsula**. We occupy a secluded beachfront cove, offering breathtaking sunrise views of the Atlantic. We are roughly a 20-minute private chauffeur drive from the international airport.'
    };
  }

  if (query.includes('check-in') || query.includes('checkin') || query.includes('checkout') || query.includes('check-out') || query.includes('time') || query.includes('early') || query.includes('late') || query.includes('समय') || query.includes('चेकइन')) {
    return {
      type: 'text',
      text: isHI
        ? 'मानक चेक-इन दोपहर **3:00 PM** से शुरू होता है और चेक-आउट का समय दोपहर **12:00 PM** तक है। हमारे गोल्ड और प्लैटिनम सदस्यों के लिए देर से चेकआउट और जल्दी चेक-इन मानार्थ उपलब्ध हैं।'
        : 'Standard check-in begins at **3:00 PM** and check-out is scheduled by **12:00 PM**. Late checkout and early check-in are privileges complimentary to our Gold Membership members, or available upon pre-request subject to suite scheduling.'
    };
  }

  if (query.includes('policy') || query.includes('cancel') || query.includes('refund') || query.includes('pet') || query.includes('dog') || query.includes('नीति') || query.includes('रद्द')) {
    return {
      type: 'text',
      text: isHI
        ? 'हमारी मानक रद्दीकरण नीति आगमन से **48 घंटे पहले** निःशुल्क रद्दीकरण की अनुमति देती है। हम एक **पालतू-अनुकूल (pet-friendly) रिसॉर्ट** हैं। शाम 6:00 बजे के बाद मुख्य रेस्टोरेंट में फॉर्मल ड्रेस कोड लागू होता है।'
        : 'Our standard cancellation policy is **48 hours prior to arrival** for flexible rates. We are proud to be a **pet-friendly resort** (maximum 15kg/33lbs) and provide custom dog menus, beds, and walking services. Dress codes in L’Étoile are Smart Elegant after 6:00 PM.'
    };
  }

  if (query.includes('book') || query.includes('reserve') || query.includes('pay') || query.includes('card') || query.includes('बुक') || query.includes('भुगतान')) {
    return {
      type: 'action_guide',
      text: isHI
        ? 'मैं तुरंत आपकी बुकिंग में मदद कर सकता हूँ! आप:\n1. सुइट्स देखने के लिए "कमरे दिखाएं" बोलें।\n2. कमरों को फ़िल्टर करने के लिए **Rooms** पेज पर जाएं।\n3. किसी भी सुइट पर **सुइट बुक करें** दबाएं, और विवरण भरें। यह आपके **डैशबोर्ड** में जुड़ जाएगा।'
        : 'I can guide you through the booking process immediately! You can:\n1. Ask me to display rooms by typing "show rooms".\n2. Navigate to the **Room Explorer** page to browse and filter rooms.\n3. Tap **Book Now** on any room card. If you fill in your credentials, the room will be reserved and trackable on your **Dashboard**.',
    };
  }

  if (query.includes('hello') || query.includes('hi ') || query.includes('hey') || query.includes('greetings') || query.includes('help') || query.includes('assistant') || query.includes('नमस्ते') || query.includes('हैलो')) {
    return {
      type: 'text',
      text: isHI
        ? 'सादर प्रणाम! मैं आपका **ऑरेलिया एआई कंसीयर्ज (दरबान)** हूँ। मैं यहाँ आपकी सेवा में हूँ। आप मुझसे कमरों की उपलब्धता, कीमतों, स्पा बुकिंग, भोजन के समय, रिसॉर्ट की नीतियों आदि के बारे में पूछ सकते हैं।'
        : 'Warm greetings! I am your **Aurelia AI Concierge**. I am here to orchestrate your luxury experience. You can ask me about room availability, reservation pricing, fine dining timings, spa therapies, location details, resort policies, or even request me to display room suggestions.'
    };
  }

  // Fallback generic response that still feels premium
  return {
    type: 'text',
    text: isHI
      ? `आपके संपर्क के लिए धन्यवाद। मैंने "${message}" के संबंध में आपकी रुचि दर्ज कर ली है। आपके ऑरेलिया दरबान के रूप में, मैं आपकी सेवा के लिए तत्पर हूँ। क्या आप हमारे शानदार सुइट्स देखना पसंद करेंगे या रिसॉर्ट की मुख्य सुविधाएं देखना चाहेंगे?`
      : `Thank you for reaching out. I have cataloged your interest regarding "${message}". As your Aurelia Concierge, I can confirm that our staff stands ready to customize this detail for your stay. Would you like me to present our luxury suite selection or list our main resort amenities?`
  };
};
