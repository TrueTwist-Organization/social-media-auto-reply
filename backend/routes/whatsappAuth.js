import express from 'express';
import pkg from 'whatsapp-web.js';
const { Client, LocalAuth } = pkg;
import fs from 'fs';
import { getAIReply } from '../controllers/aiController.js';
import { getShopContext } from './settings.js';

const router = express.Router();

// Global State
let qrCodeData = null;
let clientStatus = 'DISCONNECTED'; // 'DISCONNECTED', 'QR_READY', 'AUTHENTICATED', 'READY'
let clientInstance = null;

// SSE Clients
let sseClients = [];

const sendSSEUpdate = () => {
    const phoneNumber = clientInstance?.info?.wid?.user || '';
    const payload = JSON.stringify({ type: 'STATUS', status: clientStatus, qr: qrCodeData, phone: phoneNumber });
    sseClients.forEach(client => client.res.write(`data: ${payload}\n\n`));
};

const broadcastMessage = (msgData) => {
    const payload = JSON.stringify({ type: 'NEW_MESSAGE', message: msgData });
    sseClients.forEach(client => client.res.write(`data: ${payload}\n\n`));
};

export const initWhatsAppClient = () => {
    console.log('--- Initializing WhatsApp Client ---');

    if (clientInstance) {
        console.log('Destroying existing client instance...');
        clientInstance.destroy();
    }

    const stableId = "sagun-saree-session";
    console.log(`Using Client ID: ${stableId}`);

    let localChromePath = undefined;
    if (fs.existsSync('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe')) {
        localChromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
    } else if (fs.existsSync('C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe')) {
        localChromePath = 'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe';
    }
    console.log(`Detected local Chrome path: ${localChromePath || 'None (Using default Chromium)'}`);

    clientInstance = new Client({
        authStrategy: new LocalAuth({ clientId: stableId }),
        webVersionCache: {
            type: 'remote',
            remotePath: 'https://raw.githubusercontent.com/wppconnect-team/wa-version/main/html/{version}.html',
            strict: false
        },
        puppeteer: {
            headless: true,
            args: [
                '--no-sandbox',
                '--disable-setuid-sandbox',
                '--disable-extensions',
                '--disable-gpu',
                '--disable-dev-shm-usage',
                '--no-first-run',
                '--no-zygote',
                '--disable-blink-features=AutomationControlled',
                '--user-agent=Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36'
            ],
            protocolTimeout: 120000,
            executablePath: localChromePath || process.env.CHROME_PATH || undefined
        }
    });

    console.log('Client instance created. Registering event listeners...');

    clientInstance.on('qr', (qr) => {
        console.log('✅ QR Code Received!');
        qrCodeData = qr;
        clientStatus = 'QR_READY';
        sendSSEUpdate();
    });

    clientInstance.on('authenticated', () => {
        console.log('✅ WhatsApp Authenticated!');
        clientStatus = 'AUTHENTICATED';
        qrCodeData = null;
        sendSSEUpdate();
    });

    clientInstance.on('auth_failure', msg => {
        console.error('❌ WhatsApp Authentication Failure:', msg);
        clientStatus = 'DISCONNECTED';
        sendSSEUpdate();
    });

    clientInstance.on('ready', async () => {
        console.log('🚀 WhatsApp Client is Ready!');
        clientStatus = 'READY';

        // Fetch recent chats to send with the READY status
        let initialChats = [];
        try {
            console.log('Fetching initial chats...');
            const allChats = await clientInstance.getChats();
            const activeChats = allChats.filter(c => !c.isGroup).slice(0, 10);
            initialChats = await Promise.all(activeChats.map(async chat => {
                const msgs = await chat.fetchMessages({ limit: 5 });
                return {
                    id: chat.id._serialized,
                    name: chat.name || chat.id.user || 'Unknown User',
                    platform: 'whatsapp',
                    initial: (chat.name || chat.id.user || 'U').charAt(0).toUpperCase(),
                    messages: msgs.map(m => ({
                        id: m.id._serialized,
                        text: m.body || (m.hasMedia ? '[Media]' : ''),
                        sender: m.fromMe ? 'business' : 'user',
                        time: new Date(m.timestamp * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                    }))
                };
            }));
            console.log(`Successfully fetched ${initialChats.length} chats.`);
        } catch (err) {
            console.error('Error fetching initial chats:', err);
        }

        const phoneNumber = clientInstance.info?.wid?.user || '';
        const payload = JSON.stringify({
            type: 'STATUS',
            status: clientStatus,
            qr: null,
            phone: phoneNumber,
            chats: initialChats
        });
        sseClients.forEach(client => client.res.write(`data: ${payload}\n\n`));
    });

    clientInstance.on('disconnected', (reason) => {
        console.log('❌ WhatsApp Client Disconnected:', reason);
        clientStatus = 'DISCONNECTED';
        qrCodeData = null;
        sendSSEUpdate();
        // Don't auto-initialize here to prevent infinite loops if something is wrong
        // clientInstance.initialize(); 
    });

    clientInstance.on('loading_screen', (percent, message) => {
        console.log('Loading Screen:', percent, message);
    });

    clientInstance.on('message', async (msg) => {
        console.log(`New WhatsApp Message from ${msg.from}: ${msg.body}`);

        // Broadcast incoming message to frontend
        broadcastMessage({
            chatId: msg.from,
            id: msg.id._serialized,
            text: msg.body,
            sender: 'user',
            time: new Date(msg.timestamp * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        });

        // Don't reply to status broadcasts or groups
        if (msg.from === 'status@broadcast' || msg.from.includes('@g.us')) return;

        try {
            // Intent Detection (matching the previous webhook logic)
            const detectIntent = (text) => {
                const content = text.toLowerCase();
                if (/order|book|interested|yes send|karna hai/.test(content)) return 'Hot Lead';
                if (/call|complaint|problem|refund|talk to human|help/.test(content)) return 'Human Handover';
                if (/timing|address|location|contact|price|kitne|kya hai/.test(content)) return 'FAQ Query';
                return 'General Query';
            };

            const intent = detectIntent(msg.body);
            console.log(`Detected Intent: ${intent}`);

            // Dynamic Shop Context from settings
            const shop = getShopContext();

            // Get AI Reply
            const aiReply = await getAIReply(msg.body, shop);

            // If the AI decides this is a meaningless message
            if (aiReply === 'IGNORE' || aiReply === 'IGNORE_MESSAGE') {
                console.log(`Ignored message from ${msg.from}`);
                return;
            }

            // Send reply
            const sentMsg = await clientInstance.sendMessage(msg.from, aiReply);
            console.log(`Sent AI Reply to ${msg.from}: ${aiReply}`);

            // Broadcast outgoing AI message
            broadcastMessage({
                chatId: msg.from,
                id: sentMsg.id._serialized,
                text: aiReply,
                sender: 'business',
                time: new Date(sentMsg.timestamp * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            });

        } catch (error) {
            console.error('Error handling incoming message:', error);
        }
    });

    let retryCount = 0;
    const maxRetries = 5;
    const startClient = () => {
        console.log(`Calling clientInstance.initialize() [Attempt ${retryCount + 1}/${maxRetries}]...`);
        clientInstance.initialize().catch(err => {
            console.error('❌ Failed to initialize WhatsApp client:', err);
            if (retryCount < maxRetries) {
                retryCount++;
                console.log(`Retrying in 5 seconds...`);
                setTimeout(startClient, 5000);
            } else {
                console.error('❌ Max initialization retries reached. WhatsApp client stopped.');
            }
        });
    };
    startClient();
};

// Start client via index.js or manual endpoints

// --- ROUTES ---

// SSE Endpoint for frontend
router.get('/stream', (req, res) => {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    // Add client
    sseClients.push({ id: Date.now(), res });

    // Send immediate status with type for consistent handling
    const phoneNumber = clientInstance?.info?.wid?.user || '';
    res.write(`data: ${JSON.stringify({ type: 'STATUS', status: clientStatus, qr: qrCodeData, phone: phoneNumber })}\n\n`);

    req.on('close', () => {
        sseClients = sseClients.filter(c => c.res !== res);
    });
});

// Manual restart endpoint
router.post('/restart', (req, res) => {
    clientStatus = 'DISCONNECTED';
    qrCodeData = null;
    sendSSEUpdate();
    initWhatsAppClient();
    res.json({ success: true, message: 'Restarting WhatsApp Client' });
});

// Fetch Real Chats endpoint
router.get('/chats', async (req, res) => {
    if (!clientInstance || clientStatus !== 'READY') {
        return res.status(400).json({ error: 'WhatsApp client is not ready' });
    }

    try {
        const allChats = await clientInstance.getChats();
        // Filter out groups, get top 10
        const activeChats = allChats.filter(c => !c.isGroup).slice(0, 10);

        let formattedContacts = await Promise.all(activeChats.map(async chat => {
            const msgs = await chat.fetchMessages({ limit: 5 }); // Limit to 5 for speed

            return {
                id: chat.id._serialized,
                name: chat.name || chat.id.user || 'Unknown User',
                platform: 'whatsapp',
                initial: (chat.name || chat.id.user || 'U').charAt(0).toUpperCase(),
                messages: msgs.map(m => ({
                    id: m.id._serialized,
                    text: m.body || (m.hasMedia ? '[Media]' : ''),
                    sender: m.fromMe ? 'business' : 'user',
                    time: new Date(m.timestamp * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                }))
            };
        }));

        res.json(formattedContacts);
    } catch (error) {
        console.error('Error fetching chats:', error);
        res.status(500).json({ error: error.message });
    }
});

// Logout endpoint
router.post('/logout', async (req, res) => {
    if (clientInstance) {
        try {
            await clientInstance.logout();
            clientStatus = 'DISCONNECTED';
            qrCodeData = null;
            sendSSEUpdate();
            initWhatsAppClient();
            res.json({ success: true, message: 'Logged out successfully' });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    } else {
        res.status(400).json({ error: "Client not running" });
    }
});

// Send Manual Message
router.post('/send-message', async (req, res) => {
    const { chatId, message } = req.body;
    if (!clientInstance || clientStatus !== 'READY') {
        return res.status(400).json({ error: 'WhatsApp client is not ready' });
    }
    try {
        await clientInstance.sendMessage(chatId, message);
        res.json({ success: true });
    } catch (error) {
        console.error('Error sending message:', error);
        res.status(500).json({ error: error.message });
    }
});
export default router;
