import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Play, MessageSquare, Clock, CalendarCheck, Puzzle, Star } from 'lucide-react';
import './HeroLaptop.css';
import { useLanguage } from './LanguageContext';

export default function HeroLaptop({ onStartFree }) {
  const { t } = useLanguage();

  return (
    <section className="hero-glass-container">
      <div className="hero-layout-split">
        {/* Left Side: Text & Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="hero-left-text"
        >
          <div className="hero-glass-label">
            <Sparkles size={14} color="#22c55e" /> {t('hero_badge')}
          </div>
          <h1 className="hero-glass-title">
            {t('hero_title_1')} <span>{t('hero_title_gradient')}</span>
          </h1>
          <p className="hero-glass-subtitle">
            {t('hero_desc')}
          </p>
          
          <div className="hero-btn-group">
            <button className="btn-glass-primary" onClick={onStartFree}>{t('hero_btn_main')} <ArrowRight size={18}/></button>
            <button className="btn-glass-secondary">{t('hero_btn_demo')} <Play size={16} fill="white"/></button>
          </div>

          {/* Features Grid */}
          <div className="hero-features-grid">
             <div className="feature-item">
                <div className="feature-icon"><MessageSquare size={20}/></div>
                <div className="feature-title">{t('feature_1_title')}</div>
                <div className="feature-desc">{t('feature_1_desc')}</div>
             </div>
             <div className="feature-item">
                <div className="feature-icon"><Clock size={20}/></div>
                <div className="feature-title">{t('feature_2_title')}</div>
                <div className="feature-desc">{t('feature_2_desc')}</div>
             </div>
             <div className="feature-item">
                <div className="feature-icon"><CalendarCheck size={20}/></div>
                <div className="feature-title">{t('feature_3_title')}</div>
                <div className="feature-desc">{t('feature_3_desc')}</div>
             </div>
             <div className="feature-item">
                <div className="feature-icon"><Puzzle size={20}/></div>
                <div className="feature-title">{t('feature_4_title')}</div>
                <div className="feature-desc">{t('feature_4_desc')}</div>
             </div>
          </div>

          {/* Social Proof */}
          <div className="hero-social-proof">
             <div className="avatar-group">
                <img src="https://i.pravatar.cc/100?img=1" alt="User 1" />
                <img src="https://i.pravatar.cc/100?img=2" alt="User 2" />
                <img src="https://i.pravatar.cc/100?img=3" alt="User 3" />
                <div className="avatar-count">+5K</div>
             </div>
             <div className="social-text">
                <span>Trusted by 5,000+ businesses worldwide</span>
                <div className="stars">
                   {[1,2,3,4,5].map(i => <Star key={i} size={14} fill="#eab308" color="#eab308"/>)}
                </div>
             </div>
          </div>

        </motion.div>

        {/* Right Side: Static Image provided by user */}
        <motion.div 
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 0.8, delay: 0.2 }}
           className="hero-right-image-container"
        >
           <img src="/home image.png" alt="Hero Showcase" className="hero-static-image" />
        </motion.div>
      </div>
    </section>
  );
}
