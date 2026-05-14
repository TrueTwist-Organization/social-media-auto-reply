import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Bot, Megaphone, BellRing, Languages } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import './PremiumFeatureCards.css';

// 1. Unified Inbox Visual
const UnifiedInboxVisual = () => (
  <div className="premium-visual unified-inbox-visual">
    <div className="chat-interface-mock">
      <div className="chat-sidebar">
        <div className="sidebar-item active"></div>
        <div className="sidebar-item"></div>
        <div className="sidebar-item"></div>
      </div>
      <div className="chat-main">
        <div className="chat-bubble left"></div>
        <div className="chat-bubble right"></div>
        <div className="chat-bubble left short"></div>
      </div>
    </div>
    <div className="floating-icons">
      <div className="f-icon wa"><MessageCircle size={16} /></div>
      <div className="f-icon ig"><span style={{fontSize: '10px', fontWeight: 'bold', color: '#ec4899'}}>IG</span></div>
      <div className="f-icon fb"><span style={{fontSize: '10px', fontWeight: 'bold', color: '#3b82f6'}}>FB</span></div>
    </div>
  </div>
);

// 2. AI Auto Replies Visual
const AIAutoRepliesVisual = () => (
  <div className="premium-visual ai-auto-visual">
    <div className="ai-brain-core">
      <Bot size={40} className="bot-icon" />
      <div className="pulse-ring r1"></div>
      <div className="pulse-ring r2"></div>
    </div>
    <div className="flying-message m1">Customer Query?</div>
    <div className="flying-message m2 reply">AI Instant Reply!</div>
  </div>
);

// 3. Offer Campaigns Visual
const OfferCampaignsVisual = () => (
  <div className="premium-visual offer-visual">
    <div className="offer-dashboard-mock">
      <div className="offer-header">
        <Megaphone size={24} className="mega-icon" />
        <span className="offer-badge">50% OFF SALE</span>
      </div>
      <div className="chart-bars">
        <div className="bar b1"></div>
        <div className="bar b2"></div>
        <div className="bar b3"></div>
        <div className="bar b4"></div>
      </div>
    </div>
  </div>
);

// 4. Priority Alerts Visual
const PriorityAlertsVisual = () => (
  <div className="premium-visual alerts-visual">
    <div className="alert-bell-container">
      <BellRing size={48} className="bell-icon" />
      <div className="alert-badge pulse">3</div>
    </div>
    <div className="alert-toast t1">High Value Lead!</div>
    <div className="alert-toast t2">VIP Customer Message</div>
  </div>
);

// 5. Multi-Language Visual
const MultiLanguageVisual = () => (
  <div className="premium-visual language-visual">
    <div className="lang-bubbles">
      <div className="lang-bubble eng">Hello</div>
      <div className="translate-arrow">⇄</div>
      <div className="lang-bubble hin">नमस्ते</div>
      <div className="lang-bubble guj">કેમ છો</div>
    </div>
    <Languages size={32} className="lang-icon" />
  </div>
);

// 6. Follow-up Bot Visual
const FollowUpBotVisual = () => (
  <div className="premium-visual flow-visual">
    <div className="flow-node n1">Trigger Activated</div>
    <div className="flow-line l1"></div>
    <div className="flow-node n2"><Bot size={16}/> Wait 1 Hour</div>
    <div className="flow-line l2"></div>
    <div className="flow-node n3">Send Custom Offer</div>
  </div>
);


export default function PremiumFeatureCards() {
  const { t } = useLanguage();

  const featuresData = [
    { 
      title: t('feat_1_title'), 
      desc: t('feat_1_desc'), 
      visual: <UnifiedInboxVisual />,
      color: "#3b82f6" // blue
    },
    { 
      title: t('feat_2_title'), 
      desc: t('feat_2_desc'), 
      visual: <AIAutoRepliesVisual />,
      color: "#10b981" // green
    },
    { 
      title: t('feat_3_title'), 
      desc: t('feat_3_desc'), 
      visual: <OfferCampaignsVisual />,
      color: "#f59e0b" // orange
    },
    { 
      title: t('feat_4_title'), 
      desc: t('feat_4_desc'), 
      visual: <PriorityAlertsVisual />,
      color: "#ef4444" // red
    },
    { 
      title: t('feat_5_title'), 
      desc: t('feat_5_desc'), 
      visual: <MultiLanguageVisual />,
      color: "#8b5cf6" // purple
    },
    { 
      title: t('feat_6_title'), 
      desc: t('feat_6_desc'), 
      visual: <FollowUpBotVisual />,
      color: "#06b6d4" // cyan
    }
  ];

  return (
    <div className="premium-features-grid">
      {featuresData.map((f, i) => (
        <motion.div 
          key={i} 
          className="premium-feature-card"
          whileHover={{ y: -10, scale: 1.02 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          style={{ '--theme-color': f.color }}
        >
          <div className="card-visual-container">
            {f.visual}
            <div className="visual-overlay-glow"></div>
          </div>
          <div className="card-content">
            <h3 className="card-title">{f.title}</h3>
            <p className="card-desc">{f.desc}</p>
          </div>
          <div className="card-border-glow"></div>
        </motion.div>
      ))}
    </div>
  );
}
