import axios from 'axios';

const ACCESS_TOKEN = process.env.WA_ACCESS_TOKEN;
const PHONE_ID = process.env.WA_PHONE_NUMBER_ID;

/**
 * Sends a text message via WhatsApp Cloud API
 * @param {string} toPhone - Recipient phone number (with country code)
 * @param {string} message - Message text
 */
export const sendTextMessage = async (toPhone, message) => {
  if (!ACCESS_TOKEN || !PHONE_ID) {
    console.warn("WhatsApp credentials missing in .env");
    return { error: "Missing credentials" };
  }

  try {
    const response = await axios.post(
      `https://graph.facebook.com/v21.0/${PHONE_ID}/messages`,
      {
        messaging_product: "whatsapp",
        recipient_type: "individual",
        to: toPhone,
        type: "text",
        text: { body: message }
      },
      {
        headers: {
          Authorization: `Bearer ${ACCESS_TOKEN}`,
          "Content-Type": "application/json"
        }
      }
    );
    return response.data;
  } catch (error) {
    console.error("WhatsApp Send Error:", error.response?.data || error.message);
    throw error;
  }
};
