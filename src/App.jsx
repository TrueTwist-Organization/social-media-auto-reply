import React, { useState, useEffect } from 'react';
import {
  Bot,
  MessageCircle,
  Globe,
  MessageSquare,
  Zap,
  PlayCircle,
  CheckCircle,
  BarChart2,
  Gift,
  AlertCircle,
  RefreshCw,
  Smartphone,
  TrendingUp,
  Users,
  DollarSign,
  Menu,
  X
} from 'lucide-react';
import './App.css';
import Dashboard from './Dashboard.jsx';
import OnboardingWizard from './OnboardingWizard.jsx';
import LegalPage from './LegalPages.jsx';
import HeroLaptop from './HeroLaptop.jsx';
import Global3DBackground from './Global3DBackground.jsx';
import AutomationBackground from './AutomationBackground.jsx';
import PremiumFeatureCards from './PremiumFeatureCards';
import PremiumDashboardPreview from './PremiumDashboardPreview';
import { useLanguage } from './LanguageContext';

// Mock Dashboard Component for within the landing page
const DashboardMockup = () => {
  const [counts, setCounts] = useState({ messages: 12450, leads: 840, sales: 154000 });

  useEffect(() => {
    const interval = setInterval(() => {
      setCounts(prev => ({
        messages: prev.messages + Math.floor(Math.random() * 5),
        leads: prev.leads + (Math.random() > 0.8 ? 1 : 0),
        sales: prev.sales + Math.floor(Math.random() * 50)
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="laptop-mockup">
      <div className="laptop-screen">
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '30px', gap: '15px' }}>
          <div className="glass-card-premium" style={{ padding: '15px 20px', flex: 1 }}>
            <p style={{ fontSize: '10px', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px' }}>Messages</p>
            <h4 style={{ fontSize: '20px', color: 'var(--electric-cyan)', fontWeight: 800 }}>{counts.messages.toLocaleString()}</h4>
          </div>
          <div className="glass-card-premium" style={{ padding: '15px 20px', flex: 1 }}>
            <p style={{ fontSize: '10px', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px' }}>Leads</p>
            <h4 style={{ fontSize: '20px', color: 'var(--neon-green)', fontWeight: 800 }}>{counts.leads}</h4>
          </div>
          <div className="glass-card-premium" style={{ padding: '15px 20px', flex: 1 }}>
            <p style={{ fontSize: '10px', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px' }}>Sales</p>
            <h4 style={{ fontSize: '20px', color: '#FFF', fontWeight: 800 }}>₹{Math.floor(counts.sales / 1000)}k</h4>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '20px' }}>
          <div className="glass-card-premium" style={{ flex: 1.5, height: '220px', padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <span style={{ fontWeight: 700, fontSize: '14px' }}>Live Conversations</span>
              <div style={{ height: 8, width: 8, borderRadius: '50%', background: 'var(--neon-green)', boxShadow: '0 0 10px var(--neon-green)' }}></div>
            </div>
            {[1, 2, 3].map(i => (
              <div key={i} style={{ display: 'flex', gap: '12px', marginBottom: '15px', opacity: 1 - i * 0.2 }}>
                <div style={{ width: 35, height: 35, borderRadius: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}></div>
                <div style={{ flex: 1 }}>
                  <div style={{ height: 8, width: i === 1 ? '60%' : '40%', background: 'rgba(255,255,255,0.1)', borderRadius: 4, marginBottom: 6 }}></div>
                  <div style={{ height: 6, width: '80%', background: 'rgba(255,255,255,0.05)', borderRadius: 4 }}></div>
                </div>
              </div>
            ))}
          </div>
          <div className="glass-card-premium" style={{ flex: 1, height: '220px', padding: '20px' }}>
            <span style={{ fontWeight: 700, fontSize: '14px' }}>Platform Split</span>
            <div style={{ marginTop: '25px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '8px' }}>
                  <span>WhatsApp</span>
                  <span style={{ color: 'var(--neon-green)' }}>65%</span>
                </div>
                <div style={{ width: '100%', height: 6, background: 'rgba(255,255,255,0.05)', borderRadius: 3 }}>
                  <div style={{ width: '65%', height: '100%', background: 'var(--neon-green)', borderRadius: 3 }}></div>
                </div>
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '8px' }}>
                  <span>Instagram</span>
                  <span style={{ color: 'var(--electric-cyan)' }}>25%</span>
                </div>
                <div style={{ width: '100%', height: 6, background: 'rgba(255,255,255,0.05)', borderRadius: 3 }}>
                  <div style={{ width: '25%', height: '100%', background: 'var(--electric-cyan)', borderRadius: 3 }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Floating Chat Mockup to match user's reference image
const FloatingChatMockup = () => {
  return (
    <div className="glass-card-premium floating-chat" style={{
      position: 'absolute',
      bottom: '-30px',
      right: '-20px',
      width: '320px',
      padding: '20px',
      zIndex: 20,
      animation: 'float 5s ease-in-out infinite'
    }}>
      <div style={{ display: 'flex', gap: '10px', marginBottom: '15px', alignItems: 'center' }}>
        <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#FF5F56' }}></div>
        <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#FFBD2E' }}></div>
        <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#27C93F' }}></div>
        <span style={{ fontSize: '10px', opacity: 0.5, marginLeft: 'auto' }}>Live Support</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ alignSelf: 'flex-start', background: 'rgba(255,255,255,0.05)', padding: '10px 15px', borderRadius: '4px 15px 15px 15px', fontSize: '13px', border: '1px solid rgba(255,255,255,0.1)' }}>
          "Bhaiya, shop open hai?"
        </div>
        <div style={{ alignSelf: 'flex-end', background: 'rgba(16, 185, 129, 0.1)', padding: '10px 15px', borderRadius: '15px 4px 15px 15px', fontSize: '13px', border: '1px solid rgba(16, 185, 129, 0.2)', color: 'var(--electric-cyan)' }}>
          "Haan ji! Hum raat 9 PM tak open hain."
        </div>
        <div style={{ alignSelf: 'flex-start', background: 'rgba(255,255,255,0.05)', padding: '10px 15px', borderRadius: '4px 15px 15px 15px', fontSize: '13px', border: '1px solid rgba(255,255,255,0.1)' }}>
          "Delivery charge kitna hai?"
        </div>
      </div>
    </div>
  );
};

// Hero Visuals are now integrated directly into the main App component for exact layout alignment


const App = () => {
  const { language, toggleLanguage, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem('chatflow_is_logged_in') === 'true';
  });
  const [showDashboard, setShowDashboard] = useState(() => {
    return localStorage.getItem('chatflow_show_dashboard') === 'true';
  });
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentLegalPage, setCurrentLegalPage] = useState(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  useEffect(() => {
    localStorage.setItem('chatflow_show_dashboard', showDashboard ? 'true' : 'false');
  }, [showDashboard]);
  const handleStartFree = () => {
    setIsWizardOpen(true);
  };

  const LoginModal = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = () => {
      setError('');
      setLoading(true);
      setTimeout(() => {
        const users = JSON.parse(localStorage.getItem('chatflow_users') || '[]');
        const userData = users.find(u => u.user.email === email && u.user.password === password);
        if (userData) {
          localStorage.setItem('chatflow_current_user', JSON.stringify(userData));
          localStorage.setItem('chatflow_is_logged_in', 'true');
          localStorage.setItem('chatflow_show_dashboard', 'true');
          setIsLoginModalOpen(false);
          setIsLoggedIn(true);
          setShowDashboard(true);
        } else {
          setError('Invalid email or password. Please try again.');
        }
        setLoading(false);
      }, 1000);
    };

    return (
      <div className="wizard-overlay">
        <div className="wizard-container" style={{ maxWidth: '400px', minHeight: 'auto' }}>
          <div className="wizard-content" style={{ padding: '40px 30px', minHeight: 'auto' }}>
            <h2 style={{ marginBottom: '10px' }}>{t('login_welcome')}</h2>
            <p style={{ color: 'var(--text-dim)', fontSize: '14px', marginBottom: '25px' }}>{t('login_sub')}</p>

            {error && <div className="error-alert" style={{ width: '100%', marginBottom: '15px' }}><AlertCircle size={14} /> {error}</div>}

            <div className="input-group-pro" style={{ width: '100%', maxWidth: '100%', marginBottom: '15px' }}>
              <label htmlFor="login-email">Email Address</label>
              <input
                id="login-email"
                name="email_novalue"
                type="email"
                autoComplete="off"
                placeholder="Enter your email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                style={{ width: '100%', padding: '12px 15px', background: 'var(--wizard-bg)', border: '1px solid var(--wizard-border)', borderRadius: '8px', color: 'white' }}
              />
            </div>
            <div className="input-group-pro" style={{ width: '100%', maxWidth: '100%', marginBottom: '25px' }}>
              <label htmlFor="login-password">Password</label>
              <input
                id="login-password"
                name="password_novalue"
                type="password"
                autoComplete="new-password"
                placeholder="Enter your password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                style={{ width: '100%', padding: '12px 15px', background: 'var(--wizard-bg)', border: '1px solid var(--wizard-border)', borderRadius: '8px', color: 'white' }}
              />
            </div>

            <button className="btn-wizard-primary glow" onClick={handleLogin} style={{ width: '100%' }}>
              {loading ? "Verifying..." : t('login_btn')}
            </button>
            <button
              className="btn-prev"
              onClick={() => setIsLoginModalOpen(false)}
              style={{ width: '100%', justifyContent: 'center', marginTop: '10px' }}
            >
              {t('cancel')}
            </button>
          </div>
        </div>
      </div>
    );
  };


  if (showDashboard && isLoggedIn) {
    return <Dashboard 
      onLogout={() => {
        localStorage.removeItem('chatflow_current_user');
        localStorage.removeItem('chatflow_is_logged_in');
        localStorage.removeItem('chatflow_show_dashboard');
        localStorage.removeItem('chatflow_dashboard_tab');
        localStorage.removeItem('chatflow_inbox_channel');
        localStorage.removeItem('chatflow_dashboard_view_mode');
        localStorage.removeItem('chatflow_current_template');
        setIsLoggedIn(false);
        setShowDashboard(false);
      }} 
      onBackToWebsite={() => {
        setShowDashboard(false);
      }}
    />;
  }

  return (
    <>
      <AutomationBackground />

      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container header-content" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="logo" onClick={() => setCurrentLegalPage(null)} style={{ display: 'flex', alignItems: 'center', gap: '15px', cursor: 'pointer' }}>
            <div className="holographic-border" style={{ padding: '10px', borderRadius: '16px', display: 'flex', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
              <Bot size={32} color="var(--electric-cyan)" />
            </div>
            <span style={{ fontWeight: 900, fontSize: '32px', letterSpacing: '-1.5px', color: 'white' }}>ChatFlow <span className="text-gradient">AI</span></span>
          </div>

          {/* Desktop Nav */}
          <nav className="nav-links desktop-only">
            <a href="#features" onClick={() => setCurrentLegalPage(null)}>{t('nav_features')}</a>
            <a href="#process" onClick={() => setCurrentLegalPage(null)}>{t('nav_how_it_works')}</a>
            <a href="#pricing" onClick={() => setCurrentLegalPage(null)}>{t('nav_pricing')}</a>
          </nav>

          <div className="header-actions desktop-only" style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            <div className="lang-switcher" style={{ display: 'flex', gap: '4px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '4px', borderRadius: '12px 4px 12px 4px', backdropFilter: 'blur(10px)' }}>
              <button onClick={() => language !== 'en' && toggleLanguage()} style={{ background: language === 'en' ? 'linear-gradient(135deg, var(--electric-cyan), var(--neon-green))' : 'transparent', color: language === 'en' ? '#000' : '#fff', border: 'none', padding: '6px 12px', borderRadius: '10px 3px 10px 3px', fontWeight: '800', cursor: 'pointer', fontSize: '13px', transition: 'all 0.3s' }}>EN</button>
              <button onClick={() => language !== 'hi' && toggleLanguage()} style={{ background: language === 'hi' ? 'linear-gradient(135deg, var(--electric-cyan), var(--neon-green))' : 'transparent', color: language === 'hi' ? '#000' : '#fff', border: 'none', padding: '6px 12px', borderRadius: '10px 3px 10px 3px', fontWeight: '800', cursor: 'pointer', fontSize: '13px', transition: 'all 0.3s' }}>HI</button>
            </div>
            {isLoggedIn ? (
              <button onClick={() => setShowDashboard(true)} className="pulse-button">Go to Dashboard</button>
            ) : (
              <>
                <button onClick={() => setIsLoginModalOpen(true)} className="btn-secondary">{t('login')}</button>
                <button onClick={handleStartFree} className="pulse-button">{t('start_free')}</button>
              </>
            )}
          </div>

          {/* Mobile Right Actions */}
          <div className="mobile-only" style={{ alignItems: 'center', gap: '15px' }}>
            <div className="lang-switcher" style={{ display: 'flex', gap: '2px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '2px', borderRadius: '8px 2px 8px 2px', backdropFilter: 'blur(10px)' }}>
              <button onClick={() => language !== 'en' && toggleLanguage()} style={{ background: language === 'en' ? 'linear-gradient(135deg, var(--electric-cyan), var(--neon-green))' : 'transparent', color: language === 'en' ? '#000' : '#fff', border: 'none', padding: '4px 8px', borderRadius: '6px 2px 6px 2px', fontWeight: '800', cursor: 'pointer', fontSize: '11px', transition: 'all 0.3s' }}>EN</button>
              <button onClick={() => language !== 'hi' && toggleLanguage()} style={{ background: language === 'hi' ? 'linear-gradient(135deg, var(--electric-cyan), var(--neon-green))' : 'transparent', color: language === 'hi' ? '#000' : '#fff', border: 'none', padding: '4px 8px', borderRadius: '6px 2px 6px 2px', fontWeight: '800', cursor: 'pointer', fontSize: '11px', transition: 'all 0.3s' }}>HI</button>
            </div>
            {isLoggedIn && (
              <button onClick={() => setShowDashboard(true)} style={{ background: 'var(--electric-cyan)', color: '#020817', padding: '6px 12px', borderRadius: '8px', border: 'none', fontWeight: 'bold', fontSize: '13px', cursor: 'pointer' }}>Dashboard</button>
            )}
            <button
              className="mobile-menu-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              style={{ background: 'transparent', border: 'none', color: 'white', cursor: 'pointer', zIndex: 1000, position: 'relative', padding: '5px' }}
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="mobile-menu-overlay">
            <nav className="mobile-nav-links" style={{ textAlign: 'center', marginBottom: '10px' }}>
              <a href="#features" onClick={() => { setIsMobileMenuOpen(false); setCurrentLegalPage(null); }}>{t('nav_features')}</a>
              <a href="#process" onClick={() => { setIsMobileMenuOpen(false); setCurrentLegalPage(null); }}>{t('nav_how_it_works')}</a>
              <a href="#pricing" onClick={() => { setIsMobileMenuOpen(false); setCurrentLegalPage(null); }}>{t('nav_pricing')}</a>
            </nav>
            <div className="mobile-header-actions" style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '10px' }}>
              {isLoggedIn ? (
                <button onClick={() => { setShowDashboard(true); setIsMobileMenuOpen(false); }} style={{ background: 'var(--electric-cyan)', color: '#020817', padding: '12px', borderRadius: '8px', fontWeight: 800, border: 'none', cursor: 'pointer' }}>Go to Dashboard</button>
              ) : (
                <>
                  <button onClick={() => { setIsLoginModalOpen(true); setIsMobileMenuOpen(false); }} style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: 'white', padding: '12px', borderRadius: '8px', fontWeight: 600 }}>{t('login')}</button>
                  <button onClick={() => { handleStartFree(); setIsMobileMenuOpen(false); }} style={{ background: 'var(--electric-cyan)', color: '#020817', padding: '12px', borderRadius: '8px', fontWeight: 800, border: 'none' }}>{t('start_free')}</button>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      {currentLegalPage ? (
        <LegalPage pageType={currentLegalPage} onBack={() => setCurrentLegalPage(null)} />
      ) : (
        <>
          {/* HERO SECTION - FLOATING LAPTOP */}
          <HeroLaptop onStartFree={handleStartFree} />

          {/* FEATURES SECTION */}
          <section id="features" style={{ padding: '120px 0', position: 'relative' }}>
            <div className="container" style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 40px' }}>
              <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                <h2 className="section-title-responsive">{t('feat_title')} <span className="text-gradient">{t('feat_title_grad')}</span></h2>
                <p style={{ color: 'var(--text-dim)', fontSize: '18px', marginTop: '20px' }}>{t('feat_desc')}</p>
              </div>

              <PremiumFeatureCards />
            </div>
          </section>

          {/* HOW IT WORKS SECTION */}
          <section id="process" className="process-section-wrap">
            <h2 className="section-title-responsive">{t('process_title')} <span className="text-gradient">{t('process_grad')}</span></h2>
            <div className="how-it-works-visual">
              <div className="how-it-works-container-mobile">
                <div className="features-visual-box">
                  {/* The clean 3D Infinity Graphic */}
                  <img src="/image.png" alt="How It Works Visualization" className="process-main-img" />

                  {/* OVERLAYS AND CONNECTING LINES */}

                  {/* 1. First of its kind (Left) */}
                  <div className="overlay-node n1">
                    <div className="overlay-stat-card">{t('process_feat_1')}</div>
                    <div className="conn-line-down cl1"></div>
                    <div className="conn-circle">2</div>
                    <div className="conn-line-down cl2"></div>
                    <div className="conn-dot"></div>
                  </div>

                  {/* 2. 28x (Top Middle) */}
                  <div className="overlay-node n2">
                    <div className="overlay-stat-card p-large">
                      <span className="text-28x">28x</span>
                    </div>
                    <div className="conn-line-down cl1"></div>
                    <div className="conn-dot"></div>
                  </div>

                  {/* 3. Icon (Top Right) */}
                  <div className="overlay-node n3">
                    <div className="overlay-stat-card p-icon">
                      <BarChart2 className="n3-icon" color="#fff" />
                    </div>
                    <div className="conn-line-down cl1"></div>
                    <div className="conn-dot-large"></div>
                  </div>

                  {/* 4. Grid for Scalability (Bottom Middle) */}
                  <div className="overlay-node n4">
                    <div className="conn-dot"></div>
                    <div className="conn-line-up cl1"></div>
                    <div className="overlay-stat-card">{t('process_feat_2')}</div>
                  </div>

                  {/* 5. Market Spike (Bottom Right) */}
                  <div className="overlay-node n5">
                    <div className="conn-line-up cl1"></div>
                    <div className="overlay-stat-card">{t('process_feat_3')}</div>
                  </div>
                </div>
              </div>

              <style>{`
                .how-it-works-visual {
                  width: 100%;
                  margin: 0 auto;
                  position: relative;
                  display: flex;
                  justify-content: center;
                }

                .how-it-works-container-mobile {
                  width: 100%;
                  display: flex;
                  justify-content: center;
                  position: relative;
                  height: 400px;
                  overflow: visible;
                }

                .features-visual-box {
                  background: transparent;
                  position: relative;
                  display: block;
                  width: 1000px;
                  max-width: none !important;
                  height: 400px;
                  margin: 0 auto;
                  transform-origin: top center;
                }

                .overlay-stat-card {
                  background: rgba(26, 32, 44, 0.7);
                  backdrop-filter: blur(10px);
                  border: 1px solid rgba(255, 255, 255, 0.1);
                  border-radius: 12px;
                  padding: 12px 20px;
                  color: rgba(255, 255, 255, 0.9);
                  font-weight: 500;
                  font-size: 15px;
                  box-shadow: 0 10px 30px rgba(0,0,0,0.5);
                  white-space: nowrap;
                  letter-spacing: 0.3px;
                  position: relative;
                }
                .overlay-stat-card.p-large { padding: 12px 30px; }
                .overlay-stat-card.p-icon { padding: 15px; }
                .text-28x { font-size: 28px; font-weight: 800; color: #fff; }
                .n3-icon { width: 24px; height: 24px; }
                
                .conn-line-down { position: absolute; left: 50%; transform: translateX(-50%); width: 1px; background: rgba(255,255,255,0.3); }
                .conn-line-up { position: absolute; left: 50%; transform: translateX(-50%); width: 1px; background: rgba(255,255,255,0.3); bottom: 100%; }
                .conn-circle { position: absolute; left: 50%; transform: translateX(-50%); width: 40px; height: 40px; border-radius: 50%; background: rgba(59, 130, 246, 0.4); border: 2px solid rgba(147, 197, 253, 0.6); display: flex; align-items: center; justify-content: center; font-size: 20px; font-weight: bold; color: #fff; backdrop-filter: blur(10px); }
                .conn-dot { position: absolute; left: 50%; transform: translateX(-50%); width: 6px; height: 6px; border-radius: 50%; background: #fff; box-shadow: 0 0 8px #fff; }
                .conn-dot-large { position: absolute; left: 50%; transform: translateX(-50%); width: 10px; height: 10px; border-radius: 50%; background: #fff; box-shadow: 0 0 15px #fff; }

                .overlay-node { position: absolute; z-index: 2; animation: gentleFloat 4s infinite alternate ease-in-out; }
                .overlay-node:nth-child(even) { animation-delay: 1.5s; animation-duration: 5s; }
                
                @keyframes gentleFloat {
                  0% { transform: translateY(0px); }
                  100% { transform: translateY(-8px); }
                }

                /* Desktop Positions */
                .n1 { top: 15%; left: 15%; }
                .n1 .cl1 { top: 100%; height: 60px; }
                .n1 .conn-circle { top: calc(100% + 60px); }
                .n1 .cl2 { top: calc(100% + 100px); height: 50px; }
                .n1 .conn-dot { width: 8px; height: 8px; top: calc(100% + 150px); }

                .n2 { top: 12%; left: 42%; }
                .n2 .cl1 { top: 100%; height: 50px; }
                .n2 .conn-dot { top: calc(100% + 50px); }

                .n3 { top: 15%; right: 20%; }
                .n3 .cl1 { top: 100%; height: 50px; }
                .n3 .conn-dot-large { top: calc(100% + 50px); }

                .n4 { bottom: 25%; left: 42%; }
                .n4 .cl1 { height: 40px; }
                .n4 .conn-dot { bottom: calc(100% + 40px); }

                .n5 { bottom: 35%; right: 12%; }
                .n5 .cl1 { height: 25px; }

                .process-main-img {
                  width: 100%;
                  height: 100%;
                  object-fit: contain;
                  z-index: 1;
                  position: relative;
                }
                .process-section-wrap {
                  padding: 100px 0;
                  text-align: center;
                  position: relative;
                  overflow: hidden;
                }

                /* Responsiveness via precise scale math */
                @media (max-width: 1200px) {
                  .how-it-works-container-mobile { height: 350px; }
                  .features-visual-box { transform: scale(0.85); }
                }
                @media (max-width: 992px) {
                  .how-it-works-container-mobile { height: 300px; }
                  .features-visual-box { transform: scale(0.7); }
                }
                @media (max-width: 768px) {
                  .process-section-wrap {
                    padding: 40px 0;
                  }
                  .how-it-works-container-mobile {
                    width: 100%;
                    display: flex;
                    justify-content: center;
                    position: relative;
                    overflow: hidden;
                  }
                  .features-visual-box {
                    width: 1000px !important;
                    max-width: none !important;
                    height: 400px !important;
                    position: absolute;
                    left: 50%;
                    transform: translateX(-50%) scale(0.72);
                    transform-origin: top center;
                    margin: 0;
                  }
                }

                @media (max-width: 680px) {
                  .features-visual-box { transform: translateX(-50%) scale(0.68); }
                  .how-it-works-container-mobile { height: 275px; }
                }
                @media (max-width: 600px) {
                  .features-visual-box { transform: translateX(-50%) scale(0.62); }
                  .how-it-works-container-mobile { height: 250px; }
                }
                @media (max-width: 520px) {
                  .features-visual-box { transform: translateX(-50%) scale(0.55); }
                  .how-it-works-container-mobile { height: 225px; }
                }
                @media (max-width: 440px) {
                  .features-visual-box { transform: translateX(-50%) scale(0.48); }
                  .how-it-works-container-mobile { height: 195px; }
                }
                @media (max-width: 380px) {
                  .features-visual-box { transform: translateX(-50%) scale(0.44); }
                  .how-it-works-container-mobile { height: 180px; }
                }
                @media (max-width: 340px) {
                  .features-visual-box { transform: translateX(-50%) scale(0.38); }
                  .how-it-works-container-mobile { height: 155px; }
                }
              `}</style>
            </div>
          </section>

          {/* PRICING SECTION */}
          <section id="pricing" style={{ padding: '100px 0', position: 'relative' }}>
            <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 40px' }}>
              <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                <h2 className="section-title-responsive">{t('pricing_title')} <span className="text-gradient">{t('pricing_grad')}</span></h2>
                <p style={{ color: 'var(--text-dim)', fontSize: '18px', marginTop: '20px' }}>Start for free, then scale as your business grows.</p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', alignItems: 'stretch' }}>

                {/* Starter Plan */}
                <div className="glass-card-premium" style={{ padding: '40px', display: 'flex', flexDirection: 'column', gap: '20px', borderRadius: '24px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <div style={{ padding: '8px 16px', background: 'rgba(255,255,255,0.05)', borderRadius: '50px', width: 'fit-content', fontSize: '14px', fontWeight: 600 }}>Starter</div>
                  <div style={{ fontSize: '48px', fontWeight: 900 }}>Free<span style={{ fontSize: '16px', fontWeight: 400, color: 'var(--text-dim)' }}>/forever</span></div>
                  <p style={{ color: 'var(--text-dim)' }}>Perfect for small businesses just getting started.</p>
                  <div style={{ height: '1px', background: 'rgba(255,255,255,0.05)', width: '100%', margin: '10px 0' }}></div>
                  <ul style={{ listStyle: 'none', padding: 0, margin: '0', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><CheckCircle size={18} color="var(--text-dim)" /> <span>Up to 100 chats/mo</span></li>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><CheckCircle size={18} color="var(--text-dim)" /> <span>WhatsApp Integration</span></li>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><CheckCircle size={18} color="var(--text-dim)" /> <span>Basic AI Replies</span></li>
                  </ul>
                  <button className="btn-secondary" style={{ width: '100%', marginTop: 'auto', background: 'transparent', border: '1px solid rgba(255,255,255,0.2)' }} onClick={handleStartFree}>Start for Free</button>
                </div>

                {/* Pro Plan */}
                <div className="glass-card-premium" style={{ padding: '40px', display: 'flex', flexDirection: 'column', gap: '20px', borderRadius: '24px', background: 'rgba(0, 212, 255, 0.03)', border: '1px solid var(--electric-cyan)', transform: 'scale(1.05)', position: 'relative', boxShadow: '0 20px 40px rgba(0,0,0,0.4), inset 0 0 20px rgba(0, 212, 255, 0.05)' }}>
                  <div style={{ position: 'absolute', top: '-15px', right: '30px', background: 'linear-gradient(90deg, var(--electric-cyan), var(--neon-green))', color: '#020817', padding: '6px 16px', borderRadius: '12px 4px 12px 4px', fontSize: '12px', fontWeight: 800, boxShadow: '0 5px 15px rgba(0, 212, 255, 0.3)' }}>MOST POPULAR</div>
                  <div style={{ padding: '8px 16px', background: 'rgba(0, 212, 255, 0.1)', color: 'var(--electric-cyan)', borderRadius: '50px', width: 'fit-content', fontSize: '14px', fontWeight: 600 }}>Professional</div>
                  <div style={{ fontSize: '48px', fontWeight: 900 }}>₹1,999<span style={{ fontSize: '16px', fontWeight: 400, color: 'var(--text-dim)' }}>/mo</span></div>
                  <p style={{ color: 'var(--text-dim)' }}>For growing businesses that need more power.</p>
                  <div style={{ height: '1px', background: 'rgba(255,255,255,0.05)', width: '100%', margin: '10px 0' }}></div>
                  <ul style={{ listStyle: 'none', padding: 0, margin: '0', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><CheckCircle size={18} color="var(--electric-cyan)" /> <span style={{ color: '#fff' }}>Unlimited chats</span></li>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><CheckCircle size={18} color="var(--electric-cyan)" /> <span style={{ color: '#fff' }}>All Platforms (WA, IG, FB)</span></li>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><CheckCircle size={18} color="var(--electric-cyan)" /> <span style={{ color: '#fff' }}>Advanced AI & Templates</span></li>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><CheckCircle size={18} color="var(--electric-cyan)" /> <span style={{ color: '#fff' }}>Priority Support</span></li>
                  </ul>
                  <button className="btn-wizard-primary glow" style={{ width: '100%', marginTop: 'auto' }} onClick={handleStartFree}>Upgrade to Pro</button>
                </div>

                {/* Enterprise Plan */}
                <div className="glass-card-premium" style={{ padding: '40px', display: 'flex', flexDirection: 'column', gap: '20px', borderRadius: '24px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <div style={{ padding: '8px 16px', background: 'rgba(255,255,255,0.05)', borderRadius: '50px', width: 'fit-content', fontSize: '14px', fontWeight: 600 }}>Enterprise</div>
                  <div style={{ fontSize: '48px', fontWeight: 900 }}>Custom</div>
                  <p style={{ color: 'var(--text-dim)' }}>For large operations needing custom deployment.</p>
                  <div style={{ height: '1px', background: 'rgba(255,255,255,0.05)', width: '100%', margin: '10px 0' }}></div>
                  <ul style={{ listStyle: 'none', padding: 0, margin: '0', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><CheckCircle size={18} color="var(--text-dim)" /> <span>Dedicated Account Manager</span></li>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><CheckCircle size={18} color="var(--text-dim)" /> <span>Custom AI Fine-tuning</span></li>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><CheckCircle size={18} color="var(--text-dim)" /> <span>Custom API Integrations</span></li>
                  </ul>
                  <button className="btn-secondary" style={{ width: '100%', marginTop: 'auto', background: 'transparent', border: '1px solid rgba(255,255,255,0.2)' }} onClick={handleStartFree}>Contact Sales</button>
                </div>
              </div>
            </div>
          </section>



          {/* DASHBOARD PREVIEW */}
          <PremiumDashboardPreview />

          {/* FINAL CTA */}
          <section style={{ padding: '150px 0', textAlign: 'center' }}>
            <div className="container" style={{ maxWidth: '800px', margin: '0 auto', padding: '0 20px' }}>
              <h2 style={{ fontSize: '56px', fontWeight: 900, marginBottom: '20px', lineHeight: 1.1 }}>
                {t('cta_title_1')} <br />
                <span className="text-gradient" style={{ background: 'linear-gradient(90deg, #10b981, #3b82f6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                  {t('cta_title_2')}
                </span>
              </h2>
              <button onClick={handleStartFree} className="pulse-button" style={{ background: 'var(--electric-cyan)', color: '#020817', padding: '15px 40px', borderRadius: '16px 4px 16px 4px', fontWeight: 800, fontSize: '20px', border: 'none', cursor: 'pointer', marginTop: '30px' }}>
                {t('cta_btn')}
              </button>
            </div>
          </section>
        </>
      )}
      {/* FOOTER */}
      <footer className="footer-section">
        <div className="container footer-grid">
          <div>
            <div className="logo" style={{ marginBottom: '20px' }}>
              <Bot size={28} color="var(--electric-cyan)" />
              <span style={{ fontWeight: 800, fontSize: '24px' }}>ChatFlow AI</span>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Building the 2026 standard for Indian customer automation.</p>
          </div>
          <div>
            <h4 style={{ marginBottom: '15px', fontSize: '16px' }}>Product</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <a href="#features" onClick={() => setCurrentLegalPage(null)} style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '14px' }}>Features</a>
              <a href="#pricing" onClick={() => setCurrentLegalPage(null)} style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '14px' }}>Pricing</a>
              <a href="#process" onClick={() => setCurrentLegalPage(null)} style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '14px' }}>How it Works</a>
            </div>
          </div>
          <div>
            <h4 style={{ marginBottom: '15px', fontSize: '16px' }}>Legal & Company</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <a href="#top" onClick={(e) => { e.preventDefault(); setCurrentLegalPage('about'); }} style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '14px' }}>About Us</a>
              <a href="#top" onClick={(e) => { e.preventDefault(); setCurrentLegalPage('contact'); }} style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '14px' }}>Contact Us</a>
              <a href="#top" onClick={(e) => { e.preventDefault(); setCurrentLegalPage('privacy'); }} style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '14px' }}>Privacy Policy</a>
              <a href="#top" onClick={(e) => { e.preventDefault(); setCurrentLegalPage('terms'); }} style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '14px' }}>Terms & Conditions</a>
              <a href="#top" onClick={(e) => { e.preventDefault(); setCurrentLegalPage('disclaimer'); }} style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '14px' }}>Disclaimer</a>
            </div>
          </div>
          <div>
            <h4 style={{ marginBottom: '15px', fontSize: '16px' }}>Connect</h4>
            <div style={{ display: 'flex', gap: '15px' }}>
              <Smartphone size={20} color="var(--text-secondary)" />
              <MessageCircle size={20} color="var(--text-secondary)" />
              <MessageSquare size={20} color="var(--text-secondary)" />
            </div>
          </div>
        </div>
        <div style={{ marginTop: '60px', textAlign: 'center', fontSize: '12px', paddingBottom: '20px' }}>
          <p style={{ opacity: 0.5, marginBottom: '15px' }}>&copy; 2026 ChatFlow AI. Made with ❤️ in India.</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', flexWrap: 'wrap', opacity: 0.8 }}>
            <span>
              Designed By <a href="https://truetwist.in/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--electric-cyan)', textDecoration: 'none', fontWeight: 600 }}>Trutwist</a>
            </span>
            <span style={{ opacity: 0.5 }}>|</span>
            <span>
              Marketing By <a href="https://369network.com/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--neon-green)', textDecoration: 'none', fontWeight: 600 }}>369 Network</a>
            </span>
          </div>
        </div>
      </footer>

      {isWizardOpen && (
        <OnboardingWizard
          onComplete={() => {
            setIsWizardOpen(false);
            setIsLoggedIn(true);
            setShowDashboard(true);
          }}
          onCancel={() => {
            setIsWizardOpen(false);
            setIsLoginModalOpen(true);
          }}
        />
      )}
      {isLoginModalOpen && <LoginModal />}
    </>
  );
};

export default App;
