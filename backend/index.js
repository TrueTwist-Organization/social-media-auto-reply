import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import webhookRoutes from './routes/webhook.js';
import settingsRoutes from './routes/settings.js';
import whatsappRoutes, { initWhatsAppClient } from './routes/whatsappAuth.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Auto-initialize WhatsApp
initWhatsAppClient();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/webhook', webhookRoutes);
app.use('/api/settings', settingsRoutes);
app.use('/api/whatsapp', whatsappRoutes);

// Health Check
app.get('/', (req, res) => {
  res.send('ChatFlow AI Backend Engine is Running... 🚀');
});

// Start Server
app.listen(PORT, () => {
  console.log(`\n==============================================`);
  console.log(`🚀 ChatFlow AI Backend Engine is Live!`);
  console.log(`📍 Port: ${PORT}`);
  console.log(`📍 Webhook URL: http://localhost:${PORT}/api/webhook`);
  console.log(`==============================================\n`);
});