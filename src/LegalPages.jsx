import React, { useEffect } from 'react';
import { ArrowLeft, Mail, MapPin, Phone, Shield, FileText, Info, AlertTriangle, Briefcase } from 'lucide-react';

import './LegalPages.css';

const LegalPage = ({ pageType, onBack }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pageType]);

  const getContent = () => {
    switch (pageType) {
      case 'about':
        return (
          <>
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '60px', height: '60px', borderRadius: '15px', background: 'rgba(0, 229, 255, 0.1)', color: 'var(--electric-cyan)', marginBottom: '20px' }}>
                <Briefcase size={30} />
              </div>
              <h2 className="text-gradient legal-title" style={{ marginBottom: '15px' }}>About Us</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>Welcome to ChatFlow AI, India's leading omnichannel customer support automation platform.</p>
            </div>
            
            <div className="glass-card" style={{ padding: '30px', marginBottom: '30px', background: 'rgba(255,255,255,0.03)' }}>
              <h3 style={{ color: 'var(--electric-cyan)', marginBottom: '15px', fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Info size={24} /> Our Mission
              </h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8' }}>
                Founded in 2026, our mission is to empower small, medium, and local Indian businesses to scale their operations without the overhead of massive support teams. We believe that every business deserves access to enterprise-grade AI technology.
              </p>
            </div>

            <div className="glass-card" style={{ padding: '30px', background: 'rgba(255,255,255,0.03)' }}>
              <h3 style={{ color: 'var(--neon-green)', marginBottom: '15px', fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Briefcase size={24} /> Our Vision
              </h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8' }}>
                To make customer communication effortless, instant, and conversion-driven for every business owner in India.
              </p>
            </div>
          </>
        );
      case 'contact':
        return (
          <>
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '60px', height: '60px', borderRadius: '15px', background: 'rgba(0, 229, 255, 0.1)', color: 'var(--electric-cyan)', marginBottom: '20px' }}>
                <Mail size={30} />
              </div>
              <h2 className="text-gradient legal-title" style={{ marginBottom: '15px' }}>Contact Us</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>We're here to help! Reach out to us if you have any questions, feedback, or need support with your ChatFlow AI account.</p>
            </div>
            <div className="contact-grid">
              
              {/* Contact Form */}
              <div className="glass-card-premium" style={{ padding: '40px', textAlign: 'left' }}>
                <h3 style={{ color: 'white', marginBottom: '25px', fontSize: '1.5rem' }}>Send us a message</h3>
                <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }} onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <label style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '8px', fontSize: '0.9rem' }}>Full Name</label>
                    <input type="text" placeholder="John Doe" style={{ width: '100%', padding: '12px 15px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: 'white', outline: 'none' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '8px', fontSize: '0.9rem' }}>Email Address</label>
                    <input type="email" placeholder="john@example.com" style={{ width: '100%', padding: '12px 15px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: 'white', outline: 'none' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '8px', fontSize: '0.9rem' }}>Phone Number</label>
                    <input type="tel" placeholder="+91 98765 43210" style={{ width: '100%', padding: '12px 15px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: 'white', outline: 'none' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '8px', fontSize: '0.9rem' }}>Website URL</label>
                    <input type="url" placeholder="https://yourwebsite.com" style={{ width: '100%', padding: '12px 15px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: 'white', outline: 'none' }} />
                  </div>
                  <button type="submit" style={{ marginTop: '10px', padding: '15px', borderRadius: '12px', border: 'none', background: 'linear-gradient(135deg, var(--electric-cyan), var(--neon-green))', color: '#000', fontWeight: 'bold', cursor: 'pointer', transition: 'transform 0.2s' }} onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.02)'} onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}>
                    Submit Request
                  </button>
                </form>
              </div>

              {/* Contact Info Cards */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div className="glass-card-premium" style={{ padding: '30px', display: 'flex', alignItems: 'center', gap: '20px' }}>
                  <div style={{ background: 'rgba(0, 229, 255, 0.1)', padding: '15px', borderRadius: '50%' }}>
                    <Mail size={24} color="var(--electric-cyan)" />
                  </div>
                  <div>
                    <h4 style={{ color: 'white', fontSize: '1.2rem', marginBottom: '5px' }}>Email Us</h4>
                    <p style={{ color: 'var(--text-secondary)', margin: 0 }}>support@chatflowai.in</p>
                  </div>
                </div>

                <div className="glass-card-premium" style={{ padding: '30px', display: 'flex', alignItems: 'center', gap: '20px' }}>
                  <div style={{ background: 'rgba(34, 255, 153, 0.1)', padding: '15px', borderRadius: '50%' }}>
                    <Phone size={24} color="var(--neon-green)" />
                  </div>
                  <div>
                    <h4 style={{ color: 'white', fontSize: '1.2rem', marginBottom: '5px' }}>Call Us</h4>
                    <p style={{ color: 'var(--text-secondary)', margin: 0 }}>+91 98765 43210</p>
                  </div>
                </div>

                <div className="glass-card-premium" style={{ padding: '30px', display: 'flex', alignItems: 'center', gap: '20px' }}>
                  <div style={{ background: 'rgba(255, 153, 51, 0.1)', padding: '15px', borderRadius: '50%' }}>
                    <MapPin size={24} color="var(--amber-saffron)" />
                  </div>
                  <div>
                    <h4 style={{ color: 'white', fontSize: '1.2rem', marginBottom: '5px' }}>Visit Us</h4>
                    <p style={{ color: 'var(--text-secondary)', margin: 0, lineHeight: '1.4' }}>123 Tech Park, Sector 45<br/>Gurugram, Haryana - 122003</p>
                  </div>
                </div>
              </div>

            </div>
          </>
        );
      case 'privacy':
        return (
          <>
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '60px', height: '60px', borderRadius: '15px', background: 'rgba(34, 255, 153, 0.1)', color: 'var(--neon-green)', marginBottom: '20px' }}>
                <Shield size={30} />
              </div>
              <h2 className="text-gradient legal-title" style={{ marginBottom: '15px' }}>Privacy Policy</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Last updated: April 2026</p>
            </div>
            
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '30px', lineHeight: '1.8' }}>ChatFlow AI respects your privacy and is committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website or use our services.</p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div className="glass-card" style={{ padding: '25px', borderLeft: '4px solid var(--electric-cyan)' }}>
                <h3 style={{ color: 'white', marginBottom: '10px', fontSize: '1.3rem' }}>1. Data We Collect</h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7' }}>We may collect, use, store and transfer different kinds of personal data about you, including Identity Data, Contact Data, Technical Data, and Usage Data.</p>
              </div>
              
              <div className="glass-card" style={{ padding: '25px', borderLeft: '4px solid var(--neon-green)' }}>
                <h3 style={{ color: 'white', marginBottom: '10px', fontSize: '1.3rem' }}>2. How We Use Your Data</h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7' }}>We use your data to provide our automated chat services, manage your account, improve our platform, and comply with legal obligations.</p>
              </div>
              
              <div className="glass-card" style={{ padding: '25px', borderLeft: '4px solid var(--amber-saffron)' }}>
                <h3 style={{ color: 'white', marginBottom: '10px', fontSize: '1.3rem' }}>3. Data Security</h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7' }}>We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used, or accessed in an unauthorized way.</p>
              </div>
            </div>
          </>
        );
      case 'terms':
        return (
          <>
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '60px', height: '60px', borderRadius: '15px', background: 'rgba(255, 153, 51, 0.1)', color: 'var(--amber-saffron)', marginBottom: '20px' }}>
                <FileText size={30} />
              </div>
              <h2 className="text-gradient legal-title" style={{ marginBottom: '15px' }}>Terms & Conditions</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Last updated: April 2026</p>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div className="glass-card" style={{ padding: '25px', background: 'rgba(255,255,255,0.02)' }}>
                <h3 style={{ color: 'var(--electric-cyan)', marginBottom: '10px', fontSize: '1.3rem' }}>1. Acceptance of Terms</h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7' }}>By accessing and using ChatFlow AI, you accept and agree to be bound by the terms and provision of this agreement.</p>
              </div>
              
              <div className="glass-card" style={{ padding: '25px', background: 'rgba(255,255,255,0.02)' }}>
                <h3 style={{ color: 'var(--electric-cyan)', marginBottom: '10px', fontSize: '1.3rem' }}>2. Service Description</h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7' }}>ChatFlow AI provides an AI-powered customer support automation platform for WhatsApp, Instagram, Facebook, and Google Business.</p>
              </div>
              
              <div className="glass-card" style={{ padding: '25px', background: 'rgba(255,255,255,0.02)' }}>
                <h3 style={{ color: 'var(--electric-cyan)', marginBottom: '10px', fontSize: '1.3rem' }}>3. User Obligations</h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7' }}>You agree to use the service only for lawful purposes. You are strictly prohibited from using the platform to send spam, unsolicited promotional messages, or harmful content.</p>
              </div>
              
              <div className="glass-card" style={{ padding: '25px', background: 'rgba(255,255,255,0.02)' }}>
                <h3 style={{ color: 'var(--electric-cyan)', marginBottom: '10px', fontSize: '1.3rem' }}>4. Payment & Billing</h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7' }}>Subscriptions are billed on a monthly or annual basis. You may cancel your subscription at any time, but no refunds will be provided for partial months of service.</p>
              </div>
            </div>
          </>
        );
      case 'disclaimer':
        return (
          <>
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '60px', height: '60px', borderRadius: '15px', background: 'rgba(255, 100, 100, 0.1)', color: '#ff6b6b', marginBottom: '20px' }}>
                <AlertTriangle size={30} />
              </div>
              <h2 className="text-gradient legal-title" style={{ marginBottom: '15px' }}>Disclaimer</h2>
            </div>
            
            <div className="glass-card" style={{ padding: '40px', background: 'rgba(255,255,255,0.02)', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', background: 'linear-gradient(to bottom, #ff6b6b, var(--amber-saffron))' }}></div>
              
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '20px', lineHeight: '1.8' }}>
                The information contained on ChatFlow AI is for general information purposes only.
              </p>
              
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '20px', lineHeight: '1.8' }}>
                While we endeavor to keep the information up to date and correct, we make no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, suitability, or availability with respect to the website or the information, products, services, or related graphics contained on the website for any purpose.
              </p>
              
              <div style={{ background: 'rgba(255, 107, 107, 0.1)', padding: '20px', borderRadius: '12px', marginTop: '30px', border: '1px solid rgba(255, 107, 107, 0.2)' }}>
                <p style={{ color: '#ffb8b8', lineHeight: '1.7', margin: 0, display: 'flex', gap: '15px', alignItems: 'flex-start' }}>
                  <AlertTriangle size={24} style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>ChatFlow AI is an independent software provider and is not directly affiliated with, sponsored, or endorsed by Meta Platforms, Inc. (WhatsApp, Instagram, Facebook) or Google LLC.</span>
                </p>
              </div>
            </div>
          </>
        );
      default:
        return (
          <div style={{ textAlign: 'center', padding: '50px' }}>
            <h2 style={{ color: 'var(--text-secondary)' }}>Page not found.</h2>
          </div>
        );
    }
  };

  return (
    <div className="legal-container">
      {/* Background Mesh */}
      <div className="mesh-bg">
        <div className="mesh-blob" style={{ background: 'var(--electric-cyan)', top: '10%', left: '10%', width: '40vw', height: '40vw' }}></div>
        <div className="mesh-blob" style={{ background: 'var(--neon-green)', bottom: '10%', right: '10%', width: '35vw', height: '35vw', animationDelay: '-5s' }}></div>
      </div>

      <div className="legal-content-wrapper">
        <button 
          onClick={onBack}
          className="tilt-on-hover"
          style={{ 
            display: 'inline-flex', 
            alignItems: 'center', 
            gap: '10px', 
            background: 'rgba(255,255,255,0.05)', 
            border: '1px solid rgba(255,255,255,0.1)', 
            color: 'white', 
            cursor: 'pointer',
            fontSize: '15px',
            fontWeight: 500,
            marginBottom: '40px',
            padding: '10px 20px',
            borderRadius: '30px',
            transition: 'all 0.3s ease'
          }}
        >
          <ArrowLeft size={18} /> Back to Home
        </button>
        
        <div className="legal-main-card">
          {getContent()}
        </div>
      </div>
    </div>
  );
};

export default LegalPage;
