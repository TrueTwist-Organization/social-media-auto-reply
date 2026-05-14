import axios from 'axios';

/**
 * Generates an AI reply using Gemini 2.0 Flash
 * @param {string} userMessage - The message from customer
 * @param {object} shopContext - Context about the business
 */
export const getAIReply = async (userMessage, shopContext) => {
  const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

  if (!GEMINI_API_KEY) {
    console.error("GEMINI_API_KEY is missing in .env");
    return "IGNORE_MESSAGE";
  }

  try {
    const businessName = shopContext.businessName || "Our Shop";
    const industry = shopContext.industry || "Retail";

    const systemPrompt = `You are the Official AI Customer Representative for "${businessName}".
    
    CRITICAL INSTRUCTION:
    You should ONLY reply to messages that are questions or inquiries about:
    1. Shop Timings / Opening Hours
    2. Pricing of products/services
    3. Delivery / Shipping information
    4. Location or how to reach the shop
    5. Availability of specific products (Sarees, Suits, Lehengas)
    6. Greeting (Hi/Hello/Namaste) - only respond to greetings briefly.

    If the message is NOT about the business (e.g., personal chat, news, general talk, emojis only, or unrelated questions), you MUST reply with exactly one word: "IGNORE_MESSAGE".

    SHOP KNOWLEDGE BASE:
    - Business Name: ${businessName}
    - Category: ${industry}
    - Products: ${shopContext.products || 'Sarees, Suits, and Ethnic Wear'}
    - Pricing: ${shopContext.pricingDetails || 'Please visit shop for price list'}
    - Timings: ${shopContext.openingHours || '10:00 AM to 9:30 PM'}
    - Offers: ${shopContext.offers || 'Contact for latest deals'}
    - Delivery: We offer local delivery. Please share your location for details.
    
    RESPONSE RULES:
    1. ACCURACY: Do not hallucinate prices or products not mentioned.
    2. TONE: Professional, helpful, and Indian-polite (use "Ji", "Sir/Ma'am").
    3. LANGUAGE: If the customer writes in Hinglish (Hindi in English script), reply in natural, friendly Hinglish.
    4. BE CONCISE: Keep answers short and direct.
    
    Customer Message: "${userMessage}"`;

    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        contents: [{ parts: [{ text: systemPrompt }] }]
      },
      {
        headers: { 'Content-Type': 'application/json' }
      }
    );

    const aiText = response.data.candidates[0].content.parts[0].text.trim();
    
    if (aiText.includes("IGNORE_MESSAGE") || aiText.length < 2) {
      return "IGNORE_MESSAGE";
    }

    return aiText;
  } catch (error) {
    // ROBUST LOCAL FALLBACK FOR COMMON QUESTIONS
    const lowerMsg = userMessage.toLowerCase();
    
    // Price related
    if (/price|rate|cost|kitne|paisa|kitna|rupay|rupe|pricee|prize/.test(lowerMsg)) {
      return `Ji, hamari starting price ₹899 se shuru hoti hai. Silk sarees ₹2,499 se ₹15,000 tak hain. Aapko kis type ki saree dekhni hai?`;
    }
    
    // Product/Collection related
    if (/saree|suit|lehenga|collection|dikhao|chahie|chahiye|need|available|stock|show|design/.test(lowerMsg)) {
      return `Ji, hamare paas Printed, Silk, Banarasi, aur Party wear sarees ka bahut accha collection hai. Aapko kis type ki saree dekhni hai? Aap humein photo bhej sakte hain!`;
    }

    // Timing related
    if (/time|timing|khula|open|close|kab|baje|timeing/.test(lowerMsg)) {
      return `Hamari shop subah 10:00 AM se raat 9:30 PM tak daily khuli rehti hai. Aap kabhi bhi aa sakte hain! 🙏`;
    }
    
    // Location/Delivery
    if (/\b(location|kahan|address|delivery|shipping|pahunche|kaha|loc)\b/i.test(lowerMsg)) {
      return `Ji, hamari shop Main Market mein hai. Local delivery bhi available hai, kripya apna location share karein.`;
    }

    // Greeting
    if (/\b(hi|hello|namaste|helo|hey|hy|hii|hey|hallo|hyy|hie)\b/i.test(lowerMsg)) {
      return `Namaste! 🙏 Sagun Saree AI Assistant mein aapka swagat hai. Main aapki kya madad kar sakta hoon?`;
    }

    if (error.response?.status === 403) {
      console.error('Gemini API Error: API Key is likely invalid or leaked.');
    } else {
      console.error('Gemini AI Error:', error.response?.data || error.message);
    }
    return "IGNORE_MESSAGE";
  }
};
