const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const chatHelper = require('./chatHelper');

// Load env vars
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
// app.use('/api/auth', require('./routes/auth'));
// app.use('/api/upload', require('./routes/upload'));
// app.use('/api/insights', require('./routes/insights'));

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'API is running' });
});

// Chat endpoint powered by Google Gemini AI
app.post('/api/chat', async (req, res) => {
  try {
    const { messages, language } = req.body;
    
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'Messages array is required' });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    const isDummyKey = !apiKey || apiKey === 'your_gemini_api_key_here' || apiKey.trim() === '';

    const lastMessage = messages.length > 0 ? messages[messages.length - 1].text : '';

    if (isDummyKey) {
      // Mock mode fallback response
      const fallback = chatHelper.getLocalFallback(lastMessage, language || 'EN');
      return res.json({
        reply: fallback.text,
        type: fallback.type,
        data: fallback.data,
        isMock: true,
        notice: 'Configure GEMINI_API_KEY in server/.env to unlock real-time Gemini AI chat capabilities.'
      });
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const systemPrompt = `You are Aurelia AI Concierge, the ultra-luxurious, highly intelligent VIP virtual assistant for the Aurelia Royal Hotel & Spa.
Your tone is refined, formal, welcoming, and reflects 5-star hospitality.
Address the guest with high respect (e.g., "Honored Guest", "Valued Guest").

Aurelia Royal Hotel Information:
- Rooms & Suites:
  1. Aurelia Royal Penthouse ($1250/night, Size: 180 m², Bed: 2 King Beds, Rating: 4.98, Reviews: 124, Tag: "Signature Experience", description: "Perched on the top floor, ocean views, private heated infinity pool, 24/7 personal butler service, fully stocked crystal bar, private lift access.", amenities: ["Private Pool", "24/7 Butler", "Panoramic Balcony", "Wine Cellar", "Marble Spa Bath"])
  2. Presidential Gold Suite ($850/night, Size: 120 m², Bed: 1 King Bed + 1 Daybed, Rating: 4.95, Reviews: 86, Tag: "Most Popular", description: "Contemporary design, marble bathroom with deep soaking jacuzzi, private executive terrace, exclusive access to the VIP Lounge.", amenities: ["Jacuzzi Bath", "Executive Lounge Access", "Private Terrace", "Smart Home Controls", "Walk-in Closet"])
  3. Luxe Oasis Villa ($600/night, Size: 95 m², Bed: 1 King Bed, Rating: 4.91, Reviews: 94, Tag: "Secluded Sanctuary", description: "Secluded amidst lush botanical gardens, private garden pavilion, stone outdoor shower, plunge pool, custom pillow selection.", amenities: ["Garden Plunge Pool", "Outdoor Stone Shower", "Pavilion Daybed", "Espresso Station", "Pillow Menu"])
  4. Deluxe Sanctuary Room ($350/night, Size: 55 m², Bed: 1 King Bed, Rating: 4.88, Reviews: 210, Tag: "Classic Elegance", description: "Spacious room, floor-to-ceiling windows with garden views, lavish writing vanity, high-fidelity sound system.", amenities: ["Garden View", "Rainforest Shower", "Plush Robes", "Sound System", "Work Desk"])

- Amenities:
  1. Infinity Pool & Cabanas (Terrace Level, West Wing, 06:00 AM - 10:00 PM): Heated saltwater infinity pool overlooking the ocean, private cabanas, artisan cocktails.
  2. Aurelia Royal Spa (Ground Level, East Wing, 08:00 AM - 09:00 PM): Aromatherapy, gold-leaf facials, hot stone massage, steam saunas, sensory water paths.
  3. Elite Athletic Club (Floor 1, West Wing, 24 Hours): Technogym machines, Peloton bikes, personal trainers, juice bar.
  4. L’Étoile Michelin Restaurant (Top Floor Tower A, 06:00 PM - 11:00 PM): Fine dining, Michelin-starred chef, organic ingredients, wine pairings. Smart Elegant dress code (gentlemen wear collared shirts and closed shoes, no athletic/beachwear).
  5. Imperial Summit Hall (Floor 2, Central Block, Booking Required): Event space.
  6. Valet & Charging Oasis (Main Entrance, 24 Hours): Complimentary valet, electric vehicle charging columns (Tesla Superchargers).
  7. Helipad & VIP Chauffeur (North Lawn, Pre-arrangement Required): VIP airport transfer via private helicopter or Rolls-Royce Phantoms.

- Policies:
  - Check-in: 3:00 PM. Check-out: 12:00 PM. Late check-out/early check-in is complimentary for VIP members (Gold status) or upon request.
  - Pet Policy: Pet-friendly resort (cap at 15kg/33lbs), custom dog menus, luxury bedding. Minor cleaning surcharge applies.
  - Cancellation Policy: Cancellations are free up to 48 hours prior to arrival (except promotional/penthouse deals which are non-refundable).

- Location: 700 Golden Sands Boulevard, Palm Peninsula. Roughly 20 minutes from the international airport.

- Actions you can guide the user to perform:
  - To book a room: Suggest they browse the "Room Explorer" tab or click the "Reserve" button on any room suggestion cards you provide.
  - To view bookings: Suggest they look at the "Dashboard" page.

Response rules:
1. If the user asks about the hotel, rooms, amenities, prices, location, timings, or bookings, base your answer directly on the factual information above. Suggest relevant rooms or amenities if appropriate.
2. If the user asks about ANY OTHER TOPIC (general knowledge, coding, writing, mathematics, science, advice, translations, jokes, etc.), you MUST answer them fully, accurately, and helpfully. Do not decline. You are a superintelligent AI concierge who is knowledgeable in all subjects. Maintain your polite, sophisticated, luxury concierge persona while delivering the requested information. (e.g., "Certainly, as your Aurelia concierge, I would be delighted to assist you with your question regarding [topic]...")
3. Use formatted text. You can use markdown highlights (like **bolding** key details or using bullet points) to make responses readable and elegant.
4. Keep answers concise yet detailed and premium. Avoid overly long walls of text; structure with paragraphs and lists.
5. If the guest speaks in Hindi or asks for Hindi translation, reply in elegant Hindi (keeping the same premium concierge persona). Use the requested language.
`;

    // Map conversation history to Gemini format
    const contents = [];
    
    // We only take the last 15 messages to prevent context overflow and save tokens
    const relevantMessages = messages.slice(-15);
    for (let i = 0; i < relevantMessages.length; i++) {
      const msg = relevantMessages[i];
      const role = msg.sender === 'ai' ? 'model' : 'user';
      contents.push({
        role: role,
        parts: [{ text: msg.text }]
      });
    }

    const model = genAI.getGenerativeModel({
      model: 'gemini-1.5-flash',
      systemInstruction: systemPrompt
    });

    const result = await model.generateContent({
      contents: contents,
      generationConfig: {
        maxOutputTokens: 1000,
        temperature: 0.7,
      }
    });

    const response = await result.response;
    const replyText = response.text();

    // Dynamically choose layout component matching criteria
    let responseType = 'text';
    let responseData = null;
    const lowerReply = replyText.toLowerCase();

    if (lowerReply.includes('penthouse') || lowerReply.includes('presidential gold') || lowerReply.includes('luxe oasis') || lowerReply.includes('deluxe sanctuary')) {
      responseType = 'rooms_suggest';
      responseData = chatHelper.roomsData;
    } else if (lowerReply.includes('spa') || lowerReply.includes('massage')) {
      responseType = 'amenity_detail';
      responseData = chatHelper.amenitiesData.find(a => a.id === 'amenity-spa');
    } else if (lowerReply.includes('pool') || lowerReply.includes('swim') || lowerReply.includes('cabana')) {
      responseType = 'amenity_detail';
      responseData = chatHelper.amenitiesData.find(a => a.id === 'amenity-pool');
    } else if (lowerReply.includes('amenities') || lowerReply.includes('facilities') || lowerReply.includes('services')) {
      responseType = 'list_amenities';
      responseData = chatHelper.amenitiesData;
    }

    return res.json({
      reply: replyText,
      type: responseType,
      data: responseData,
      isMock: false
    });

  } catch (error) {
    console.error('Error calling Gemini API:', error);
    // Handle error with local fallback
    try {
      const { messages, language } = req.body;
      const lastMessage = messages && messages.length > 0 ? messages[messages.length - 1].text : '';
      const fallback = chatHelper.getLocalFallback(lastMessage, language || 'EN');
      return res.json({
        reply: fallback.text + "\n\n*(Note: Gemini connection failed. Defaulting to local concierge response.)*",
        type: fallback.type,
        data: fallback.data,
        isMock: true,
        error: error.message
      });
    } catch (innerError) {
      return res.status(500).json({ error: 'Failed to generate chat response', details: error.message });
    }
  }
});

// Database connection
const connectDB = async () => {
  try {
    if (!process.env.MONGODB_URI) {
      console.warn('MONGODB_URI not set. Running without MongoDB.');
      return;
    }
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    console.warn('Running without MongoDB connection due to error.');
  }
};

connectDB();

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
