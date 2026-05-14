import React, { useState, useEffect } from 'react';
import { Bot, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from './LanguageContext';
import './PremiumDashboardPreview.css';

const PremiumDashboardPreview = () => {
  const { t } = useLanguage();
  const [counts, setCounts] = useState({ messages: 1233, leads: 1234, sales: 3000 });

  useEffect(() => {
    const interval = setInterval(() => {
      setCounts(prev => ({
        messages: prev.messages + Math.floor(Math.random() * 5),
        leads: prev.leads + (Math.random() > 0.6 ? 1 : 0),
        sales: prev.sales + Math.floor(Math.random() * 50)
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="premium-dash-section">
      <div className="container">
        <h2 className="section-title-responsive">
          {t('dash_prev_title')} <span className="text-gradient">{t('dash_prev_grad')}</span>
        </h2>
        
        <div className="premium-dash-mockup">
          {/* Sidebar */}
          <div className="pd-sidebar">
            <div className="pd-logo-mock"><Bot size={24} color="#10b981" /></div>
            <div className="pd-nav-item"></div>
            <div className="pd-nav-item"></div>
            <div className="pd-nav-item"></div>
          </div>
          
          {/* Main Area */}
          <div className="pd-main">
            {/* Header */}
            <div className="pd-header">
              <div className="pd-tabs">
                <span className="pd-tab active">{t('dp_premium_chat')}</span>
                <span className="pd-tab">{t('dp_main_leads')}</span>
              </div>
              <button className="pd-btn-premium">{t('dp_premium_chat')}</button>
            </div>
            
            {/* Stats Row */}
            <div className="pd-stats-grid">
              <div className="pd-stat-card">
                <p className="pd-stat-title">{t('dp_total_msg')}</p>
                <div className="pd-stat-value-wrap">
                  <h3 className="pd-stat-value">{counts.messages.toLocaleString()}</h3>
                  <span className="pd-stat-badge"><TrendingUp size={12}/> 13%</span>
                </div>
              </div>
              
              <div className="pd-stat-card">
                <p className="pd-stat-title">{t('dp_new_leads')}</p>
                <div className="pd-stat-value-wrap">
                  <h3 className="pd-stat-value">{counts.leads.toLocaleString()}</h3>
                  <span className="pd-stat-badge"><TrendingUp size={12}/> 25%</span>
                </div>
              </div>
              
              <div className="pd-stat-card">
                <p className="pd-stat-title">{t('dp_sales')}</p>
                <div className="pd-stat-value-wrap">
                  <h3 className="pd-stat-value text-glow">₹{counts.sales.toLocaleString()}</h3>
                  <span className="pd-stat-badge"><TrendingUp size={12}/> 42%</span>
                </div>
              </div>
            </div>
            
            {/* Chart Area */}
            <div className="pd-chart-container">
              <div className="pd-chart-glow"></div>
              <svg className="pd-chart-svg" viewBox="0 0 1000 300" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
                  </linearGradient>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>
                
                {/* Fill Area */}
                <path 
                  className="pd-chart-fill"
                  d="M0,250 Q200,220 400,200 T800,80 L1000,60 L1000,300 L0,300 Z" 
                  fill="url(#chartGradient)" 
                />
                
                {/* Animated Line */}
                <motion.path 
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 2, ease: "easeInOut" }}
                  className="pd-chart-line"
                  d="M0,250 Q200,220 400,200 T800,80 L1000,60" 
                  fill="none" 
                  stroke="#10b981" 
                  strokeWidth="4" 
                  filter="url(#glow)"
                />
                
                {/* Animated Dot at end of chart */}
                <motion.circle 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 2, duration: 0.5 }}
                  cx="1000" cy="60" r="6" fill="#10b981" 
                />
              </svg>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
};

export default PremiumDashboardPreview;
