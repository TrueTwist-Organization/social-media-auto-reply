import React, { useState, useEffect, useRef } from 'react';
import {
  MessageSquare, Zap, Settings, BarChart2, Users, Folder, Bot,
  LogOut, Plus, Search, CheckCircle, Clock, AlertCircle, Send,
  Megaphone, Tag, Store, Save, Edit2, X, Sparkles, UserPlus, HelpCircle,
  TrendingUp, MousePointer2, PieChart, Globe, LayoutDashboard, Smartphone,
  Download, Copy, Trash2, Share2, Calendar, Filter, Image as ImageIcon,
  Type, Palette, Layers, Lock, Unlock, Undo, Redo, Maximize2, MoreHorizontal,
  Mail, ArrowRight, Check, ChevronRight, Square, Scissors, ZoomIn, ZoomOut,
  AlignLeft, AlignCenter, AlignRight, Bold, Italic, Type as TypeIcon,
  Layout, Image as PhotoIcon, Palette as BrandIcon, Upload, Move,
  FileDown, Play, FileText, ChevronDown, CheckCheck, RefreshCw, Shield, Menu
} from 'lucide-react';
import { GoogleGenerativeAI } from "@google/generative-ai";
import { useLanguage } from './LanguageContext';
import { QRCodeSVG } from 'qrcode.react';
import { API_BASE } from './config';
import './Dashboard.css';
import './WhatsAppWeb.css';

const Instagram = (props) => (
  <svg {...props} width={props.size || 24} height={props.size || 24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const Facebook = (props) => (
  <svg {...props} width={props.size || 24} height={props.size || 24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);

// --- PROFESSIONAL DESIGN ENGINE CONSTANTS ---

const ASSET_TYPES = [
  { id: 'templates', icon: Layout, label: 'Templates' },
  { id: 'text', icon: TypeIcon, label: 'Text' },
  { id: 'photos', icon: PhotoIcon, label: 'Photos' },
  { id: 'elements', icon: Square, label: 'Elements' },
  { id: 'uploads', icon: Upload, label: 'Uploads' },
  { id: 'brand', icon: BrandIcon, label: 'Brand Kit' },
  { id: 'ai', icon: Sparkles, label: 'AI Generate' },
  { id: 'layers', icon: Layers, label: 'Layers' },
];

const INDUSTRIES = ['Beauty', 'Clothing', 'Furniture', 'Electronics', 'Food', 'Coaching', 'Local Shop'];
const GOALS = ['Sale', 'Discount', 'Festival', 'Launch', 'Reminder', 'Offer'];
const STYLES = ['Luxury', 'Minimal', 'Bold', 'Modern', 'Festive'];

const DEFAULT_FONTS = [
  'Inter', 'Playfair Display', 'Montserrat', 'Roboto', 'Oswald', 'Poppins'
];

// --- MOCK STRUCTURED TEMPLATES ---

const MASTER_TEMPLATES = [
  {
    id: 't1', title: 'Fashion Story Collage', tag: 'Fashion',
    previewImg: '',
    bgImg: '',
    canvas: { w: 1080, h: 1920, bg: '#f1ebde' },
    layers: [
      { id: 'img3', type: 'image', content: 'https://media-public.canva.com/ekmK4/MAEyCaekmK4/1/s.jpg', style: { x: 77, y: 19, width: 480, height: 747, borderRadius: 0, opacity: 1 } },
      { id: 'img1', type: 'image', content: 'https://media-public.canva.com/BBBjo/MAEyCXBBBjo/1/s.jpg', style: { x: 26, y: 66, width: 561, height: 965, borderRadius: 0, opacity: 1 } },
      { id: 'img2', type: 'image', content: 'https://media-public.canva.com/V87NA/MAEyCTV87NA/1/s.jpg', style: { x: 77, y: 77, width: 478, height: 536, borderRadius: 0, opacity: 1 } },
      { id: 't_special', type: 'text', content: 'Special\nOffer', style: { x: 26, y: 16, fontSize: 120, fontWeight: 400, color: '#40291e', fontFamily: 'Playfair Display', textAlign: 'left', width: 500 } },
      { id: 't_upto', type: 'text', content: 'up to', style: { x: 77, y: 44, fontSize: 52, fontWeight: 400, color: '#40291e', fontFamily: 'Inter', textAlign: 'center' } },
      { id: 'l_line', type: 'text', content: '', style: { x: 77, y: 46, width: 212, height: 4, bg: '#40291e', fontSize: 0 } },
      { id: 't_50', type: 'text', content: '50%', style: { x: 77, y: 52, fontSize: 130, fontWeight: 700, color: '#40291e', fontFamily: 'Playfair Display', textAlign: 'center' } },
      { id: 't_site', type: 'text', content: '@reallygreatsite', style: { x: 77, y: 60, fontSize: 24, fontWeight: 400, color: '#40291e', fontFamily: 'Inter', textAlign: 'center' } },
      { id: 'bg_bottom', type: 'text', content: '', style: { x: 50, y: 96, width: 1080, height: 128, bg: '#d4bb8e', fontSize: 0 } }
    ]
  },
  {
    id: 't2', title: 'Seasonal Beauty Offer', tag: 'Beauty',
    previewImg: '', bgImg: '',
    canvas: { w: 1080, h: 1080, bg: '#FDFBF7' },
    layers: [
      { id: 'b_t1', type: 'text', content: 'SEASONAL', style: { x: 50, y: 14, fontSize: 140, fontWeight: 900, color: '#3E2A1D', fontFamily: 'Oswald', textAlign: 'center', width: 900 } },
      { id: 'b_t2', type: 'text', content: 'OFFER', style: { x: 25, y: 26, fontSize: 140, fontWeight: 900, color: '#3E2A1D', fontFamily: 'Oswald', textAlign: 'center', width: 500 } },
      { id: 'b_badge', type: 'text', content: '30%\nOFF', style: { x: 80, y: 24, fontSize: 48, fontWeight: 700, color: '#FDFBF7', bg: '#3E2A1D', fontFamily: 'Playfair Display', textAlign: 'center', width: 180, height: 180, borderRadius: 100 } },
      { id: 'b_img1', type: 'image', content: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400', style: { x: 20, y: 55, width: 300, height: 350, borderRadius: 0, opacity: 1 } },
      { id: 'b_img2', type: 'image', content: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=400', style: { x: 50, y: 55, width: 300, height: 350, borderRadius: 0, opacity: 1 } },
      { id: 'b_img3', type: 'image', content: 'https://images.unsplash.com/photo-1627384113972-f4c0392fe5aa?w=400', style: { x: 80, y: 55, width: 300, height: 350, borderRadius: 0, opacity: 1 } },
      { id: 'b_desc', type: 'text', content: 'SUMMER IS THE PERFECT TIME TO REFRESH YOUR BEAUTY ROUTINE. INDULGE IN SOME SELF CARE.', style: { x: 50, y: 80, fontSize: 18, fontWeight: 600, color: '#3E2A1D', fontFamily: 'Inter', textAlign: 'center', width: 800 } },
      { id: 'b_btn1', type: 'text', content: 'NEW PRODUCT', style: { x: 22, y: 88, width: 200, height: 45, bg: '#FDFBF7', color: '#3E2A1D', fontSize: 14, fontWeight: 700, borderRadius: 50 } },
      { id: 'b_btn2', type: 'button', content: 'www.reallygreatsite.com', style: { x: 50, y: 88, width: 300, height: 45, bg: '#3E2A1D', color: '#FFF', fontSize: 14, fontWeight: 700, borderRadius: 50 } },
      { id: 'b_btn3', type: 'text', content: 'BUY NOW', style: { x: 78, y: 88, width: 200, height: 45, bg: '#FDFBF7', color: '#3E2A1D', fontSize: 14, fontWeight: 700, borderRadius: 50 } }
    ]
  },
  {
    id: 't3', title: 'Modern Furniture Sale', tag: 'Furniture',
    previewImg: '', bgImg: '',
    canvas: { w: 1080, h: 1350, bg: '#EFEBE6' },
    layers: [
      { id: 'f_bg2', type: 'text', content: '', style: { x: 50, y: 50, width: 850, height: 1100, bg: '#FFFFFF', fontSize: 0 } },
      { id: 'f_t1', type: 'text', content: 'MODERN FURNITURE', style: { x: 30, y: 15, fontSize: 20, fontWeight: 400, color: '#5C544D', fontFamily: 'Inter', textAlign: 'left', width: 400 } },
      { id: 'f_t2', type: 'text', content: 'SALE', style: { x: 28, y: 22, fontSize: 130, fontWeight: 400, color: '#332E2A', fontFamily: 'Playfair Display', textAlign: 'left', width: 400 } },
      { id: 'f_img1', type: 'image', content: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600', style: { x: 73, y: 25, width: 350, height: 400, borderRadius: 0, opacity: 1 } },
      { id: 'f_img2', type: 'image', content: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600', style: { x: 27, y: 60, width: 350, height: 450, borderRadius: 0, opacity: 1 } },
      { id: 'f_img3', type: 'image', content: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600', style: { x: 73, y: 55, width: 350, height: 350, borderRadius: 0, opacity: 1 } },
      { id: 'f_t3', type: 'text', content: '50%', style: { x: 73, y: 73, fontSize: 110, fontWeight: 400, color: '#332E2A', fontFamily: 'Playfair Display', textAlign: 'center' } },
      { id: 'f_t4', type: 'text', content: 'NEVER SEEN BEFORE', style: { x: 73, y: 80, fontSize: 18, fontWeight: 400, color: '#5C544D', fontFamily: 'Inter', textAlign: 'center' } },
      { id: 'f_btn', type: 'button', content: 'SHOP NOW', style: { x: 73, y: 86, width: 220, height: 50, bg: '#A39182', color: '#FFF', fontSize: 16, fontWeight: 600, borderRadius: 0 } }
    ]
  },
  {
    id: 't4', title: 'Special Big Sale', tag: 'Promo',
    previewImg: '', bgImg: '',
    canvas: { w: 1080, h: 1080, bg: '#FF9E00' },
    layers: [
      { id: 's_bg_circle', type: 'text', content: '', style: { x: 50, y: 50, width: 900, height: 900, bg: '#FFB703', borderRadius: 500, fontSize: 0 } },
      { id: 's_t1', type: 'text', content: 'SPECIAL', style: { x: 50, y: 25, fontSize: 72, fontWeight: 900, color: '#FFFFFF', fontFamily: 'Montserrat', textAlign: 'center', width: 600 } },
      { id: 's_t2', type: 'text', content: 'BIG\nSALE', style: { x: 50, y: 45, fontSize: 180, fontWeight: 900, color: '#FFFFFF', fontFamily: 'Montserrat', textAlign: 'center', width: 900 } },
      { id: 's_badge', type: 'text', content: 'UP TO\n50%', style: { x: 80, y: 70, fontSize: 36, fontWeight: 900, color: '#FFF', bg: '#D00000', fontFamily: 'Montserrat', textAlign: 'center', width: 160, height: 160, borderRadius: 100 } },
      { id: 's_img1', type: 'image', content: 'https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=800', style: { x: 45, y: 75, width: 500, height: 350, borderRadius: 20, opacity: 1 } },
      { id: 's_btn', type: 'button', content: 'www.reallygreatsite.com', style: { x: 50, y: 92, width: 400, height: 50, bg: '#000', color: '#FFF', fontSize: 18, fontWeight: 700, borderRadius: 50 } }
    ]
  },
  {
    id: 't5', title: 'Giveaway Time', tag: 'Promo',
    previewImg: '', bgImg: '',
    canvas: { w: 1080, h: 1080, bg: '#6A040F' },
    layers: [
      { id: 'g_t1', type: 'text', content: "IT'S TIME FOR", style: { x: 50, y: 15, fontSize: 42, fontWeight: 900, color: '#FFBA08', fontFamily: 'Montserrat', textAlign: 'center', width: 800 } },
      { id: 'g_t2', type: 'text', content: 'GIVEAWAY', style: { x: 50, y: 28, fontSize: 130, fontWeight: 900, color: '#FFFFFF', fontFamily: 'Montserrat', textAlign: 'center', width: 900 } },
      { id: 'g_img1', type: 'image', content: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=800', style: { x: 50, y: 60, width: 550, height: 450, borderRadius: 20, opacity: 1 } },
      { id: 'g_btn1', type: 'button', content: 'Follow', style: { x: 25, y: 88, width: 220, height: 50, bg: '#FFBA08', color: '#000', fontSize: 16, fontWeight: 700, borderRadius: 50 } },
      { id: 'g_btn2', type: 'button', content: 'Like & Share', style: { x: 50, y: 88, width: 220, height: 50, bg: '#FFBA08', color: '#000', fontSize: 16, fontWeight: 700, borderRadius: 50 } },
      { id: 'g_btn3', type: 'button', content: 'Tag Friends', style: { x: 75, y: 88, width: 220, height: 50, bg: '#FFBA08', color: '#000', fontSize: 16, fontWeight: 700, borderRadius: 50 } }
    ]
  }
];

// Configuration for n8n Webhook
const N8N_WEBHOOK_URL = "http://localhost:5678/webhook-test/whatsapp"; // Default n8n local dev URL

const formatPhone = (phone) => {
  if (!phone) return '';
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 10) {
    return `+91 ${cleaned.slice(0, 5)} ${cleaned.slice(5)}`;
  }
  if (cleaned.startsWith('91') && cleaned.length === 12) {
    return `+91 ${cleaned.slice(2, 7)} ${cleaned.slice(7)}`;
  }
  return phone.startsWith('+') ? phone : `+${phone}`;
};

// --- MAIN DASHBOARD ---

function Dashboard({ onLogout, onBackToWebsite }) {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState(() => {
    return localStorage.getItem('chatflow_dashboard_tab') || 'overview';
  });
  const [inboxChannel, setInboxChannel] = useState(() => {
    return localStorage.getItem('chatflow_inbox_channel') || 'whatsapp';
  });
  const [viewMode, setViewMode] = useState(() => {
    return localStorage.getItem('chatflow_dashboard_view_mode') || 'library';
  });
  const [notification, setNotification] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // WhatsApp Real Integration State
  const [waStatus, setWaStatus] = useState('DISCONNECTED');
  const [waQrCode, setWaQrCode] = useState(null);

  useEffect(() => {
    // SSE for WhatsApp Web Status
    const sse = new EventSource(`${API_BASE}/api/whatsapp/stream`);
    sse.onmessage = (e) => {
      try {
        const data = JSON.parse(e.data);

        if (data.type === 'NEW_MESSAGE') {
          setContacts(prev => {
            const contactsCopy = [...prev];
            const newMsg = data.message;
            let chatIndex = contactsCopy.findIndex(c => c.id === newMsg.chatId && c.platform === 'whatsapp');
            if (chatIndex >= 0) {
              contactsCopy[chatIndex] = {
                ...contactsCopy[chatIndex],
                messages: [...contactsCopy[chatIndex].messages, newMsg]
              };
              // Move chat to the top
              const chat = contactsCopy.splice(chatIndex, 1)[0];
              contactsCopy.unshift(chat);
            } else {
              // Create new contact if not found
              contactsCopy.unshift({
                id: newMsg.chatId,
                name: newMsg.chatId.split('@')[0] || newMsg.chatId,
                platform: 'whatsapp',
                initial: (newMsg.chatId.charAt(0) || 'U').toUpperCase(),
                messages: [newMsg]
              });
            }
            return contactsCopy;
          });
        } else {
          // STATUS update
          if (data.status) setWaStatus(data.status);
          if (data.qr !== undefined) setWaQrCode(data.qr);

          if (data.phone) {
            setContacts(prev => prev.map(c => {
              if (c.platform === 'whatsapp' && (c.name === '+91 98765 43210' || c.id === 1)) {
                return { ...c, name: formatPhone(data.phone) };
              }
              return c;
            }));
          }

          // Fast Sync: Load chats if provided in the status update
          if (data.chats && Array.isArray(data.chats)) {
            setContacts(prev => {
              const otherPlatforms = prev.filter(c => c.platform !== 'whatsapp');
              return [...data.chats, ...otherPlatforms];
            });
            if (data.chats.length > 0) setActiveContactId(data.chats[0].id);
          }

          // Update onboarding status
          if (data.status === 'READY' || data.status === 'AUTHENTICATED') {
            setOnboardingData(prev => {
              if (!prev) return prev;
              const updated = {
                ...prev,
                whatsapp: { ...prev.whatsapp, connected: true, phone: data.phone || prev.whatsapp.phone }
              };
              localStorage.setItem('chatflow_current_user', JSON.stringify(updated));
              return updated;
            });

            // Fallback fetch if chats weren't in the status message
            if (data.status === 'READY' && (!data.chats || data.chats.length === 0)) {
              fetch(`${API_BASE}/api/whatsapp/chats`)
                .then(res => res.json())
                .then(chats => {
                  if (!chats.error && Array.isArray(chats)) {
                    setContacts(prev => [...chats, ...prev.filter(c => c.platform !== 'whatsapp')]);
                    if (chats.length > 0) setActiveContactId(chats[0].id);
                  }
                })
                .catch(console.error);
            }
          } else if (data.status === 'QR_READY' || data.status === 'DISCONNECTED') {
            setOnboardingData(prev => prev ? { ...prev, whatsapp: { ...prev.whatsapp, connected: false } } : prev);
          }
        }
      } catch (err) { }
    };
    return () => sse.close();
  }, []);

  // Settings Toggles State
  const [prefSettings, setPrefSettings] = useState({
    chatWidget: true,
    darkMode: true,
    emailAlerts: true
  });
  const [geminiApiKey, setGeminiApiKey] = useState(() => {
    return localStorage.getItem('gemini_api_key') || 'AIzaSyDxIKWRINAzYxwaorotN7se6CP1_0uPr5Q';
  });
  const [settingsTab, setSettingsTab] = useState('profile');

  // Editor & Canvas State
  const [userTemplates, setUserTemplates] = useState(() => {
    const saved = localStorage.getItem('userTemplates');
    return saved ? JSON.parse(saved) : MASTER_TEMPLATES;
  });
  const [currentTemplate, setCurrentTemplate] = useState(() => {
    const saved = localStorage.getItem('chatflow_current_template');
    return saved ? JSON.parse(saved) : null;
  });
  const [selectedId, setSelectedId] = useState(null);
  const [zoom, setZoom] = useState(0.4);
  const [activeAssetTab, setActiveAssetTab] = useState('templates');
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [wizardStep, setWizardStep] = useState(1);
  const [wizardSelection, setWizardSelection] = useState({ industry: '', goal: '', style: '' });
  const [dragState, setDragState] = useState(null);

  // Sync dashboard state to localStorage
  useEffect(() => {
    localStorage.setItem('chatflow_dashboard_tab', activeTab);
  }, [activeTab]);

  useEffect(() => {
    localStorage.setItem('chatflow_inbox_channel', inboxChannel);
  }, [inboxChannel]);

  useEffect(() => {
    localStorage.setItem('chatflow_dashboard_view_mode', viewMode);
  }, [viewMode]);

  useEffect(() => {
    if (currentTemplate) {
      localStorage.setItem('chatflow_current_template', JSON.stringify(currentTemplate));
    } else {
      localStorage.removeItem('chatflow_current_template');
    }
  }, [currentTemplate]);

  // Keyboard Delete & Drag/Resize Engine
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.key === 'Delete' || e.key === 'Backspace') && selectedId && e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
        setCurrentTemplate(prev => {
          if (!prev) return prev;
          return { ...prev, layers: prev.layers.filter(l => l.id !== selectedId) };
        });
        setSelectedId(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedId]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!dragState || !currentTemplate) return;

      const dx = (e.clientX - dragState.startX) / zoom;
      const dy = (e.clientY - dragState.startY) / zoom;

      const layer = currentTemplate.layers.find(l => l.id === dragState.id);
      if (!layer) return;

      if (dragState.type === 'move') {
        const dxPct = (dx / currentTemplate.canvas.w) * 100;
        const dyPct = (dy / currentTemplate.canvas.h) * 100;
        setCurrentTemplate(prev => ({
          ...prev,
          layers: prev.layers.map(l => l.id === dragState.id ? {
            ...l,
            style: { ...l.style, x: dragState.initX + dxPct, y: dragState.initY + dyPct }
          } : l)
        }));
      } else if (dragState.type === 'resize') {
        const h = dragState.handle;
        let dWidth = 0;

        // Since element is centered via transform, dragging a side by dx increases width by 2*dx
        if (h.includes('r')) dWidth = dx * 2;
        if (h.includes('l')) dWidth = -dx * 2;

        if (layer.type === 'text') {
          const scale = 1 + (dWidth / (dragState.initWidth || 200));
          const newFontSize = Math.max(10, dragState.initFontSize * scale);
          setCurrentTemplate(prev => ({
            ...prev,
            layers: prev.layers.map(l => l.id === dragState.id ? {
              ...l,
              style: { ...l.style, fontSize: newFontSize, width: dragState.initWidth * scale }
            } : l)
          }));
        } else {
          const newW = Math.max(20, (dragState.initWidth || 100) + dWidth);
          const scale = newW / (dragState.initWidth || 100);
          const newH = Math.max(20, (dragState.initHeight || 100) * scale);

          setCurrentTemplate(prev => ({
            ...prev,
            layers: prev.layers.map(l => l.id === dragState.id ? {
              ...l,
              style: { ...l.style, width: newW, height: newH }
            } : l)
          }));
        }
      }
    };

    const handleMouseUp = () => setDragState(null);

    if (dragState) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    }
  }, [dragState, zoom, currentTemplate]);

  // Onboarding Data
  const [onboardingData, setOnboardingData] = useState(null);

  useEffect(() => {
    const savedData = localStorage.getItem('chatflow_current_user');
    if (savedData) {
      const parsed = JSON.parse(savedData);
      setOnboardingData(parsed);
    }
  }, []);

  // Chat Simulation State
  const [contacts, setContacts] = useState([
    {
      id: 1, platform: 'whatsapp', name: '+91 98765 43210', initial: 'R', messages: [
        { id: 1, sender: 'customer', text: 'Namaste! Kya aapke paas naya collection aaya hai?', time: '10:30 AM' }
      ]
    },
    {
      id: 2, platform: 'whatsapp', name: '+91 99887 76655', initial: 'S', messages: [
        { id: 1, sender: 'customer', text: 'Price kya hai?', time: '09:15 AM' },
        { id: 2, sender: 'business', text: 'Hamari starting price ₹1499 hai.', time: '09:16 AM' }
      ]
    },
    { id: 3, platform: 'whatsapp', name: '+91 88776 65544', initial: 'K', messages: [] },
    {
      id: 4, platform: 'instagram', name: '@fashion_lover', initial: 'F', messages: [
        { id: 1, sender: 'customer', text: 'Hey, I saw your recent reel! Is that dress available in M size?', time: '11:00 AM' }
      ]
    },
    {
      id: 5, platform: 'facebook', name: 'Rahul Sharma', initial: 'R', messages: [
        { id: 1, sender: 'customer', text: 'Store location please', time: '10:00 AM' }
      ]
    }
  ]);
  const [activeContactId, setActiveContactId] = useState(1);
  const [chatInput, setChatInput] = useState('');
  const [isBotThinking, setIsBotThinking] = useState(false);
  const [showMobileChat, setShowMobileChat] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [contacts, isBotThinking]);

  const showToast = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const triggerCampaign = async (template) => {
    showToast(`🚀 Sending "${template.title}" to all customers...`);

    // Simulate sending to everyone in the inbox!
    setTimeout(() => {
      const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

      const templateMsg = {
        id: Date.now(),
        sender: 'business',
        isTemplate: true,
        templateData: template,
        text: ``,
        time: timeNow
      };

      setContacts(prev => prev.map(c => ({
        ...c,
        messages: [...c.messages, templateMsg]
      })));

      showToast(`✅ "${template.title}" successfully sent to all contacts!`);
    }, 1500);

    // Attempt to hit n8n silently in the background
    try {
      fetch(N8N_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'send_campaign',
          templateId: template.id,
          title: template.title,
          content: template.layers.map(l => l.content).join(' | '),
          channel: 'whatsapp',
          timestamp: new Date().toISOString()
        })
      }).catch(e => console.log('n8n offline (expected in demo)'));
    } catch (e) { }
  };

  const sendRealMessage = async (text) => {
    if (!text.trim()) return;

    const activeContact = contacts.find(c => c.id === activeContactId);
    if (!activeContact || activeContact.platform !== 'whatsapp') {
      // Fallback to simulation if not a real whatsapp contact
      simulateIncomingMessage(text);
      return;
    }

    const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newMsg = { id: Date.now(), sender: 'business', text: text, time: timeNow };

    // Optimistically add to UI
    setContacts(prev => prev.map(c =>
      c.id === activeContactId ? { ...c, messages: [...c.messages, newMsg] } : c
    ));
    setChatInput('');

    try {
      await fetch(`${API_BASE}/api/whatsapp/send-message`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chatId: activeContact.id,
          message: text
        })
      });
    } catch (error) {
      console.error("Error sending real message:", error);
      showToast("Failed to send message to WhatsApp");
    }
  };

  const simulateIncomingMessage = async (text, isImage = false) => {
    if (!text.trim() && !isImage) return;

    const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newMsg = { id: Date.now(), sender: 'customer', text: isImage ? `📷 [Image Attached] ${text}` : text, time: timeNow };

    setContacts(prev => prev.map(c =>
      c.id === activeContactId ? { ...c, messages: [...c.messages, newMsg] } : c
    ));
    setChatInput('');
    setIsBotThinking(true);

    try {
      if (!geminiApiKey || geminiApiKey.trim() === '') {
        throw new Error('No API Key');
      }

      const businessName = onboardingData?.user?.businessName || onboardingData?.company || "Our Business";
      const industry = onboardingData?.industry || "Retail/Services";

      const activeContact = contacts.find(c => c.id === activeContactId);
      // Grab the last 4 messages for context (plus the new one just sent)
      const recentMessages = activeContact ? activeContact.messages.slice(-4) : [];
      const historyText = recentMessages.map(m => `${m.sender === 'business' ? 'Agent' : 'Customer'}: ${m.text}`).join('\n');

      const systemPrompt = `You are an intelligent, friendly customer support AI agent for a company named "${businessName}" operating in the "${industry}" industry.
      The customer just sent a new message: "${text}".
      
      Recent conversation history:
      ${historyText}
      
      CRITICAL INSTRUCTIONS:
      1. Provide a highly accurate, professional answer that makes sense for a business in the ${industry} industry.
      2. If they ask what you sell or do, give a realistic example of products/services for your industry.
      3. ALWAYS reply in the exact same language the customer used.
      4. Do not use generic fallbacks. Be confident and helpful.
      5. Keep the response concise (1-3 sentences maximum).`;

      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${geminiApiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: systemPrompt }] }]
        })
      });

      if (!response.ok) {
        throw new Error('API Request Failed');
      }

      const data = await response.json();
      const aiReply = data.candidates[0].content.parts[0].text;

      const botMsg = { id: Date.now() + 1, sender: 'business', text: aiReply.trim(), time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };

      setContacts(prev => prev.map(c =>
        c.id === activeContactId ? { ...c, messages: [...c.messages, botMsg] } : c
      ));

    } catch (error) {
      console.error("Gemini API Error:", error);
      setTimeout(() => {
        const lowerText = text.toLowerCase();
        let aiReply = "IGNORE_MESSAGE";

        // Price related
        if (/price|rate|cost|kitne|paisa|kitna|rupay|rupe|pricee|prize/.test(lowerText)) {
          aiReply = `Ji, hamari starting price ₹899 se shuru hoti hai. Silk sarees ₹2,499 se ₹15,000 tak hain. Aapko kis type ki saree dekhni hai?`;
        } else if (/saree|suit|lehenga|collection|dikhao|chahie|chahiye|need|available|stock|show|design/.test(lowerText)) {
          aiReply = `Ji, hamare paas Printed, Silk, Banarasi, aur Party wear sarees ka bahut accha collection hai. Aapko kis type ki saree dekhni hai? Aap humein photo bhej sakte hain!`;
        } else if (/time|timing|khula|open|close|kab|baje|timeing/.test(lowerText)) {
          aiReply = `Hamari shop subah 10:00 AM se raat 9:30 PM tak daily khuli rehti hai. Aap kabhi bhi aa sakte hain! 🙏`;
        } else if (/location|kahan|address|delivery|shipping|pahunche|kaha|loc/.test(lowerText)) {
          aiReply = `Ji, hamari shop Main Market mein hai. Local delivery bhi available hai, kripya apna location share karein.`;
        } else if (/hi|hello|namaste|helo|hey|hy|hii|hey|hallo|hyy|hie/.test(lowerText)) {
          aiReply = `Namaste! 🙏 Sagun Saree AI Assistant mein aapka swagat hai. Main aapki kya madad kar sakta hoon?`;
        }

        if (aiReply !== "IGNORE_MESSAGE") {
          const botMsg = { id: Date.now() + 1, sender: 'business', text: aiReply, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
          setContacts(prev => prev.map(c =>
            c.id === activeContactId ? { ...c, messages: [...c.messages, botMsg] } : c
          ));
        }
        setIsBotThinking(false);
      }, 1000);
      return;
    }

    setIsBotThinking(false);
  };

  const handleEdit = (tmp) => {
    setCurrentTemplate(JSON.parse(JSON.stringify(tmp))); // Deep clone for safe editing
    setViewMode('editor');
    setSelectedId(null);
  };

  const updateLayer = (id, updates) => {
    setCurrentTemplate(prev => ({
      ...prev,
      layers: prev.layers.map(l => l.id === id ? { ...l, style: { ...l.style, ...updates } } : l)
    }));
  };

  const updateLayerContent = (id, content) => {
    setCurrentTemplate(prev => ({
      ...prev,
      layers: prev.layers.map(l => l.id === id ? { ...l, content } : l)
    }));
  };

  const addLayer = (type, contentOverride = null, styleOverride = {}) => {
    const newId = `l_${Date.now()}`;
    const newLayer = {
      id: newId,
      type,
      content: contentOverride || (type === 'text' ? 'Naya Headline likhein' : type === 'button' ? 'Click Karein' : '/beauty_bg.png'),
      style: {
        x: 50, y: 50, fontSize: 32, fontWeight: 700, color: '#000', bg: type === 'button' ? '#00d4ff' : 'transparent',
        fontFamily: 'Inter', textAlign: 'center', width: type === 'button' ? 240 : (type === 'image' ? 300 : 400), height: type === 'button' ? 60 : (type === 'image' ? 300 : 'auto'),
        opacity: 1, borderRadius: type === 'button' ? 8 : (type === 'image' ? 10 : 0),
        ...styleOverride
      }
    };
    setCurrentTemplate(prev => ({ ...prev, layers: [...prev.layers, newLayer] }));
    setSelectedId(newId);
  };

  // --- SUB-COMPONENTS & RENDERERS ---

  const renderWizard = () => (
    <div className="wizard-overlay">
      <div className="wizard-modal">
        <div className="wizard-header">
          <h2>Create Professional Template</h2>
          <button className="btn-close" onClick={() => setIsWizardOpen(false)}><X /></button>
        </div>
        <div className="wizard-steps-indicator">
          {[1, 2, 3].map(s => <div key={s} className={`step-dot ${wizardStep >= s ? 'active' : ''}`}></div>)}
        </div>

        <div className="wizard-body">
          {wizardStep === 1 && (
            <div className="wizard-step-content">
              <h3>Select your industry</h3>
              <div className="option-grid">
                {INDUSTRIES.map(ind => (
                  <div key={ind} className={`opt-card ${wizardSelection.industry === ind ? 'active' : ''}`} onClick={() => setWizardSelection({ ...wizardSelection, industry: ind })}>
                    {ind}
                  </div>
                ))}
              </div>
            </div>
          )}
          {wizardStep === 2 && (
            <div className="wizard-step-content">
              <h3>What is your goal?</h3>
              <div className="option-grid">
                {GOALS.map(g => (
                  <div key={g} className={`opt-card ${wizardSelection.goal === g ? 'active' : ''}`} onClick={() => setWizardSelection({ ...wizardSelection, goal: g })}>
                    {g}
                  </div>
                ))}
              </div>
            </div>
          )}
          {wizardStep === 3 && (
            <div className="wizard-step-content">
              <h3>Choose a visual style</h3>
              <div className="option-grid">
                {STYLES.map(s => (
                  <div key={s} className={`opt-card ${wizardSelection.style === s ? 'active' : ''}`} onClick={() => setWizardSelection({ ...wizardSelection, style: s })}>
                    {s}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="wizard-footer">
          <button className="btn-secondary" onClick={() => wizardStep > 1 ? setWizardStep(wizardStep - 1) : setIsWizardOpen(false)}>Back</button>
          <button className="btn-primary" onClick={() => {
            if (wizardStep < 3) setWizardStep(wizardStep + 1);
            else {
              setIsWizardOpen(false);
              handleEdit(MASTER_TEMPLATES[0]); // Mock generating template
              showToast("Template generated successfully! ✨");
            }
          }}>
            {wizardStep === 3 ? 'Generate Design' : 'Next Step'}
          </button>
        </div>
      </div>
    </div>
  );

  const renderLibrary = () => (
    <div className="library-root">
      <div className="library-top">
        <div className="title-area">
          <h1>Message Templates</h1>
          <p>The smartest design studio for your business automation.</p>
        </div>
        <div className="action-area">
          <div className="search-box-premium">
            <Search size={18} />
            <input placeholder="Search templates..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
          </div>
          <button className="btn-glow" onClick={() => {
            handleEdit({
              id: `custom_${Date.now()}`,
              title: 'Untitled Design',
              tag: 'Custom',
              canvas: { w: 1080, h: 1080, bg: '#FFFFFF' },
              layers: []
            });
          }}>
            <Plus size={20} /> Create Template
          </button>
        </div>
      </div>

      <div className="templates-grid-premium">
        {userTemplates.map(tmp => (
          <div key={tmp.id} className="pro-card">
            <div className="pro-card-preview" style={{ position: 'relative', overflow: 'hidden', background: tmp.canvas.bg, display: 'flex', justifyContent: 'center', alignItems: 'center', height: '240px' }}>
              <div style={{ transform: `scale(${Math.min(280 / tmp.canvas.w, 220 / tmp.canvas.h)})`, transformOrigin: 'center center', width: tmp.canvas.w, height: tmp.canvas.h, position: 'absolute', pointerEvents: 'none' }}>
                {tmp.bgImg && <img src={tmp.bgImg} style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', top: 0, left: 0 }} alt="bg" />}
                {tmp.layers.map(layer => (
                  <div key={layer.id} style={{
                    position: 'absolute', left: `${layer.style.x}%`, top: `${layer.style.y}%`, transform: 'translate(-50%, -50%)',
                    width: layer.style.width || 'auto', height: layer.style.height || 'auto',
                    color: layer.style.color, fontSize: `${layer.style.fontSize}px`, fontWeight: layer.style.fontWeight,
                    fontFamily: layer.style.fontFamily, textAlign: layer.style.textAlign, background: layer.style.bg || 'transparent',
                    lineHeight: 1.2,
                    borderRadius: layer.style.borderRadius || 0, opacity: layer.style.opacity, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    padding: layer.type === 'button' ? '0 20px' : '0', whiteSpace: 'pre-wrap', wordBreak: 'break-word'
                  }}>
                    {layer.type === 'image' ? <img src={layer.content} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: layer.style.borderRadius }} alt="" /> : layer.content}
                  </div>
                ))}
              </div>
              <div className="pro-card-overlay">
                <button className="btn-round" onClick={() => handleEdit(tmp)}><Edit2 /></button>
                <button className="btn-round"><Copy /></button>
              </div>
              <span className="pro-card-tag">{tmp.tag}</span>
            </div>
            <div className="pro-card-info">
              <h3>{tmp.title}</h3>
              <div className="pro-card-meta">
                <span><Layers size={14} /> {tmp.layers.length} Layers</span>
                <span><Maximize2 size={14} /> 1080x1080</span>
              </div>
              <div className="pro-card-btns">
                <button className="btn-sub" onClick={() => handleEdit(tmp)}>Edit Design</button>
                <button className="btn-main" onClick={() => triggerCampaign(tmp)}>Send to All</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderEditor = () => {
    const selectedLayer = currentTemplate.layers.find(l => l.id === selectedId);

    return (
      <div className="pro-editor-container">
        {/* TOP BAR */}
        <div className="pro-topbar">
          <div className="pro-top-left">
            <button className="btn-exit" onClick={() => setViewMode('library')}><ArrowRight style={{ transform: 'rotate(180deg)' }} /></button>
            <div className="pro-name-tag">
              <input value={currentTemplate.title} onChange={e => setCurrentTemplate({ ...currentTemplate, title: e.target.value })} />
              <span className="status-dot"></span>
              <span className="status-text">Autosaved</span>
            </div>
          </div>
          <div className="pro-top-center">
            <div className="zoom-widget">
              <button onClick={() => setZoom(z => Math.max(0.1, z - 0.1))}><ZoomOut size={14} /></button>
              <span>{Math.round(zoom * 100)}%</span>
              <button onClick={() => setZoom(z => Math.min(2, z + 0.1))}><ZoomIn size={14} /></button>
            </div>
            <div className="undo-redo-group">
              <button><Undo size={18} /></button>
              <button><Redo size={18} /></button>
            </div>
          </div>
          <div className="pro-top-right" style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <button className="btn-ghost" style={{ background: 'transparent', color: '#fff', border: '1px solid rgba(255,255,255,0.2)', padding: '8px 16px', borderRadius: '6px', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', fontSize: '13px', fontWeight: '500' }}><Play size={14} /> Preview</button>
            <button className="btn-ghost" style={{ background: 'transparent', color: '#fff', border: '1px solid rgba(255,255,255,0.2)', padding: '8px 16px', borderRadius: '6px', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', fontSize: '13px', fontWeight: '500' }}><Copy size={14} /> Duplicate</button>
            <div className="export-split" style={{ display: 'flex', alignItems: 'center', marginLeft: '8px' }}>
              <button className="btn-primary" style={{ background: '#00E5FF', color: '#000', border: 'none', padding: '10px 20px', borderRadius: '6px 0 0 6px', fontWeight: 'bold', cursor: 'pointer', fontSize: '14px' }} onClick={() => {
                const existingIndex = userTemplates.findIndex(t => t.id === currentTemplate.id);
                let newTemplates;
                if (existingIndex >= 0) {
                  newTemplates = [...userTemplates];
                  newTemplates[existingIndex] = currentTemplate;
                } else {
                  newTemplates = [currentTemplate, ...userTemplates];
                }
                setUserTemplates(newTemplates);
                localStorage.setItem('userTemplates', JSON.stringify(newTemplates));
                showToast("Template Saved!");
                setViewMode('library');
              }}>Save Design</button>
              <button className="btn-primary-drop" style={{ background: '#00C4DF', color: '#000', border: 'none', padding: '10px 12px', borderRadius: '0 6px 6px 0', cursor: 'pointer', borderLeft: '1px solid rgba(0,0,0,0.1)' }}><ChevronDown size={16} /></button>
            </div>
          </div>
        </div>

        <div className="pro-editor-body">
          {/* ASSET PANEL (SLIM) */}
          <div className="pro-asset-panel">
            {ASSET_TYPES.map(type => (
              <div key={type.id} className={`asset-tab ${activeAssetTab === type.id ? 'active' : ''}`} onClick={() => setActiveAssetTab(type.id)}>
                <type.icon size={20} />
                <span>{type.label}</span>
              </div>
            ))}
          </div>

          {/* ASSET CONTENT (SIDEBAR) */}
          <div className="pro-asset-content">
            <div className="asset-content-header">
              <h3>{activeAssetTab.toUpperCase()}</h3>
              <Search size={16} />
            </div>
            {activeAssetTab === 'text' && (
              <div className="text-assets">
                <button className="add-text-btn big" onClick={() => addLayer('text')}>Add a heading</button>
                <button className="add-text-btn med" onClick={() => addLayer('text')}>Add a subheading</button>
                <button className="add-text-btn small" onClick={() => addLayer('text')}>Add body text</button>
                <button className="add-text-btn btn-style" onClick={() => addLayer('button')} style={{ background: '#1A1A1A', color: '#fff', border: 'none', padding: '12px', marginTop: '20px', borderRadius: '8px', cursor: 'pointer', width: '100%', fontWeight: 'bold' }}>Add Button</button>
              </div>
            )}
            {activeAssetTab === 'layers' && (
              <div className="layers-assets">
                {currentTemplate.layers.map(layer => (
                  <div key={layer.id} className={`layer-item ${selectedId === layer.id ? 'active' : ''}`} onClick={() => setSelectedId(layer.id)} style={{ padding: '12px', borderBottom: '1px solid rgba(255,255,255,0.1)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', color: '#fff', background: selectedId === layer.id ? 'rgba(255,255,255,0.05)' : 'transparent' }}>
                    {layer.type === 'text' ? <Type size={16} /> : layer.type === 'button' ? <MousePointer2 size={16} /> : <ImageIcon size={16} />}
                    <span style={{ fontSize: '13px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{layer.content ? layer.content.substring(0, 25) : 'Background Shape'}</span>
                  </div>
                ))}
              </div>
            )}
            {activeAssetTab === 'photos' && (
              <div className="photo-assets" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                {['/beauty_bg.png', '/furniture_bg.png', '/festive_bg.png', 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400', 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=400'].map((img, i) => (
                  <img key={i} src={img} alt="asset" style={{ width: '100%', height: '100px', objectFit: 'cover', borderRadius: '8px', cursor: 'pointer', border: '2px solid transparent' }} onClick={() => addLayer('image', img)} onMouseOver={e => e.currentTarget.style.borderColor = '#10B981'} onMouseOut={e => e.currentTarget.style.borderColor = 'transparent'} />
                ))}
              </div>
            )}
            {activeAssetTab === 'uploads' && (
              <div className="uploads-assets" style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <label className="add-text-btn btn-style" style={{ background: '#10B981', color: '#fff', border: 'none', padding: '12px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                  <Upload size={18} /> Upload Media
                  <input type="file" style={{ display: 'none' }} accept="image/*" onChange={(e) => {
                    const file = e.target.files[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onloadend = () => {
                        addLayer('image', reader.result);
                      };
                      reader.readAsDataURL(file);
                    }
                  }} />
                </label>
                <div style={{ color: '#888', fontSize: '12px', textAlign: 'center' }}>Recent Uploads</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  {['https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400', 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=400', 'https://images.unsplash.com/photo-1627384113972-f4c0392fe5aa?w=400'].map((img, i) => (
                    <img key={i} src={img} alt="asset" style={{ width: '100%', height: '100px', objectFit: 'cover', borderRadius: '8px', cursor: 'pointer', border: '2px solid transparent' }} onClick={() => addLayer('image', img)} onMouseOver={e => e.currentTarget.style.borderColor = '#10B981'} onMouseOut={e => e.currentTarget.style.borderColor = 'transparent'} />
                  ))}
                </div>
              </div>
            )}
            {activeAssetTab === 'elements' && (
              <div className="elements-assets" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div>
                  <div style={{ color: '#888', fontSize: '12px', marginBottom: '10px', textTransform: 'uppercase', fontWeight: 'bold' }}>Basic Shapes</div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
                    <div style={{ aspectRatio: '1', background: '#e0e0e0', cursor: 'pointer', borderRadius: '0' }} onClick={() => addLayer('text', '', { bg: '#e0e0e0', width: 200, height: 200, borderRadius: 0 })}></div>
                    <div style={{ aspectRatio: '1', background: '#e0e0e0', cursor: 'pointer', borderRadius: '10px' }} onClick={() => addLayer('text', '', { bg: '#e0e0e0', width: 200, height: 200, borderRadius: 20 })}></div>
                    <div style={{ aspectRatio: '1', background: '#e0e0e0', cursor: 'pointer', borderRadius: '50%' }} onClick={() => addLayer('text', '', { bg: '#e0e0e0', width: 200, height: 200, borderRadius: 1000 })}></div>
                    <div style={{ aspectRatio: '2/1', background: '#e0e0e0', cursor: 'pointer', borderRadius: '50px', alignSelf: 'center' }} onClick={() => addLayer('text', '', { bg: '#e0e0e0', width: 300, height: 100, borderRadius: 100 })}></div>
                  </div>
                </div>
                <div>
                  <div style={{ color: '#888', fontSize: '12px', marginBottom: '10px', textTransform: 'uppercase', fontWeight: 'bold' }}>Discount Badges</div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
                    <div style={{ aspectRatio: '1', background: '#D00000', color: '#fff', cursor: 'pointer', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', textAlign: 'center', fontSize: '18px' }} onClick={() => addLayer('text', '50%\nOFF', { bg: '#D00000', color: '#fff', width: 250, height: 250, borderRadius: 500, fontSize: 60, fontWeight: 900, textAlign: 'center' })}>50%<br />OFF</div>
                    <div style={{ aspectRatio: '1', background: '#FF9E00', color: '#fff', cursor: 'pointer', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', textAlign: 'center', fontSize: '18px' }} onClick={() => addLayer('text', '30%\nOFF', { bg: '#FF9E00', color: '#fff', width: 250, height: 250, borderRadius: 500, fontSize: 60, fontWeight: 900, textAlign: 'center' })}>30%<br />OFF</div>
                    <div style={{ aspectRatio: '1', background: '#000000', color: '#fff', cursor: 'pointer', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', textAlign: 'center', fontSize: '18px' }} onClick={() => addLayer('text', '10%\nOFF', { bg: '#000000', color: '#fff', width: 250, height: 250, borderRadius: 500, fontSize: 60, fontWeight: 900, textAlign: 'center' })}>10%<br />OFF</div>
                    <div style={{ aspectRatio: '1', background: '#10B981', color: '#fff', cursor: 'pointer', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', textAlign: 'center', fontSize: '18px' }} onClick={() => addLayer('text', 'SALE', { bg: '#10B981', color: '#fff', width: 250, height: 250, borderRadius: 500, fontSize: 60, fontWeight: 900, textAlign: 'center' })}>SALE</div>
                  </div>
                </div>
                <div>
                  <div style={{ color: '#888', fontSize: '12px', marginBottom: '10px', textTransform: 'uppercase', fontWeight: 'bold' }}>Promo Banners</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div style={{ background: '#333', color: '#FFD700', cursor: 'pointer', borderRadius: '8px', padding: '15px', fontWeight: 'bold', textAlign: 'center', fontSize: '14px', letterSpacing: '2px' }} onClick={() => addLayer('text', 'SPECIAL OFFER', { bg: '#333333', color: '#FFD700', width: 600, height: 120, borderRadius: 16, fontSize: 50, fontWeight: 900, textAlign: 'center', letterSpacing: '5px' })}>SPECIAL OFFER</div>
                    <div style={{ background: '#E63946', color: '#FFF', cursor: 'pointer', borderRadius: '0px', padding: '15px', fontWeight: 'bold', textAlign: 'center', fontSize: '14px', letterSpacing: '1px' }} onClick={() => addLayer('text', 'BUY 1 GET 1 FREE', { bg: '#E63946', color: '#FFFFFF', width: 700, height: 100, borderRadius: 0, fontSize: 40, fontWeight: 900, textAlign: 'center' })}>BUY 1 GET 1 FREE</div>
                  </div>
                </div>
              </div>
            )}
            {activeAssetTab === 'templates' && (
              <div className="template-assets" style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                {userTemplates.map(t => {
                  const thumbScale = 260 / t.canvas.w; // Fit to sidebar width (~260px)
                  const thumbHeight = t.canvas.h * thumbScale;
                  return (
                    <div key={t.id} className="asset-thumb" onClick={() => handleEdit(t)} style={{
                      position: 'relative', overflow: 'hidden', background: t.canvas.bg,
                      width: '100%', height: `${thumbHeight}px`, borderRadius: '8px', cursor: 'pointer',
                      border: currentTemplate?.id === t.id ? '2px solid #10B981' : '2px solid transparent'
                    }}>
                      <div style={{ transform: `scale(${thumbScale})`, transformOrigin: 'top left', width: t.canvas.w, height: t.canvas.h, position: 'absolute', pointerEvents: 'none' }}>
                        {t.bgImg && <img src={t.bgImg} style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', top: 0, left: 0 }} alt="bg" />}
                        {t.layers.map(layer => (
                          <div key={layer.id} style={{
                            position: 'absolute', left: `${layer.style.x}%`, top: `${layer.style.y}%`, transform: 'translate(-50%, -50%)',
                            width: layer.style.width || 'auto', height: layer.style.height || 'auto',
                            color: layer.style.color, fontSize: `${layer.style.fontSize}px`, fontWeight: layer.style.fontWeight,
                            fontFamily: layer.style.fontFamily, textAlign: layer.style.textAlign, background: layer.style.bg || 'transparent',
                            lineHeight: 1.2,
                            borderRadius: layer.style.borderRadius || 0, opacity: layer.style.opacity, display: 'flex', alignItems: 'center', justifyContent: 'center',
                            padding: layer.type === 'button' ? '0 20px' : '0', whiteSpace: 'pre-wrap', wordBreak: 'break-word'
                          }}>
                            {layer.type === 'image' ? <img src={layer.content} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: layer.style.borderRadius }} alt="" /> : layer.content}
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* MAIN WORKSPACE */}
          <div className="pro-workspace" onClick={() => setSelectedId(null)}>
            <div className="canvas-scaler" style={{ transform: `scale(${zoom})` }}>
              <div className="pro-canvas" style={{ width: currentTemplate.canvas.w, height: currentTemplate.canvas.h, background: currentTemplate.canvas.bg, overflow: 'hidden' }}>
                {currentTemplate.bgImg && <img src={currentTemplate.bgImg} className="pro-canvas-bg" alt="bg" />}

                {currentTemplate.layers.map(layer => (
                  <div
                    key={layer.id}
                    className={`pro-layer ${selectedId === layer.id ? 'selected' : ''}`}
                    onMouseDown={(e) => {
                      e.stopPropagation();
                      setSelectedId(layer.id);
                      setDragState({ type: 'move', id: layer.id, startX: e.clientX, startY: e.clientY, initX: layer.style.x, initY: layer.style.y });
                    }}
                    onClick={(e) => e.stopPropagation()}
                    style={{
                      position: 'absolute',
                      left: `${layer.style.x}%`,
                      top: `${layer.style.y}%`,
                      transform: 'translate(-50%, -50%)',
                      width: layer.style.width || 'auto',
                      height: layer.style.height || 'auto',
                      color: layer.style.color,
                      fontSize: `${layer.style.fontSize}px`,
                      fontWeight: layer.style.fontWeight,
                      fontFamily: layer.style.fontFamily,
                      textAlign: layer.style.textAlign,
                      lineHeight: 1.2,
                      background: layer.style.bg || 'transparent',
                      borderRadius: layer.style.borderRadius || 0,
                      opacity: layer.style.opacity,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: layer.type === 'button' ? '0 20px' : '0',
                      whiteSpace: 'pre-wrap',
                      wordBreak: 'break-word',
                      userSelect: 'none',
                      zIndex: selectedId === layer.id ? 100 : 1,
                      cursor: dragState?.id === layer.id ? 'grabbing' : 'grab'
                    }}
                  >
                    {layer.type === 'image' ? (
                      <img src={layer.content} draggable={false} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: layer.style.borderRadius, pointerEvents: 'none' }} alt="" />
                    ) : (
                      layer.content
                    )}
                    {selectedId === layer.id && (
                      <div className="pro-selection-ui">
                        <div className="h-tl" onMouseDown={(e) => {
                          e.stopPropagation();
                          const rect = e.currentTarget.parentNode.parentNode.getBoundingClientRect();
                          setDragState({ type: 'resize', handle: 'tl', id: layer.id, startX: e.clientX, startY: e.clientY, initWidth: rect.width / zoom, initHeight: rect.height / zoom, initFontSize: layer.style.fontSize || 16 });
                        }}></div>
                        <div className="h-tr" onMouseDown={(e) => {
                          e.stopPropagation();
                          const rect = e.currentTarget.parentNode.parentNode.getBoundingClientRect();
                          setDragState({ type: 'resize', handle: 'tr', id: layer.id, startX: e.clientX, startY: e.clientY, initWidth: rect.width / zoom, initHeight: rect.height / zoom, initFontSize: layer.style.fontSize || 16 });
                        }}></div>
                        <div className="h-bl" onMouseDown={(e) => {
                          e.stopPropagation();
                          const rect = e.currentTarget.parentNode.parentNode.getBoundingClientRect();
                          setDragState({ type: 'resize', handle: 'bl', id: layer.id, startX: e.clientX, startY: e.clientY, initWidth: rect.width / zoom, initHeight: rect.height / zoom, initFontSize: layer.style.fontSize || 16 });
                        }}></div>
                        <div className="h-br" onMouseDown={(e) => {
                          e.stopPropagation();
                          const rect = e.currentTarget.parentNode.parentNode.getBoundingClientRect();
                          setDragState({ type: 'resize', handle: 'br', id: layer.id, startX: e.clientX, startY: e.clientY, initWidth: rect.width / zoom, initHeight: rect.height / zoom, initFontSize: layer.style.fontSize || 16 });
                        }}></div>
                        <div className="move-tag" onMouseDown={(e) => {
                          e.stopPropagation();
                          setDragState({ type: 'move', id: layer.id, startX: e.clientX, startY: e.clientY, initX: layer.style.x, initY: layer.style.y });
                        }}><Move size={12} /> Move</div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* PROPERTY PANEL (RIGHT) */}
          <div className="pro-property-panel">
            {selectedLayer ? (
              <div className="property-scroll-area">
                <div className="prop-section">
                  <div className="prop-title">
                    <h3>{selectedLayer.type.toUpperCase()} CONTENT</h3>
                    <button className="btn-del" onClick={() => setCurrentTemplate({ ...currentTemplate, layers: currentTemplate.layers.filter(l => l.id !== selectedId) })}><Trash2 size={16} /></button>
                  </div>
                  {selectedLayer.type === 'image' ? (
                    <div className="pro-image-replacer">
                      <img src={selectedLayer.content} alt="selected" style={{ width: '100%', height: '100px', objectFit: 'cover', borderRadius: '8px', marginBottom: '10px' }} />
                      <label className="btn-primary" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', cursor: 'pointer', padding: '10px', borderRadius: '8px', background: '#10B981', color: '#fff' }}>
                        <Upload size={16} style={{ marginRight: '8px' }} /> Replace Image (from drive)
                        <input type="file" style={{ display: 'none' }} accept="image/*" onChange={(e) => {
                          const file = e.target.files[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onloadend = () => {
                              updateLayerContent(selectedId, reader.result);
                            };
                            reader.readAsDataURL(file);
                          }
                        }} />
                      </label>
                    </div>
                  ) : (
                    <textarea
                      className="pro-input-area"
                      value={selectedLayer.content}
                      onChange={e => updateLayerContent(selectedId, e.target.value)}
                      rows={4}
                      placeholder="Enter your content..."
                    />
                  )}
                </div>

                {selectedLayer.type !== 'image' && (
                  <>
                    <div className="prop-divider"></div>

                    <div className="prop-section">
                      <div className="prop-title"><h3>TYPOGRAPHY</h3></div>
                      <div className="prop-row">
                        <label>Font Family</label>
                        <select value={selectedLayer.style.fontFamily || 'Inter'} onChange={e => updateLayer(selectedId, { fontFamily: e.target.value })}>
                          {DEFAULT_FONTS.map(f => <option key={f} value={f}>{f}</option>)}
                        </select>
                      </div>
                      <div className="prop-row-grid">
                        <div className="prop-item">
                          <label>Size</label>
                          <input type="number" value={selectedLayer.style.fontSize || 16} onChange={e => updateLayer(selectedId, { fontSize: parseInt(e.target.value) })} />
                        </div>
                        <div className="prop-item">
                          <label>Weight</label>
                          <select value={selectedLayer.style.fontWeight || 400} onChange={e => updateLayer(selectedId, { fontWeight: parseInt(e.target.value) })}>
                            <option value="300">Light</option>
                            <option value="400">Regular</option>
                            <option value="600">SemiBold</option>
                            <option value="700">Bold</option>
                            <option value="900">Black</option>
                          </select>
                        </div>
                      </div>
                      <div className="prop-row" style={{ marginTop: '15px' }}>
                        <label>Alignment</label>
                        <div style={{ display: 'flex', gap: '5px' }}>
                          <button style={{ flex: 1, padding: '8px', background: selectedLayer.style.textAlign === 'left' ? '#10B981' : 'rgba(255,255,255,0.05)', border: 'none', color: '#fff', borderRadius: '4px', cursor: 'pointer', display: 'flex', justifyContent: 'center' }} onClick={() => updateLayer(selectedId, { textAlign: 'left' })}><AlignLeft size={16} /></button>
                          <button style={{ flex: 1, padding: '8px', background: selectedLayer.style.textAlign === 'center' ? '#10B981' : 'rgba(255,255,255,0.05)', border: 'none', color: '#fff', borderRadius: '4px', cursor: 'pointer', display: 'flex', justifyContent: 'center' }} onClick={() => updateLayer(selectedId, { textAlign: 'center' })}><AlignCenter size={16} /></button>
                          <button style={{ flex: 1, padding: '8px', background: selectedLayer.style.textAlign === 'right' ? '#10B981' : 'rgba(255,255,255,0.05)', border: 'none', color: '#fff', borderRadius: '4px', cursor: 'pointer', display: 'flex', justifyContent: 'center' }} onClick={() => updateLayer(selectedId, { textAlign: 'right' })}><AlignRight size={16} /></button>
                        </div>
                      </div>
                    </div>
                  </>
                )}

                <div className="prop-section">
                  <div className="prop-title"><h3>APPEARANCE</h3></div>
                  {selectedLayer.type !== 'image' && (
                    <div className="prop-row">
                      <label>Color</label>
                      <div className="pro-color-input">
                        <input type="color" value={selectedLayer.style.color || '#000000'} onChange={e => updateLayer(selectedId, { color: e.target.value })} />
                        <code>{(selectedLayer.style.color || '#000000').toUpperCase()}</code>
                      </div>
                    </div>
                  )}
                  {selectedLayer.type !== 'image' && (
                    <div className="prop-row">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                        <label style={{ marginBottom: 0 }}>Background</label>
                        <button style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer', fontSize: '11px', padding: 0 }} onClick={() => updateLayer(selectedId, { bg: 'transparent' })}>Clear</button>
                      </div>
                      <div className="pro-color-input">
                        <input type="color" value={selectedLayer.style.bg === 'transparent' ? '#ffffff' : (selectedLayer.style.bg || '#ffffff')} onChange={e => updateLayer(selectedId, { bg: e.target.value })} />
                        <code>{(selectedLayer.style.bg || 'TRANSPARENT').toUpperCase()}</code>
                      </div>
                    </div>
                  )}
                  <div className="prop-row">
                    <label>Opacity ({Math.round((selectedLayer.style.opacity ?? 1) * 100)}%)</label>
                    <input type="range" min="0" max="1" step="0.1" value={selectedLayer.style.opacity ?? 1} onChange={e => updateLayer(selectedId, { opacity: parseFloat(e.target.value) })} />
                  </div>
                  <div className="prop-row">
                    <label>Border Radius ({selectedLayer.style.borderRadius || 0}px)</label>
                    <input type="range" min="0" max="500" value={selectedLayer.style.borderRadius || 0} onChange={e => updateLayer(selectedId, { borderRadius: parseInt(e.target.value) })} />
                  </div>
                </div>

                <div className="prop-section">
                  <div className="prop-title"><h3>POSITIONING</h3></div>
                  <div className="prop-row-grid">
                    <div className="prop-item">
                      <label>X Axis %</label>
                      <input type="number" value={Math.round(selectedLayer.style.x)} onChange={e => updateLayer(selectedId, { x: parseInt(e.target.value) })} />
                    </div>
                    <div className="prop-item">
                      <label>Y Axis %</label>
                      <input type="number" value={Math.round(selectedLayer.style.y)} onChange={e => updateLayer(selectedId, { y: parseInt(e.target.value) })} />
                    </div>
                  </div>
                  <div className="prop-row">
                    <label>Width (px)</label>
                    <input type="range" min="20" max="1500" value={selectedLayer.style.width || 100} onChange={e => updateLayer(selectedId, { width: parseInt(e.target.value) })} />
                  </div>
                  {selectedLayer.type !== 'image' && (
                    <div className="prop-row">
                      <label>Height (px) <span style={{ fontSize: '10px', color: '#888', float: 'right' }}>(0 = Auto)</span></label>
                      <input type="range" min="0" max="1500" value={selectedLayer.style.height === 'auto' ? 0 : (selectedLayer.style.height || 0)} onChange={e => updateLayer(selectedId, { height: parseInt(e.target.value) === 0 ? 'auto' : parseInt(e.target.value) })} />
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="pro-prop-empty">
                <Bot size={56} color="var(--accent-blue)" />
                <h2>Select Layer</h2>
                <p>Click on any design element to reveal professional editing controls.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="dashboard-layout">
      {notification && <div className="notification-toast"><CheckCircle size={20} /><span>{notification}</span></div>}

      {/* GLOBAL WIZARD MODAL */}
      {isWizardOpen && renderWizard()}

      {/* MOBILE OVERLAY */}
      {isSidebarOpen && <div className="mobile-sidebar-overlay" onClick={() => setIsSidebarOpen(false)}></div>}

      {/* CHATFLOW SIDEBAR */}
      <div className={`sidebar ${isSidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-logo" onClick={onBackToWebsite} style={{ cursor: 'pointer' }}>
          <Bot size={32} color="var(--accent-blue)" />
          <span>ChatFlow AI</span>
          <button className="mobile-close-btn" onClick={() => setIsSidebarOpen(false)} style={{ background: 'none', border: 'none', color: 'white', marginLeft: 'auto' }}><X size={24} /></button>
        </div>
        <div className="sidebar-nav">
          <div className={`nav-item ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => { setActiveTab('overview'); setIsSidebarOpen(false); }}><LayoutDashboard size={20} /> <span>{t('dash_title')}</span></div>
          <div className={`nav-item ${activeTab === 'inbox' ? 'active' : ''}`} onClick={() => { setActiveTab('inbox'); setIsSidebarOpen(false); }}><MessageSquare size={20} /> <span>Inbox</span></div>
          <div className={`nav-item ${activeTab === 'automations' ? 'active' : ''}`} onClick={() => { setActiveTab('automations'); setIsSidebarOpen(false); }}><Zap size={20} /> <span>Automations</span></div>
          <div className={`nav-item ${activeTab === 'templates' ? 'active' : ''}`} onClick={() => { setActiveTab('templates'); setViewMode('library'); setIsSidebarOpen(false); }}><Folder size={20} /> <span>Templates</span></div>
          <div className={`nav-item ${activeTab === 'campaigns' ? 'active' : ''}`} onClick={() => { setActiveTab('campaigns'); setIsSidebarOpen(false); }}><Megaphone size={20} /> <span>Campaigns</span></div>
        </div>
        <div className="sidebar-footer">
          <div className={`nav-item ${activeTab === 'settings' ? 'active' : ''}`} onClick={() => { setActiveTab('settings'); setIsSidebarOpen(false); }}><Settings size={20} /> <span>{t('dash_settings')}</span></div>
          <div className="nav-item" onClick={onLogout}><LogOut size={20} /> <span>{t('dash_logout')}</span></div>
        </div>
      </div>

      {/* CONTENT AREA */}
      <div className="dashboard-content">
        {/* MOBILE HEADER - Responsive Toggle */}
        <div className="mobile-dashboard-header" style={{ 
          display: (viewMode === 'editor' && activeTab === 'templates') ? 'none' : 'flex', 
          padding: '15px 20px', 
          background: 'var(--bg-card)', 
          borderBottom: '1px solid rgba(255,255,255,0.05)', 
          alignItems: 'center', 
          justifyContent: 'space-between' 
        }}>
          <div className="logo-compact" onClick={onBackToWebsite} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 'bold', cursor: 'pointer' }}>
            <Bot size={24} color="var(--electric-cyan)" />
            <span>ChatFlow</span>
          </div>
          <button onClick={() => setIsSidebarOpen(true)} style={{ background: 'none', border: 'none', color: 'white' }}><Menu size={24} /></button>
        </div>

        {activeTab === 'templates' ? (
          viewMode === 'library' ? renderLibrary() : renderEditor()
        ) : activeTab === 'overview' ? (
          <div className="overview-container-premium">
            <div className="overview-header-premium">
              <div className="greeting-wrapper">
                <h1>Welcome back, <span className="text-gradient">{onboardingData?.user?.fullName?.split(' ')[0] || 'Owner'}</span></h1>
                <p className="business-tag"><Sparkles size={14} /> {onboardingData?.user?.businessName?.toUpperCase() || 'YOUR DASHBOARD'}</p>
              </div>
              <div className="overview-actions">
                <button className="btn-glow" onClick={() => setActiveTab('inbox')}>Go to Inbox</button>
              </div>
            </div>

            <h3 className="section-subtitle">Active Connections</h3>
            <div className="bento-status-grid" style={{ marginTop: '40px' }}>
              <div
                className={`bento-card bento-wa ${onboardingData?.whatsapp?.connected ? 'active' : 'offline'}`}
                onClick={() => { setInboxChannel('whatsapp'); setActiveContactId(1); setActiveTab('inbox'); }}
                style={{ cursor: 'pointer', transition: 'transform 0.3s' }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <div className="bento-glow"></div>
                <div className="bento-icon-wrapper"><Smartphone size={28} /></div>
                <div className="bento-info">
                  <h3>WhatsApp</h3>
                  <span>{onboardingData?.whatsapp?.connected ? (formatPhone(onboardingData.whatsapp.phone) || '+91 98765 43210') : 'Not Connected'}</span>
                </div>
                <div className="bento-status">
                  <div className={`pulse-dot ${onboardingData?.whatsapp?.connected ? 'active' : ''}`}></div>
                  {onboardingData?.whatsapp?.connected ? 'Connected' : 'Offline'}
                </div>
              </div>

              <div
                className={`bento-card bento-ig ${onboardingData?.instagram?.connected ? 'active' : 'offline'}`}
                onClick={() => { setInboxChannel('instagram'); setActiveContactId(4); setActiveTab('inbox'); }}
                style={{ cursor: 'pointer', transition: 'transform 0.3s' }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <div className="bento-glow"></div>
                <div className="bento-icon-wrapper"><Instagram size={28} /></div>
                <div className="bento-info">
                  <h3>Instagram</h3>
                  <span>{onboardingData?.instagram?.connected ? `@${onboardingData.instagram.username || 'fashion_lover'}` : 'Not Connected'}</span>
                </div>
                <div className="bento-status">
                  <div className={`pulse-dot ${onboardingData?.instagram?.connected ? 'active' : ''}`}></div>
                  {onboardingData?.instagram?.connected ? 'Connected' : 'Offline'}
                </div>
              </div>

              <div
                className={`bento-card bento-fb ${onboardingData?.facebook?.connected ? 'active' : 'offline'}`}
                onClick={() => { setInboxChannel('facebook'); setActiveContactId(5); setActiveTab('inbox'); }}
                style={{ cursor: 'pointer', transition: 'transform 0.3s' }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <div className="bento-glow"></div>
                <div className="bento-icon-wrapper"><Facebook size={28} /></div>
                <div className="bento-info">
                  <h3>Facebook</h3>
                  <span>{onboardingData?.facebook?.connected ? (onboardingData.facebook.pageName || 'Retail Store Page') : 'Not Connected'}</span>
                </div>
                <div className="bento-status">
                  <div className={`pulse-dot ${onboardingData?.facebook?.connected ? 'active' : ''}`}></div>
                  {onboardingData?.facebook?.connected ? 'Connected' : 'Offline'}
                </div>
              </div>
            </div>
          </div>
        ) : activeTab === 'inbox' ? (
          <div className="whatsapp-web-container">
            {inboxChannel === 'whatsapp' && waStatus !== 'READY' && waStatus !== 'AUTHENTICATED' ? (
              <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'var(--glass-bg)', color: '#fff' }}>
                <div style={{ background: '#fff', padding: '30px', borderRadius: '20px', marginBottom: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.5)' }}>
                  {waStatus === 'QR_READY' && waQrCode ? (
                    <QRCodeSVG value={waQrCode} size={256} />
                  ) : (
                    <div style={{ width: 256, height: 256, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#000' }}>
                      <div className="loader-sm" style={{ borderTopColor: '#25D366', width: '30px', height: '30px', marginRight: '10px' }} />
                      <span style={{ fontWeight: 'bold' }}>Connecting to WhatsApp...</span>
                    </div>
                  )}
                </div>
                <h2 style={{ fontWeight: 800 }}>Use WhatsApp on your Dashboard</h2>
                <ol style={{ textAlign: 'left', lineHeight: '2', color: 'var(--text-dim)', fontSize: '15px' }}>
                  <li>Open WhatsApp on your phone</li>
                  <li>Tap <strong>Menu</strong> on Android, or <strong>Settings</strong> on iPhone</li>
                  <li>Tap <strong>Linked devices</strong> and then <strong>Link a device</strong></li>
                  <li>Point your phone to this screen to capture the code</li>
                </ol>
              </div>
            ) : (
              <>
                {/* SIDEBAR */}
                <div className={`ww-sidebar ${showMobileChat ? 'mobile-hidden' : ''}`}>
                  {/* Syncing indicator if connected but not READY yet */}
                  {inboxChannel === 'whatsapp' && waStatus !== 'READY' && (
                    <div style={{ background: '#FFC107', color: '#000', padding: '8px', fontSize: '12px', textAlign: 'center', fontWeight: 'bold' }}>
                      Syncing messages from WhatsApp...
                    </div>
                  )}
                  <div className="ww-sidebar-header">
                    <div>
                      <h3 style={{ margin: 0, color: '#fff' }}>{inboxChannel === 'whatsapp' ? 'WhatsApp' : inboxChannel === 'instagram' ? 'Instagram' : 'Facebook'} Inbox</h3>
                      <span style={{ fontSize: '12px', color: 'var(--text-dim)' }}>
                        {onboardingData?.[inboxChannel]?.connected
                          ? (inboxChannel === 'whatsapp' ? (formatPhone(onboardingData.whatsapp.phone) || '+91 98765 43210') : inboxChannel === 'instagram' ? `@${onboardingData.instagram.username || 'fashion_lover'}` : (onboardingData.facebook.pageName || 'Retail Store Page'))
                          : 'Not Connected'}
                      </span>
                    </div>
                    <div style={{ display: 'flex', gap: '15px', color: '#AEBAC1' }}>
                      <MessageSquare size={20} />
                      <MoreHorizontal size={20} />
                    </div>
                  </div>
                  <div className="ww-search">
                    <input placeholder={`Search ${inboxChannel} chats`} />
                  </div>
                  <div className="ww-contact-list">
                    {contacts.filter(c => c.platform === inboxChannel).map(contact => {
                      const lastMsg = contact.messages[contact.messages.length - 1];
                      return (
                        <div
                          key={contact.id}
                          className={`ww-contact ${activeContactId === contact.id ? 'active' : ''}`}
                          onClick={() => {
                            setActiveContactId(contact.id);
                            setShowMobileChat(true);
                          }}
                        >
                          <div className="ww-avatar">{contact.initial}</div>
                          <div className="ww-contact-info">
                            <div className="ww-contact-name">
                              <span>{contact.name}</span>
                              <span className="ww-contact-time">{lastMsg ? lastMsg.time : ''}</span>
                            </div>
                            <div className="ww-contact-msg">
                              {lastMsg ? (lastMsg.sender === 'business' ? <span style={{ marginRight: '4px' }}><CheckCheck size={14} color="#53bdeb" style={{ verticalAlign: 'middle' }} /></span> : '') : ''}
                              {lastMsg ? lastMsg.text : 'No messages yet'}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* MAIN CHAT AREA */}
                <div className={`ww-chat-area ${!showMobileChat ? 'mobile-hidden' : ''}`}>
                  <div className="ww-chat-bg"></div>

                  {/* CHAT HEADER */}
                  <div className="ww-chat-header">
                    <button
                      className="mobile-back-btn"
                      onClick={() => setShowMobileChat(false)}
                      style={{ background: 'transparent', border: 'none', color: '#AEBAC1', marginRight: '10px', display: 'none', cursor: 'pointer' }}
                    >
                      <ArrowRight style={{ transform: 'rotate(180deg)' }} size={20} />
                    </button>
                    <div className="ww-avatar">{contacts.find(c => c.id === activeContactId)?.initial}</div>
                    <div className="ww-chat-header-info">
                      <h3>{contacts.find(c => c.id === activeContactId)?.name}</h3>
                      <p>online</p>
                    </div>
                    <div style={{ marginLeft: 'auto', display: 'flex', gap: '20px', color: '#AEBAC1' }}>
                      <Search size={20} />
                      <MoreHorizontal size={20} />
                    </div>
                  </div>

                  {/* MESSAGES */}
                  <div className="ww-messages">
                    <div style={{ textAlign: 'center', margin: '10px 0' }}>
                      <span style={{ background: '#182229', color: '#8696a0', padding: '5px 12px', borderRadius: '8px', fontSize: '12px' }}>TODAY</span>
                    </div>

                    {contacts.find(c => c.id === activeContactId)?.messages.map(msg => (
                      <div key={msg.id} className={`ww-msg-wrapper ${msg.sender === 'business' ? 'outgoing' : 'incoming'}`}>
                        <div className="ww-bubble" style={{ display: 'flex', flexDirection: 'column' }}>
                          {msg.isTemplate && msg.templateData ? (
                            <div style={{ marginBottom: '5px', background: '#fff', borderRadius: '8px', padding: '5px', width: '220px' }}>
                              <div style={{ position: 'relative', width: '100%', aspectRatio: `${msg.templateData.canvas?.w || 1080}/${msg.templateData.canvas?.h || 1080}`, overflow: 'hidden', background: msg.templateData.canvas?.bg || '#fff', borderRadius: '4px' }}>
                                <div style={{ transform: `scale(${210 / (msg.templateData.canvas?.w || 1080)})`, transformOrigin: 'top left', width: msg.templateData.canvas?.w, height: msg.templateData.canvas?.h, position: 'absolute', pointerEvents: 'none' }}>
                                  {msg.templateData.bgImg && <img src={msg.templateData.bgImg} style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', top: 0, left: 0 }} alt="bg" />}
                                  {msg.templateData.layers?.map(layer => (
                                    <div key={layer.id} style={{
                                      position: 'absolute',
                                      left: `${layer.style.x}%`,
                                      top: `${layer.style.y}%`,
                                      transform: 'translate(-50%, -50%)',
                                      width: layer.style.width || 'auto',
                                      height: layer.style.height || 'auto',
                                      color: layer.style.color,
                                      fontSize: `${layer.style.fontSize}px`,
                                      fontWeight: layer.style.fontWeight,
                                      fontFamily: layer.style.fontFamily,
                                      textAlign: layer.style.textAlign,
                                      lineHeight: 1.2,
                                      background: layer.style.bg || 'transparent',
                                      borderRadius: layer.style.borderRadius || 0,
                                      opacity: layer.style.opacity,
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      padding: layer.type === 'button' ? '0 20px' : '0',
                                      whiteSpace: 'pre-wrap',
                                      wordBreak: 'break-word',
                                    }}>
                                      {layer.type === 'image' ? (
                                        <img src={layer.content} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: layer.style.borderRadius }} alt="" />
                                      ) : (
                                        layer.content
                                      )}
                                    </div>
                                  ))}
                                </div>
                              </div>
                              <div style={{ fontSize: '12px', color: '#333', marginTop: '6px', fontWeight: 'bold', textAlign: 'center' }}>{msg.templateData.title}</div>
                            </div>
                          ) : null}
                          {msg.text && <span style={{ wordBreak: 'break-word', marginTop: '2px' }}>{msg.text}</span>}
                          <span className="ww-time" style={{ alignSelf: 'flex-end', marginTop: '2px' }}>{msg.time} {msg.sender === 'business' && <CheckCheck size={12} color="#53bdeb" style={{ marginLeft: '2px', verticalAlign: 'middle' }} />}</span>
                        </div>
                      </div>
                    ))}

                    {isBotThinking && (
                      <div className="ww-msg-wrapper incoming">
                        <div className="ww-bubble" style={{ color: '#00A884', fontStyle: 'italic' }}>
                          AI is typing...
                        </div>
                      </div>
                    )}
                    <div ref={messagesEndRef} />
                  </div>

                  {/* INPUT AREA */}
                  <div className="ww-input-area">
                    <label style={{ cursor: 'pointer', margin: 0, display: 'flex', alignItems: 'center' }} title="Upload Image">
                      <Plus size={24} color="#AEBAC1" />
                      <input type="file" accept="image/*" style={{ display: 'none' }} onChange={(e) => {
                        if (e.target.files.length > 0) {
                          simulateIncomingMessage(chatInput || 'Iski price kya hai?', true);
                        }
                      }} />
                    </label>
                    <input
                      placeholder={inboxChannel === 'whatsapp' && waStatus === 'READY' ? "Type a message to reply as business..." : "Type a message as customer (AI will auto-reply)..."}
                      value={chatInput}
                      onChange={e => setChatInput(e.target.value)}
                      onKeyPress={e => e.key === 'Enter' && (inboxChannel === 'whatsapp' && waStatus === 'READY' ? sendRealMessage(chatInput) : simulateIncomingMessage(chatInput))}
                    />
                    {chatInput.trim() ? (
                      <button className="ww-send-btn" onClick={() => (inboxChannel === 'whatsapp' && waStatus === 'READY' ? sendRealMessage(chatInput) : simulateIncomingMessage(chatInput))}>
                        <Send size={18} />
                      </button>
                    ) : (
                      <button className="ww-send-btn" style={{ background: 'transparent', color: '#AEBAC1' }}>
                        <Bot size={24} />
                      </button>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        ) : activeTab === 'automations' ? (
          <div className="workflow-container-premium">
            {/* WORKFLOW HEADER */}
            <div className="workflow-header-premium">
              <div className="workflow-title">
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <h2 style={{ margin: 0 }}>Lead Routing & FAQ Auto-Responder</h2>
                  <span className="status-badge live" style={{ position: 'static', margin: 0 }}>Live</span>
                </div>
                <p style={{ margin: '5px 0 0 0' }}>Visual Workflow Builder • Syncing with n8n backend</p>
              </div>
              <div className="workflow-actions" style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                <button
                  onClick={() => setActiveTab('inbox')}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '8px',
                    background: 'var(--accent-blue)', color: '#000',
                    border: 'none', padding: '10px 24px', borderRadius: '16px 4px 16px 4px',
                    fontSize: '14px', fontWeight: '900', cursor: 'pointer',
                    boxShadow: '0 0 20px rgba(16, 185, 129, 0.4)',
                    transition: 'all 0.3s'
                  }}>
                  <Play size={16} /> Test Flow
                </button>
              </div>
            </div>

            {/* WORKFLOW CANVAS */}
            <div className="workflow-canvas">
              {/* TRIGGER NODE */}
              <div className="workflow-node trigger-node">
                <div className="node-icon"><MessageSquare size={24} color="#25D366" /></div>
                <div className="node-content">
                  <h4>New WhatsApp Message</h4>
                  <p>Triggered on every incoming text</p>
                </div>
              </div>

              <div className="workflow-arrow"></div>

              {/* AI PROCESSING NODE */}
              <div className="workflow-node ai-node">
                <div className="node-icon"><Bot size={24} color="#10B981" /></div>
                <div className="node-content">
                  <h4>AI Intent Analysis</h4>
                  <p>Gemini LLM categorizes the message</p>
                </div>
              </div>

              {/* BRANCHING PATHS */}
              <div className="workflow-branching">
                {/* BRANCH 1 */}
                <div className="workflow-path">
                  <div className="path-label">Intent: Sales</div>
                  <div className="workflow-arrow"></div>
                  <div className="workflow-node action-node sales">
                    <div className="node-icon"><Tag size={20} color="#F59E0B" /></div>
                    <div className="node-content">
                      <h4>Send Product Catalog</h4>
                      <p>Template: Collection List</p>
                    </div>
                  </div>
                </div>

                {/* BRANCH 2 */}
                <div className="workflow-path">
                  <div className="path-label">Intent: Support</div>
                  <div className="workflow-arrow"></div>
                  <div className="workflow-node action-node support">
                    <div className="node-icon"><AlertCircle size={20} color="#3B82F6" /></div>
                    <div className="node-content">
                      <h4>Create Helpdesk Ticket</h4>
                      <p>Routes to human agent</p>
                    </div>
                  </div>
                </div>

                {/* BRANCH 3 */}
                <div className="workflow-path">
                  <div className="path-label">Intent: FAQ</div>
                  <div className="workflow-arrow"></div>
                  <div className="workflow-node action-node faq">
                    <div className="node-icon"><HelpCircle size={20} color="#8B5CF6" /></div>
                    <div className="node-content">
                      <h4>Auto-Reply Answer</h4>
                      <p>Uses trained business knowledge</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* FLOATING TOOLBAR */}
              <div className="workflow-toolbar">
                <div className="toolbar-btn" title="Add Trigger"><MessageSquare size={18} /></div>
                <div className="toolbar-btn" title="Add AI Logic"><Bot size={18} /></div>
                <div className="toolbar-btn" title="Add Condition"><Filter size={18} /></div>
                <div className="toolbar-btn" title="Add Action"><Zap size={18} /></div>
              </div>
            </div>
          </div>
        ) : activeTab === 'campaigns' ? (
          <div className="campaigns-container-premium">
            <div className="overview-header-premium" style={{ marginBottom: '40px' }}>
              <div className="greeting-wrapper">
                <h1>Broadcast <span className="text-gradient">Campaigns</span></h1>
                <p className="business-tag"><Megaphone size={14} /> 2 ACTIVE BROADCASTS</p>
              </div>
              <div className="overview-actions">
                <button className="btn-glow"><Plus size={18} style={{ marginRight: '8px' }} /> Create Campaign</button>
              </div>
            </div>

            {/* Metrics Overview */}
            <div className="bento-status-grid" style={{ marginBottom: '40px' }}>
              <div className="bento-card" style={{ padding: '30px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h4 style={{ color: 'var(--text-dim)', fontSize: '14px', margin: '0 0 10px 0' }}>Total Messages Sent</h4>
                    <h2 style={{ fontSize: '36px', fontWeight: '900', margin: 0 }}>124,592</h2>
                  </div>
                  <div className="bento-icon-wrapper" style={{ color: '#3B82F6', width: '50px', height: '50px' }}><Send size={24} /></div>
                </div>
                <div style={{ marginTop: '15px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: '#10B981', fontWeight: 'bold' }}>
                  <TrendingUp size={16} /> +14.5% from last month
                </div>
              </div>
              <div className="bento-card" style={{ padding: '30px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h4 style={{ color: 'var(--text-dim)', fontSize: '14px', margin: '0 0 10px 0' }}>Avg. Open Rate</h4>
                    <h2 style={{ fontSize: '36px', fontWeight: '900', margin: 0 }}>68.2%</h2>
                  </div>
                  <div className="bento-icon-wrapper" style={{ color: '#10B981', width: '50px', height: '50px' }}><CheckCheck size={24} /></div>
                </div>
                <div style={{ marginTop: '15px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: '#10B981', fontWeight: 'bold' }}>
                  <TrendingUp size={16} /> +2.1% from last month
                </div>
              </div>
              <div className="bento-card" style={{ padding: '30px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h4 style={{ color: 'var(--text-dim)', fontSize: '14px', margin: '0 0 10px 0' }}>Avg. Conversion Rate</h4>
                    <h2 style={{ fontSize: '36px', fontWeight: '900', margin: 0 }}>4.8%</h2>
                  </div>
                  <div className="bento-icon-wrapper" style={{ color: '#F59E0B', width: '50px', height: '50px' }}><Zap size={24} /></div>
                </div>
                <div style={{ marginTop: '15px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: 'var(--text-dim)', fontWeight: 'bold' }}>
                  Consistent
                </div>
              </div>
            </div>

            {/* Campaign List */}
            <div className="campaigns-list">
              <h3 style={{ fontSize: '20px', fontWeight: '800', marginBottom: '20px', color: '#fff' }}>Recent Broadcasts</h3>

              <div className="bento-card" style={{ padding: '0', overflow: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                  <thead>
                    <tr style={{ background: 'rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                      <th style={{ padding: '20px', color: 'var(--text-dim)', fontWeight: '600', fontSize: '13px', textTransform: 'uppercase' }}>Campaign Name</th>
                      <th style={{ padding: '20px', color: 'var(--text-dim)', fontWeight: '600', fontSize: '13px', textTransform: 'uppercase' }}>Status</th>
                      <th style={{ padding: '20px', color: 'var(--text-dim)', fontWeight: '600', fontSize: '13px', textTransform: 'uppercase' }}>Audience</th>
                      <th style={{ padding: '20px', color: 'var(--text-dim)', fontWeight: '600', fontSize: '13px', textTransform: 'uppercase' }}>Performance</th>
                      <th style={{ padding: '20px', textAlign: 'right' }}></th>
                    </tr>
                  </thead>
                  <tbody>
                    {[{
                      id: 1, name: "Diwali Mega Sale Offer", date: "Today, 10:00 AM", status: "Active", audience: "45,000", read: 65, color: "#10B981"
                    }, {
                      id: 2, name: "Abandoned Cart Retargeting (Bulk)", date: "Yesterday, 4:30 PM", status: "Completed", audience: "1,240", read: 82, color: "#3B82F6"
                    }, {
                      id: 3, name: "New Collection Launch", date: "Oct 24, 2025", status: "Completed", audience: "12,500", read: 58, color: "#3B82F6"
                    }, {
                      id: 4, name: "Draft: Weekend Special", date: "Not scheduled", status: "Draft", audience: "-", read: 0, color: "#8696A0"
                    }].map(camp => (
                      <tr key={camp.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                        <td style={{ padding: '20px' }}>
                          <div style={{ fontWeight: '700', color: '#fff', fontSize: '15px' }}>{camp.name}</div>
                          <div style={{ color: 'var(--text-dim)', fontSize: '13px', marginTop: '4px' }}>{camp.date}</div>
                        </td>
                        <td style={{ padding: '20px' }}>
                          <span style={{ background: `rgba(${camp.color === '#10B981' ? '16' : camp.color === '#8696A0' ? '134' : '59'}, ${camp.color === '#10B981' ? '185' : camp.color === '#8696A0' ? '150' : '130'}, ${camp.color === '#10B981' ? '129' : camp.color === '#8696A0' ? '160' : '246'}, 0.1)`, color: camp.color, padding: '6px 12px', borderRadius: '50px', fontSize: '12px', fontWeight: '800', border: `1px solid rgba(${camp.color === '#10B981' ? '16' : camp.color === '#8696A0' ? '134' : '59'}, ${camp.color === '#10B981' ? '185' : camp.color === '#8696A0' ? '150' : '130'}, ${camp.color === '#10B981' ? '129' : camp.color === '#8696A0' ? '160' : '246'}, 0.3)` }}>
                            {camp.status}
                          </span>
                        </td>
                        <td style={{ padding: '20px', fontWeight: '600', color: '#fff' }}>{camp.audience}</td>
                        <td style={{ padding: '20px' }}>
                          {camp.status !== 'Draft' ? (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                              <div style={{ width: '100px', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '10px', overflow: 'hidden' }}>
                                <div style={{ width: `${camp.read}%`, height: '100%', background: camp.color, borderRadius: '10px' }}></div>
                              </div>
                              <span style={{ fontSize: '13px', fontWeight: 'bold', color: camp.color }}>{camp.read}% Read</span>
                            </div>
                          ) : (
                            <span style={{ color: 'var(--text-dim)' }}>—</span>
                          )}
                        </td>
                        <td style={{ padding: '20px', textAlign: 'right' }}>
                          <button style={{ background: 'transparent', border: 'none', color: 'var(--text-dim)', cursor: 'pointer' }}><MoreHorizontal size={20} /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ) : activeTab === 'settings' ? (
          <div style={{ display: 'flex', height: '100%', padding: '40px', background: '#0a0d0c' }}>
            {/* Settings Sidebar */}
            <div style={{ width: '250px', borderRight: '1px solid rgba(255,255,255,0.05)', paddingRight: '30px' }}>
              <h1 style={{ fontSize: '28px', fontWeight: '900', marginBottom: '40px' }}>Settings</h1>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <button onClick={() => setSettingsTab('profile')} style={{ background: settingsTab === 'profile' ? 'rgba(255,255,255,0.05)' : 'transparent', textAlign: 'left', padding: '12px 15px', borderRadius: '8px', border: 'none', color: settingsTab === 'profile' ? '#fff' : 'var(--text-dim)', cursor: 'pointer', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Users size={16} /> General Profile
                </button>
                <button onClick={() => setSettingsTab('preferences')} style={{ background: settingsTab === 'preferences' ? 'rgba(255,255,255,0.05)' : 'transparent', textAlign: 'left', padding: '12px 15px', borderRadius: '8px', border: 'none', color: settingsTab === 'preferences' ? '#fff' : 'var(--text-dim)', cursor: 'pointer', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Settings size={16} /> Preferences
                </button>
                <button onClick={() => setSettingsTab('integrations')} style={{ background: settingsTab === 'integrations' ? 'rgba(255,255,255,0.05)' : 'transparent', textAlign: 'left', padding: '12px 15px', borderRadius: '8px', border: 'none', color: settingsTab === 'integrations' ? '#fff' : 'var(--text-dim)', cursor: 'pointer', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Globe size={16} /> Social Integrations
                </button>
                <button onClick={() => setSettingsTab('widget')} style={{ background: settingsTab === 'widget' ? 'rgba(255,255,255,0.05)' : 'transparent', textAlign: 'left', padding: '12px 15px', borderRadius: '8px', border: 'none', color: settingsTab === 'widget' ? '#fff' : 'var(--text-dim)', cursor: 'pointer', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Layout size={16} /> Website Widget
                </button>
                <button onClick={() => setSettingsTab('developer')} style={{ background: settingsTab === 'developer' ? 'rgba(255,255,255,0.05)' : 'transparent', textAlign: 'left', padding: '12px 15px', borderRadius: '8px', border: 'none', color: settingsTab === 'developer' ? '#fff' : 'var(--text-dim)', cursor: 'pointer', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Zap size={16} /> Developer & API
                </button>
                <button onClick={() => setSettingsTab('billing')} style={{ background: settingsTab === 'billing' ? 'rgba(255,255,255,0.05)' : 'transparent', textAlign: 'left', padding: '12px 15px', borderRadius: '8px', border: 'none', color: settingsTab === 'billing' ? '#fff' : 'var(--text-dim)', cursor: 'pointer', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Shield size={16} /> Billing & Plan
                </button>
              </div>
            </div>

            {/* Settings Content Area */}
            <div style={{ flex: 1, paddingLeft: '40px', overflowY: 'auto' }}>
              <div style={{ maxWidth: '700px' }}>
                {settingsTab === 'profile' && (
                  <div style={{ animation: 'fadeIn 0.3s' }}>
                    <h2 style={{ fontSize: '24px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '15px', marginBottom: '30px' }}>General Profile</h2>

                    <div style={{ marginBottom: '25px' }}>
                      <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-dim)', fontSize: '13px', fontWeight: '600', textTransform: 'uppercase' }}>Company / Workspace Name</label>
                      <input type="text" defaultValue={onboardingData?.company || "My Business"} style={{ width: '100%', padding: '12px 15px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: 'white', outline: 'none' }} />
                    </div>

                    <div style={{ marginBottom: '25px' }}>
                      <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-dim)', fontSize: '13px', fontWeight: '600', textTransform: 'uppercase' }}>Administrator Email</label>
                      <input type="email" defaultValue={onboardingData?.user?.email || "admin@company.com"} style={{ width: '100%', padding: '12px 15px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: 'white', outline: 'none' }} />
                      <p style={{ fontSize: '12px', color: 'var(--text-dim)', marginTop: '8px' }}>Used for important platform notifications and billing receipts.</p>
                    </div>

                    <div style={{ marginBottom: '40px' }}>
                      <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-dim)', fontSize: '13px', fontWeight: '600', textTransform: 'uppercase' }}>Industry Category</label>
                      <select style={{ width: '100%', padding: '12px 15px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: 'white', outline: 'none', appearance: 'none' }}>
                        <option>E-commerce & Retail</option>
                        <option>Software & SaaS</option>
                        <option>Agency & Services</option>
                        <option>Healthcare</option>
                        <option>Education</option>
                      </select>
                    </div>

                    <button className="btn-glow" style={{ padding: '12px 24px', display: 'flex', alignItems: 'center', gap: '8px' }}><Save size={18} /> Save Profile</button>
                  </div>
                )}

                {settingsTab === 'preferences' && (
                  <div style={{ animation: 'fadeIn 0.3s' }}>
                    <h2 style={{ fontSize: '24px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '15px', marginBottom: '30px' }}>Preferences</h2>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', marginBottom: '15px' }}>
                      <div>
                        <div style={{ fontWeight: 'bold', fontSize: '15px' }}>Dark Mode Theme</div>
                        <div style={{ fontSize: '13px', color: 'var(--text-dim)', marginTop: '4px' }}>Use high-contrast dark colors across the dashboard</div>
                      </div>
                      <div onClick={() => setPrefSettings(p => ({ ...p, darkMode: !p.darkMode }))} style={{ width: '48px', height: '26px', background: prefSettings.darkMode ? 'var(--neon-green)' : 'rgba(255,255,255,0.2)', borderRadius: '13px', position: 'relative', cursor: 'pointer', transition: '0.3s' }}>
                        <div style={{ width: '20px', height: '20px', background: prefSettings.darkMode ? '#000' : '#fff', borderRadius: '50%', position: 'absolute', top: '3px', left: prefSettings.darkMode ? '25px' : '3px', transition: '0.3s' }}></div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', marginBottom: '30px' }}>
                      <div>
                        <div style={{ fontWeight: 'bold', fontSize: '15px' }}>Daily Email Alerts</div>
                        <div style={{ fontSize: '13px', color: 'var(--text-dim)', marginTop: '4px' }}>Get a daily morning summary of leads and messages</div>
                      </div>
                      <div onClick={() => setPrefSettings(p => ({ ...p, emailAlerts: !p.emailAlerts }))} style={{ width: '48px', height: '26px', background: prefSettings.emailAlerts ? 'var(--neon-green)' : 'rgba(255,255,255,0.2)', borderRadius: '13px', position: 'relative', cursor: 'pointer', transition: '0.3s' }}>
                        <div style={{ width: '20px', height: '20px', background: prefSettings.emailAlerts ? '#000' : '#fff', borderRadius: '50%', position: 'absolute', top: '3px', left: prefSettings.emailAlerts ? '25px' : '3px', transition: '0.3s' }}></div>
                      </div>
                    </div>

                    <div style={{ marginBottom: '40px' }}>
                      <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-dim)', fontSize: '13px', fontWeight: '600', textTransform: 'uppercase' }}>Default Timezone</label>
                      <select style={{ width: '100%', padding: '12px 15px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: 'white', outline: 'none', appearance: 'none' }}>
                        <option value="Asia/Kolkata">India Standard Time (IST)</option>
                        <option value="UTC">Coordinated Universal Time (UTC)</option>
                        <option value="America/New_York">Eastern Time (EST)</option>
                        <option value="Europe/London">Greenwich Mean Time (GMT)</option>
                      </select>
                    </div>
                  </div>
                )}

                {settingsTab === 'integrations' && (
                  <div style={{ animation: 'fadeIn 0.3s' }}>
                    <h2 style={{ fontSize: '24px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '15px', marginBottom: '30px' }}>Social Integrations</h2>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                      {/* WhatsApp */}
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                          <div style={{ background: '#25D366', padding: '12px', borderRadius: '50%' }}><MessageSquare size={20} color="white" /></div>
                          <div>
                            <div style={{ fontWeight: 'bold', fontSize: '16px' }}>WhatsApp Business</div>
                            <div style={{ fontSize: '13px', color: 'var(--text-dim)', marginTop: '2px' }}>Connected to {onboardingData?.platformId || '+91 98765 43210'}</div>
                          </div>
                        </div>
                        <button style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', padding: '8px 16px', borderRadius: '6px', fontSize: '13px', cursor: 'pointer', fontWeight: 'bold' }}>Manage</button>
                      </div>

                      {/* Instagram */}
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                          <div style={{ background: 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)', padding: '12px', borderRadius: '50%' }}><Instagram size={20} color="white" /></div>
                          <div>
                            <div style={{ fontWeight: 'bold', fontSize: '16px' }}>Instagram Direct</div>
                            <div style={{ fontSize: '13px', color: 'var(--text-dim)', marginTop: '2px' }}>{onboardingData?.platformId ? `@${onboardingData.platformId}` : 'Not connected'}</div>
                          </div>
                        </div>
                        {onboardingData?.platformId ? (
                          <button style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', padding: '8px 16px', borderRadius: '6px', fontSize: '13px', cursor: 'pointer', fontWeight: 'bold' }}>Manage</button>
                        ) : (
                          <button style={{ background: 'var(--electric-cyan)', border: 'none', color: '#000', padding: '8px 16px', borderRadius: '6px', fontSize: '13px', fontWeight: 'bold', cursor: 'pointer' }}>Connect</button>
                        )}
                      </div>

                      {/* Facebook */}
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                          <div style={{ background: '#1877F2', padding: '12px', borderRadius: '50%' }}><Facebook size={20} color="white" /></div>
                          <div>
                            <div style={{ fontWeight: 'bold', fontSize: '16px' }}>Facebook Messenger</div>
                            <div style={{ fontSize: '13px', color: 'var(--text-dim)', marginTop: '2px' }}>Not connected</div>
                          </div>
                        </div>
                        <button style={{ background: 'var(--electric-cyan)', border: 'none', color: '#000', padding: '8px 16px', borderRadius: '6px', fontSize: '13px', fontWeight: 'bold', cursor: 'pointer' }}>Connect</button>
                      </div>
                    </div>
                  </div>
                )}

                {settingsTab === 'widget' && (
                  <div style={{ animation: 'fadeIn 0.3s' }}>
                    <h2 style={{ fontSize: '24px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '15px', marginBottom: '30px' }}>Website Widget</h2>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', marginBottom: '30px' }}>
                      <div>
                        <div style={{ fontWeight: 'bold', fontSize: '15px' }}>Enable Live Chat Bubble</div>
                        <div style={{ fontSize: '13px', color: 'var(--text-dim)', marginTop: '4px' }}>Show the chat widget on your live website</div>
                      </div>
                      <div onClick={() => setPrefSettings(p => ({ ...p, chatWidget: !p.chatWidget }))} style={{ width: '48px', height: '26px', background: prefSettings.chatWidget ? 'var(--electric-cyan)' : 'rgba(255,255,255,0.2)', borderRadius: '13px', position: 'relative', cursor: 'pointer', transition: '0.3s' }}>
                        <div style={{ width: '20px', height: '20px', background: prefSettings.chatWidget ? '#000' : '#fff', borderRadius: '50%', position: 'absolute', top: '3px', left: prefSettings.chatWidget ? '25px' : '3px', transition: '0.3s' }}></div>
                      </div>
                    </div>

                    {prefSettings.chatWidget && (
                      <div style={{ animation: 'fadeIn 0.3s', padding: '25px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                        <div style={{ marginBottom: '25px' }}>
                          <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-dim)', fontSize: '13px', fontWeight: '600', textTransform: 'uppercase' }}>Allowed Domains (CORS)</label>
                          <input type="text" placeholder="e.g., yoursite.com, shop.yoursite.com" style={{ width: '100%', padding: '12px 15px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: 'white', outline: 'none' }} />
                          <p style={{ fontSize: '12px', color: 'var(--text-dim)', marginTop: '8px' }}>Only these domains can load your chat widget.</p>
                        </div>

                        <div>
                          <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-dim)', fontSize: '13px', fontWeight: '600', textTransform: 'uppercase' }}>Installation Script</label>
                          <div style={{ position: 'relative', background: '#000', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)', padding: '20px', overflow: 'hidden' }}>
                            <code style={{ color: 'var(--electric-cyan)', fontSize: '13px', wordBreak: 'break-all', fontFamily: 'monospace' }}>
                              &lt;script src="https://cdn.chatflow.ai/widget.js" data-id="cf_xyz123" defer&gt;&lt;/script&gt;
                            </code>
                            <button style={{ position: 'absolute', right: '10px', top: '10px', background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', padding: '6px', borderRadius: '4px', cursor: 'pointer' }}><Copy size={16} /></button>
                          </div>
                          <p style={{ fontSize: '12px', color: 'var(--text-dim)', marginTop: '10px' }}>Paste this right before the closing <code>&lt;/body&gt;</code> tag on your website.</p>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {settingsTab === 'developer' && (
                  <div style={{ animation: 'fadeIn 0.3s' }}>
                    <h2 style={{ fontSize: '24px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '15px', marginBottom: '30px' }}>Developer & API</h2>

                    <div style={{ padding: '25px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', marginBottom: '25px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                        <h3 style={{ fontSize: '16px', fontWeight: 'bold', margin: 0 }}>Production API Key</h3>
                        <button style={{ background: 'transparent', border: 'none', color: 'var(--electric-cyan)', fontSize: '13px', fontWeight: 'bold', cursor: 'pointer' }}>Regenerate Key</button>
                      </div>
                      <div style={{ position: 'relative' }}>
                        <input type="password" value="sk_live_51Mzxyzxyzxyz..." readOnly style={{ width: '100%', padding: '15px', background: '#000', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: 'white', outline: 'none', fontFamily: 'monospace', letterSpacing: '2px' }} />
                        <button style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', padding: '6px', borderRadius: '4px', cursor: 'pointer' }}><Copy size={16} /></button>
                      </div>
                      <p style={{ fontSize: '12px', color: 'var(--text-dim)', marginTop: '10px' }}>Use this key to authenticate API requests. Do not share it publicly.</p>
                    </div>

                    <div style={{ padding: '25px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', marginBottom: '25px' }}>
                      <div style={{ marginBottom: '15px' }}>
                        <h3 style={{ fontSize: '16px', fontWeight: 'bold', margin: 0 }}>Gemini AI Chat Integration</h3>
                      </div>
                      <div style={{ position: 'relative' }}>
                        <input type="password" value={geminiApiKey} onChange={(e) => { setGeminiApiKey(e.target.value); localStorage.setItem('gemini_api_key', e.target.value); }} placeholder="Paste your Gemini API Key here" style={{ width: '100%', padding: '15px', background: '#000', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: 'white', outline: 'none', fontFamily: 'monospace' }} />
                      </div>
                      <p style={{ fontSize: '12px', color: 'var(--text-dim)', marginTop: '10px' }}>This key powers the intelligent, multi-language responses in your Inbox simulation.</p>
                    </div>

                    <div style={{ padding: '25px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                      <div style={{ marginBottom: '15px' }}>
                        <h3 style={{ fontSize: '16px', fontWeight: 'bold', margin: 0 }}>Webhook Endpoint</h3>
                      </div>
                      <div style={{ position: 'relative' }}>
                        <input type="text" value="https://api.chatflow.ai/v1/webhooks/req_982xyz" readOnly style={{ width: '100%', padding: '15px', background: '#000', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: 'var(--electric-cyan)', outline: 'none', fontFamily: 'monospace' }} />
                        <button style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', padding: '6px', borderRadius: '4px', cursor: 'pointer' }}><Copy size={16} /></button>
                      </div>
                      <p style={{ fontSize: '12px', color: 'var(--text-dim)', marginTop: '10px' }}>Forward all incoming messages and events to your Make.com or n8n workflows.</p>
                    </div>
                  </div>
                )}

                {settingsTab === 'billing' && (
                  <div style={{ animation: 'fadeIn 0.3s' }}>
                    <h2 style={{ fontSize: '24px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '15px', marginBottom: '30px' }}>Billing & Plan</h2>

                    <div style={{ background: 'linear-gradient(135deg, rgba(20,28,24,1) 0%, rgba(10,14,12,1) 100%)', border: '1px solid var(--electric-cyan)', borderRadius: '16px', padding: '30px', position: 'relative', overflow: 'hidden' }}>
                      <div style={{ position: 'absolute', top: 0, right: 0, background: 'var(--electric-cyan)', color: '#000', padding: '6px 16px', fontSize: '12px', fontWeight: 'bold', borderBottomLeftRadius: '16px' }}>ACTIVE PLAN</div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '10px' }}>
                        <Shield size={32} color="var(--electric-cyan)" />
                        <h4 style={{ fontSize: '28px', fontWeight: '900', margin: 0 }}>Pro Plan</h4>
                      </div>
                      <p style={{ color: 'var(--text-dim)', fontSize: '15px', marginBottom: '30px' }}>₹1,999 / month • Renews automatically on Nov 24, 2026</p>

                      <div style={{ background: 'rgba(0,0,0,0.3)', padding: '20px', borderRadius: '12px', marginBottom: '30px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', marginBottom: '10px', fontWeight: 'bold' }}>
                          <span>Message Credits Usage</span>
                          <span style={{ color: 'var(--electric-cyan)' }}>85,000 / 100,000</span>
                        </div>
                        <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '10px', overflow: 'hidden' }}>
                          <div style={{ width: '85%', height: '100%', background: 'var(--electric-cyan)' }}></div>
                        </div>
                        <p style={{ fontSize: '12px', color: 'var(--text-dim)', marginTop: '10px', margin: '10px 0 0 0' }}>85% of your monthly quota used. Overages are billed at ₹0.50/msg.</p>
                      </div>

                      <div style={{ display: 'flex', gap: '15px' }}>
                        <button style={{ background: 'var(--electric-cyan)', border: 'none', color: '#000', padding: '12px 24px', borderRadius: '8px', fontSize: '14px', fontWeight: 'bold', cursor: 'pointer' }}>Manage Subscription</button>
                        <button style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: 'white', padding: '12px 24px', borderRadius: '8px', fontSize: '14px', fontWeight: 'bold', cursor: 'pointer' }}>Download Invoices</button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="placeholder-view">
            <Bot size={80} color="var(--accent-blue)" />
            <h2>{activeTab.toUpperCase()} Module</h2>
            <p>Enterprise automation features are running in synchronization with your n8n workflow.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;