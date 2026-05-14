import express from 'express';
import { getAIReply } from '../controllers/aiController.js';
import { sendTextMessage } from '../services/whatsappService.js';

const router = express.Router();

// Intent Detection Utility (from Omni_Customer_Support_Automation.js)
const detectIntent = (text) => {
  const content = text.toLowerCase();
  if (/order|book|interested|yes send|karna hai/.test(content)) return 'Hot Lead';
  if (/call|complaint|problem|refund|talk to human|help/.test(content)) return 'Human Handover';
  if (/timing|address|location|contact|price|kitne|kya hai/.test(content)) return 'FAQ Query';
  return 'General Query';
};

// Generic Message Processor
const processIncomingMessage = async (from, text, channel) => {
  const intent = detectIntent(text);
  console.log(`[${channel.toUpperCase()}] New message from ${from}: "${text}" | Intent: ${intent}`);

  // Mock Shop Context
  const shopContext = {
    businessName: "sagun saree",
    ownerName: "Rahul",
    pricingDetails: "Shirts: ₹899, Jeans: ₹1299",
    openingHours: "9 AM - 9 PM"
  };

  // 1. Logic for Human Handover (Priority Alert)
  if (intent === 'Human Handover') {
    console.log(`⚠️ PRIORITY ALERT: Human intervention requested by ${from}`);
    // In a real app, send notification to dashboard via WebSockets/Push
  }

  // 2. Get AI Reply
  const aiReply = await getAIReply(text, shopContext);

  // 3. Send Auto-Reply (WhatsApp only for now, mock for others)
  if (channel === 'whatsapp') {
    await sendTextMessage(from, aiReply);
  } else {
    console.log(`[MOCK SEND] Sending to ${channel} user ${from}: ${aiReply}`);
  }

  return { intent, aiReply };
};

// --- WHATSAPP ---
router.get('/whatsapp', (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];
  if (mode === 'subscribe' && token === process.env.WA_WEBHOOK_VERIFY_TOKEN) {
    res.status(200).send(challenge);
  } else {
    res.sendStatus(403);
  }
});

router.post('/whatsapp', async (req, res) => {
  try {
    const message = req.body.entry?.[0]?.changes?.[0]?.value?.messages?.[0];
    if (message) {
      await processIncomingMessage(message.from, message.text?.body, 'whatsapp');
    }
    res.sendStatus(200);
  } catch (err) {
    console.error("WhatsApp Webhook Error:", err);
    res.sendStatus(200);
  }
});

// --- INSTAGRAM ---
router.post('/instagram', async (req, res) => {
  try {
    const messaging = req.body.entry?.[0]?.messaging?.[0];
    if (messaging && messaging.message) {
      await processIncomingMessage(messaging.sender.id, messaging.message.text, 'instagram');
    }
    res.status(200).json({ status: "success" });
  } catch (err) {
    res.sendStatus(200);
  }
});

// --- FACEBOOK ---
router.post('/facebook', async (req, res) => {
  try {
    const messaging = req.body.entry?.[0]?.messaging?.[0];
    if (messaging && messaging.message) {
      await processIncomingMessage(messaging.sender.id, messaging.message.text, 'facebook');
    }
    res.status(200).json({ status: "success" });
  } catch (err) {
    res.sendStatus(200);
  }
});

export default router;
