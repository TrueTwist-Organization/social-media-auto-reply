import React, { useState, useEffect } from 'react';
import {
  Bot, CheckCircle2, ChevronRight, MessageSquare, Shield, Zap, User,
  Briefcase, Mail, Lock, ArrowLeft, Smartphone, Globe, Sparkles,
  Check, AlertCircle, Clock, Megaphone, Trash2, Edit2, Play,
  Camera, Layout
} from 'lucide-react';

import { QRCodeSVG } from 'qrcode.react';
import { API_BASE } from './config';
import './OnboardingWizard.css';

const Instagram = ({ size = 24, ...props }) => (
  <svg width={size} height={size} {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const Facebook = ({ size = 24, ...props }) => (
  <svg width={size} height={size} {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);

function OnboardingWizard({ onComplete, onCancel }) {
  const [step, setStep] = useState(1);
  const [authMode, setAuthMode] = useState('signup'); // 'signup' or 'login'
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const [data, setData] = useState({
    user: { fullName: '', businessName: '', email: '', password: '', industry: 'Retail' },
    whatsapp: { connected: false, phone: '', token: '' },
    instagram: { connected: false, username: '', password: '', token: '' },
    facebook: { connected: false, pageName: '', password: '', token: '' },
    replies: {
      greeting: "Hello 👋 Thanks for contacting us. How can we help you?",
      price: "Please share product name. We will send pricing shortly.",
      delivery: "We deliver in your area. Please share address.",
      hours: "We are open from 10 AM to 8 PM.",
      support: "Our team will contact you soon."
    },
    automation: { whatsapp: true, instagram: true, facebook: true }
  });

  // Real WhatsApp Integration State
  const [waStatus, setWaStatus] = useState('DISCONNECTED');
  const [waQrCode, setWaQrCode] = useState(null);

  useEffect(() => {
    let sse;
    let reconnectTimeout;

    const connectSSE = () => {
      console.log("Connecting to WhatsApp SSE...");
      sse = new EventSource(`${API_BASE}/api/whatsapp/stream`);

      sse.onmessage = (e) => {
        try {
          const payload = JSON.parse(e.data);
          if (payload.status) setWaStatus(payload.status);
          if (payload.qr !== undefined) setWaQrCode(payload.qr);

          if (payload.status === 'READY' || payload.status === 'AUTHENTICATED') {
            setData(prev => {
              if (prev.whatsapp.connected) return prev;

              const updated = {
                ...prev,
                whatsapp: { ...prev.whatsapp, connected: true, phone: payload.phone || prev.whatsapp.phone, token: 'real_wa_token' }
              };

              const users = JSON.parse(localStorage.getItem('chatflow_users') || '[]');
              const userIndex = users.findIndex(u => u.user.email === prev.user.email);
              if (userIndex !== -1) {
                users[userIndex].whatsapp = updated.whatsapp;
                localStorage.setItem('chatflow_users', JSON.stringify(users));
                localStorage.setItem('chatflow_current_user', JSON.stringify(users[userIndex]));
              }

              // Auto-advance to next step after a short delay to show success state
              setTimeout(() => {
                setStep(3); // Go to Instagram step
              }, 100);

              return updated;
            });
          }
        } catch (err) {
          console.error("SSE Parse Error:", err);
        }
      };

      sse.onerror = (err) => {
        console.error("SSE Connection Failed, retrying in 3s...", err);
        sse.close();
        clearTimeout(reconnectTimeout);
        reconnectTimeout = setTimeout(connectSSE, 3000);
      };
    };

    connectSSE();

    return () => {
      if (sse) sse.close();
      clearTimeout(reconnectTimeout);
    };
  }, [data.user.email]);

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => {
    setErrorMsg('');
    setStep(s => s - 1);
  };

  const handleSignup = () => {
    if (authMode === 'login') {
      if (!data.user.email || !data.user.password) {
        setErrorMsg("Please enter email and password.");
        return;
      }
      const users = JSON.parse(localStorage.getItem('chatflow_users') || '[]');
      const user = users.find(u => u.user.email === data.user.email && u.user.password === data.user.password);

      if (user) {
        setLoading(true);
        setTimeout(() => {
          localStorage.setItem('chatflow_current_user', JSON.stringify(user));
          setLoading(false);
          onComplete(); // Log them straight in, skipping rest of wizard
        }, 1000);
      } else {
        setErrorMsg("Invalid email or password");
      }
      return;
    }

    if (!data.user.email || !data.user.password || !data.user.fullName || !data.user.businessName) {
      setErrorMsg("Please fill in all required fields.");
      return;
    }

    const users = JSON.parse(localStorage.getItem('chatflow_users') || '[]');
    const existingUser = users.find(u => u.user.email === data.user.email);

    if (existingUser) {
      setErrorMsg("⚠️ This email is already registered. Please login.");
      return;
    }

    setErrorMsg('');
    setLoading(true);
    setTimeout(() => {
      // Save new user to list
      users.push(data);
      localStorage.setItem('chatflow_users', JSON.stringify(users));
      // Set current session
      localStorage.setItem('chatflow_current_user', JSON.stringify(data));
      setLoading(false);
      nextStep();
    }, 1500);
  };

  const simulateMetaOAuth = (platform) => {
    if (platform === 'whatsapp' && !data.whatsapp.phone) {
      setErrorMsg("Please enter WhatsApp number");
      return;
    }
    if (platform === 'instagram' && (!data.instagram.username || !data.instagram.password)) {
      setErrorMsg("Please enter Instagram credentials");
      return;
    }
    if (platform === 'facebook' && (!data.facebook.pageName || !data.facebook.password)) {
      setErrorMsg("Please enter Facebook credentials");
      return;
    }

    setErrorMsg('');
    setLoading(true);
    setTimeout(() => {
      setData(prev => ({
        ...prev,
        [platform]: {
          ...prev[platform],
          connected: true,
          token: 'eaaz_mock_token_' + Math.random().toString(36).substring(7)
        }
      }));
      setLoading(false);

      // Update the saved user in localStorage after connecting a platform
      const users = JSON.parse(localStorage.getItem('chatflow_users') || '[]');
      const userIndex = users.findIndex(u => u.user.email === data.user.email);
      if (userIndex !== -1) {
        users[userIndex][platform] = {
          ...users[userIndex][platform],
          ...data[platform],
          connected: true,
          token: 'eaaz_mock_token_' + Math.random().toString(36).substring(7)
        };
        localStorage.setItem('chatflow_users', JSON.stringify(users));
        localStorage.setItem('chatflow_current_user', JSON.stringify(users[userIndex]));
      }

    }, 2000);
  };

  // STEP 1: SIGNUP OR LOGIN
  const renderStep1 = () => (
    <div className="wizard-step-body animate-in signup-form">
      <div className="auth-tabs" style={{ display: 'flex', borderBottom: '1px solid var(--wizard-border)', marginBottom: '30px', width: '100%' }}>
        <div
          onClick={() => { setAuthMode('signup'); setErrorMsg(''); }}
          style={{ flex: 1, padding: '15px', cursor: 'pointer', borderBottom: authMode === 'signup' ? '2px solid var(--accent-blue)' : 'none', color: authMode === 'signup' ? 'white' : 'var(--text-dim)', fontWeight: authMode === 'signup' ? 700 : 400 }}
        >
          Sign Up
        </div>
        <div
          onClick={() => { setAuthMode('login'); setErrorMsg(''); }}
          style={{ flex: 1, padding: '15px', cursor: 'pointer', borderBottom: authMode === 'login' ? '2px solid var(--accent-blue)' : 'none', color: authMode === 'login' ? 'white' : 'var(--text-dim)', fontWeight: authMode === 'login' ? 700 : 400 }}
        >
          Login
        </div>
      </div>

      <h1>{authMode === 'signup' ? 'Create Your Account' : 'Welcome Back'}</h1>
      <p>{authMode === 'signup' ? 'Start your ChatFlow AI journey. Register to connect channels.' : 'Login to your ChatFlow AI account.'}</p>

      {errorMsg && <div className="error-alert"><AlertCircle size={14} /> {errorMsg}</div>}

      <div className="form-grid">
        {authMode === 'signup' && (
          <>
            <div className="input-group-pro">
              <label><User size={14} /> Full Name</label>
              <input placeholder="E.g. Rajesh Kumar" value={data.user.fullName} onChange={e => setData({ ...data, user: { ...data.user, fullName: e.target.value } })} />
            </div>
            <div className="input-group-pro">
              <label><Briefcase size={14} /> Business Name</label>
              <input placeholder="Kumar Electronics" value={data.user.businessName} onChange={e => setData({ ...data, user: { ...data.user, businessName: e.target.value } })} />
            </div>
          </>
        )}
        <div className={`input-group-pro ${authMode === 'login' ? 'full' : 'full'}`}>
          <label><Mail size={14} /> Email Address</label>
          <input
            type="email"
            id="signup-email"
            name="signup_email_field"
            autoComplete="off"
            placeholder="example@email.com"
            value={data.user.email}
            onChange={e => setData({ ...data, user: { ...data.user, email: e.target.value } })}
          />
        </div>
        <div className={`input-group-pro ${authMode === 'login' ? 'full' : ''}`}>
          <label><Lock size={14} /> Password</label>
          <input
            type="password"
            id="signup-password"
            name="signup_password_field"
            autoComplete="new-password"
            placeholder="••••••••"
            value={data.user.password}
            onChange={e => setData({ ...data, user: { ...data.user, password: e.target.value } })}
          />
        </div>
        {authMode === 'signup' && (
          <div className="input-group-pro">
            <label><Globe size={14} /> Industry</label>
            <select value={data.user.industry} onChange={e => setData({ ...data, user: { ...data.user, industry: e.target.value } })}>
              <option>Retail</option>
              <option>Real Estate</option>
              <option>Education</option>
              <option>E-commerce</option>
            </select>
          </div>
        )}
      </div>

      <button className="btn-wizard-primary" onClick={handleSignup} style={{ marginTop: '20px' }}>
        {loading ? (authMode === 'signup' ? "Creating Account..." : "Logging in...") : (authMode === 'signup' ? "Create ChatFlow Account" : "Login to Dashboard")}
      </button>
    </div>
  );

  // STEP 2: WHATSAPP
  const renderStep2 = () => (
    <div className="wizard-step-body animate-in" style={{ maxWidth: '800px', width: '100%' }}>
      <div className="platform-icon whatsapp"><Smartphone size={48} /></div>
      <h1>Connect Your WhatsApp Business</h1>
      <p>Verify your number to enable instant auto-replies for your customers.</p>

      {errorMsg && <div className="error-alert"><AlertCircle size={14} /> {errorMsg}</div>}

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '30px', marginTop: '30px', justifyContent: 'center', alignItems: 'flex-start' }}>

        {/* Left Side: Number Input */}
        <div style={{ flex: '1 1 350px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="input-group-pro" style={{ margin: 0, width: '100%' }}>
            <label><Smartphone size={14} style={{ marginRight: '5px' }} /> WhatsApp Business Number</label>
            <div className="input-with-prefix">
              <span style={{ color: 'var(--accent-blue)', fontWeight: 'bold' }}>+91</span>
              <input
                type="tel"
                placeholder="98765 43210"
                value={data.whatsapp.phone}
                onChange={e => setData({ ...data, whatsapp: { ...data.whatsapp, phone: e.target.value } })}
              />
            </div>
          </div>

          <div style={{
            background: 'rgba(255,255,255,0.02)',
            padding: '20px',
            borderRadius: '16px',
            border: '1px solid rgba(255,255,255,0.08)',
            boxShadow: 'inset 0 0 20px rgba(0,0,0,0.2)'
          }}>
            <h4 style={{ margin: '0 0 15px 0', color: '#fff', fontSize: '15px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Zap size={16} color="var(--accent-blue)" /> Quick Connect Guide
            </h4>
            <ul style={{
              textAlign: 'left',
              lineHeight: '1.8',
              color: 'var(--text-dim)',
              fontSize: '13.5px',
              margin: 0,
              paddingLeft: '0',
              listStyle: 'none'
            }}>
              <li style={{ marginBottom: '10px', display: 'flex', gap: '10px' }}>
                <span style={{ background: 'var(--accent-blue)', color: 'white', width: '20px', height: '20px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', flexShrink: 0 }}>1</span>
                <span>Enter your business number</span>
              </li>
              <li style={{ marginBottom: '10px', display: 'flex', gap: '10px' }}>
                <span style={{ background: 'var(--accent-blue)', color: 'white', width: '20px', height: '20px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', flexShrink: 0 }}>2</span>
                <span>Open WhatsApp &gt; Settings &gt; Linked Devices</span>
              </li>
              <li style={{ display: 'flex', gap: '10px' }}>
                <span style={{ background: 'var(--accent-blue)', color: 'white', width: '20px', height: '20px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', flexShrink: 0 }}>3</span>
                <span>Point your phone camera at the QR code</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Right Side: QR Scanner Container */}
        <div style={{ flex: '0 0 300px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{
            background: 'white',
            padding: '25px',
            borderRadius: '24px',
            boxShadow: '0 20px 50px rgba(0,0,0,0.3)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            position: 'relative',
            width: '100%',
            aspectRatio: '1/1',
            justifyContent: 'center'
          }}>
            {(data.whatsapp.connected || waStatus === 'READY' || waStatus === 'AUTHENTICATED') ? (
              <div className="status-success-inner" style={{ textAlign: 'center' }}>
                <div style={{ background: '#25D366', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', boxShadow: '0 10px 20px rgba(37, 211, 102, 0.3)' }}>
                  <Check size={40} color="white" />
                </div>
                <h3 style={{ color: '#075E54', margin: '0 0 5px 0', fontSize: '20px' }}>Connected!</h3>
                <p style={{ color: '#666', fontSize: '14px', margin: 0 }}>Session is active</p>
              </div>
            ) : (
              <>
                {waStatus === 'QR_READY' && waQrCode ? (
                   <div style={{ padding: '20px', background: '#ffffff', borderRadius: '16px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
                    <QRCodeSVG 
                      value={waQrCode} 
                      size={220} 
                      level="M" 
                      includeMargin={true}
                    />
                  </div>
                ) : (
                  <div style={{ textAlign: 'center' }}>
                    <div className="loader-pro" style={{
                      width: '50px',
                      height: '50px',
                      border: '3px solid #f3f3f3',
                      borderTop: '3px solid #25D366',
                      borderRadius: '50%',
                      animation: 'spin 1s linear infinite',
                      margin: '0 auto 20px'
                    }} />
                    <span style={{ color: '#555', fontSize: '15px', fontWeight: '600' }}>
                      {waStatus === 'DISCONNECTED' ? 'Starting Server...' : 'Generating QR Code...'}
                    </span>
                  </div>
                )}
              </>
            )}
          </div>

          <div style={{
            marginTop: '20px',
            padding: '8px 16px',
            borderRadius: '20px',
            background: data.whatsapp.connected ? 'rgba(37, 211, 102, 0.1)' : 'rgba(255,255,255,0.05)',
            border: `1px solid ${data.whatsapp.connected ? '#25D366' : 'rgba(255,255,255,0.1)'}`,
            color: data.whatsapp.connected ? '#25D366' : 'var(--text-dim)',
            fontSize: '12px',
            fontWeight: 'bold',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: data.whatsapp.connected ? '#25D366' : '#ff9800', animation: data.whatsapp.connected ? 'none' : 'pulse 1.5s infinite' }} />
            {data.whatsapp.connected ? 'SECURE CONNECTION ACTIVE' : `SYSTEM STATUS: ${waStatus}`}
          </div>

          {(data.whatsapp.connected || waStatus === 'READY' || waStatus === 'AUTHENTICATED') && (
            <button
              onClick={() => {
                fetch(`${API_BASE}/api/whatsapp/restart`, { method: 'POST' })
                  .then(() => {
                    setWaStatus('DISCONNECTED');
                    setWaQrCode(null);
                    setData(prev => ({ ...prev, whatsapp: { ...prev.whatsapp, connected: false } }));
                  });
              }}
              style={{ background: 'transparent', border: 'none', color: 'var(--text-dim)', fontSize: '11px', marginTop: '10px', textDecoration: 'underline', cursor: 'pointer' }}
            >
              Scan different number?
            </button>
          )}
        </div>
      </div>

      {!data.whatsapp.connected && (
        <div style={{ marginTop: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px' }}>
          <div className="waiting-pill" style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            padding: '12px 25px',
            background: 'rgba(37, 211, 102, 0.05)',
            borderRadius: '30px',
            border: '1px solid rgba(37, 211, 102, 0.2)',
            color: '#25D366',
            fontSize: '14px',
            fontWeight: '500'
          }}>
            <Clock size={16} />
            <span>Waiting for QR Scan...</span>
          </div>
        </div>
      )}
    </div>
  );

  // STEP 3: INSTAGRAM
  const renderStep3 = () => (
    <div className="wizard-step-body animate-in">
      <div className="platform-icon instagram"><Instagram size={48} /></div>
      <h1>Connect Instagram Business</h1>
      <p>Automate your DMs and never miss a lead from your followers.</p>

      {errorMsg && <div className="error-alert"><AlertCircle size={14} /> {errorMsg}</div>}

      {data.instagram.connected ? (
        <div className="connected-card" style={{ margin: '0 auto' }}>
          <img src={`https://ui-avatars.com/api/?name=${data.instagram.username}&background=E1306C&color=fff`} alt="insta" />
          <div>
            <h3>@{data.instagram.username}</h3>
            <span>Professional Account Connected</span>
          </div>
          <CheckCircle2 className="check-icon" />
        </div>
      ) : (
        <div className="meta-login-box">
          <div className="input-group-pro" style={{ margin: '0 auto 15px' }}>
            <label>Instagram Username</label>
            <input
              className="meta-input"
              placeholder="@username"
              value={data.instagram.username}
              onChange={e => setData({ ...data, instagram: { ...data.instagram, username: e.target.value } })}
            />
          </div>
          <div className="input-group-pro" style={{ margin: '0 auto 25px' }}>
            <label>Password</label>
            <input
              type="password"
              className="meta-input"
              placeholder="••••••••"
              value={data.instagram.password}
              onChange={e => setData({ ...data, instagram: { ...data.instagram, password: e.target.value } })}
            />
          </div>
          <button className="btn-meta-connect" onClick={() => simulateMetaOAuth('instagram')}>
            {loading ? <div className="loader-sm" /> : <><Instagram size={20} /> Secure Login with Instagram</>}
          </button>
        </div>
      )}

      <div className="security-note" style={{ justifyContent: 'center' }}>
        <Shield size={14} /> <span>Official Meta OAuth. Encrypted & Secure.</span>
      </div>
    </div>
  );

  // STEP 4: FACEBOOK
  const renderStep4 = () => (
    <div className="wizard-step-body animate-in">
      <div className="platform-icon facebook"><Facebook size={48} /></div>
      <h1>Connect Facebook Page</h1>
      <p>Link your business page to manage Messenger automation.</p>

      {errorMsg && <div className="error-alert"><AlertCircle size={14} /> {errorMsg}</div>}

      {data.facebook.connected ? (
        <div className="connected-card" style={{ margin: '0 auto' }}>
          <img src={`https://ui-avatars.com/api/?name=${data.facebook.pageName}&background=1877F2&color=fff`} alt="fb" />
          <div>
            <h3>{data.facebook.pageName}</h3>
            <span>Facebook Page Connected</span>
          </div>
          <CheckCircle2 className="check-icon" />
        </div>
      ) : (
        <div className="meta-login-box">
          <div className="input-group-pro" style={{ margin: '0 auto 15px' }}>
            <label>Facebook Email or Phone</label>
            <input
              className="meta-input"
              placeholder="Email / Phone"
              value={data.facebook.pageName}
              onChange={e => setData({ ...data, facebook: { ...data.facebook, pageName: e.target.value } })}
            />
          </div>
          <div className="input-group-pro" style={{ margin: '0 auto 25px' }}>
            <label>Password</label>
            <input
              type="password"
              className="meta-input"
              placeholder="••••••••"
              value={data.facebook.password}
              onChange={e => setData({ ...data, facebook: { ...data.facebook, password: e.target.value } })}
            />
          </div>
          <button className="btn-meta-connect fb" onClick={() => simulateMetaOAuth('facebook')}>
            {loading ? <div className="loader-sm" /> : <><Facebook size={20} /> Secure Login with Facebook</>}
          </button>
        </div>
      )}

      <div className="security-note" style={{ justifyContent: 'center' }}>
        <Shield size={14} /> <span>Official Meta OAuth. Encrypted & Secure.</span>
      </div>
    </div>
  );

  // STEP 5: REPLIES
  const renderStep5 = () => (
    <div className="wizard-step-body animate-in replies-setup">
      <h1>Setup Auto Replies</h1>
      <p>Customize how AI responds to your customers instantly.</p>

      <div className="replies-list" style={{ margin: '0 auto 25px' }}>
        {Object.keys(data.replies).map(key => (
          <div key={key} className="reply-item">
            <div className="reply-label">
              <span>{key.charAt(0).toUpperCase() + key.slice(1)} Reply</span>
              <Sparkles size={14} color="var(--accent-blue)" />
            </div>
            <textarea
              value={data.replies[key]}
              onChange={e => {
                const newReplies = { ...data.replies, [key]: e.target.value };
                setData({ ...data, replies: newReplies });
                // Sync to storage
                const users = JSON.parse(localStorage.getItem('chatflow_users') || '[]');
                const userIndex = users.findIndex(u => u.user.email === data.user.email);
                if (userIndex !== -1) {
                  users[userIndex].replies = newReplies;
                  localStorage.setItem('chatflow_users', JSON.stringify(users));
                  localStorage.setItem('chatflow_current_user', JSON.stringify(users[userIndex]));
                }
              }}
            />
          </div>
        ))}
      </div>

      <div className="lang-support" style={{ justifyContent: 'center' }}>
        <span>Languages Supported:</span>
        <div className="pills">
          <span className="pill">English</span>
          <span className="pill">Hindi</span>
          <span className="pill">Hinglish</span>
        </div>
      </div>
    </div>
  );

  // STEP 6: LAUNCH
  const renderStep6 = () => (
    <div className="wizard-step-body animate-in activate-final">
      <div className="success-lottie-mock">
        <div className="check-pulse"><Check size={48} /></div>
      </div>
      <h1>Activate Automation</h1>
      <p>Enable ChatFlow AI to handle messages on your behalf.</p>

      <div className="toggle-list" style={{ margin: '0 auto 30px' }}>
        <div className="toggle-item">
          <div className="toggle-info">
            <h3>WhatsApp Auto Reply</h3>
            <p>Active on +91 {data.whatsapp.phone}</p>
          </div>
          <input type="checkbox" checked={data.automation.whatsapp} onChange={e => setData({ ...data, automation: { ...data.automation, whatsapp: e.target.checked } })} />
        </div>
        <div className="toggle-item">
          <div className="toggle-info">
            <h3>Instagram Auto Reply</h3>
            <p>Active for @{data.instagram.username}</p>
          </div>
          <input type="checkbox" checked={data.automation.instagram} onChange={e => setData({ ...data, automation: { ...data.automation, instagram: e.target.checked } })} />
        </div>
        <div className="toggle-item">
          <div className="toggle-info">
            <h3>Facebook Auto Reply</h3>
            <p>Active for {data.facebook.pageName}</p>
          </div>
          <input type="checkbox" checked={data.automation.facebook} onChange={e => setData({ ...data, automation: { ...data.automation, facebook: e.target.checked } })} />
        </div>
      </div>

      <button className="btn-wizard-primary glow" onClick={() => {
        // Final save before finishing
        const users = JSON.parse(localStorage.getItem('chatflow_users') || '[]');
        const userIndex = users.findIndex(u => u.user.email === data.user.email);
        if (userIndex !== -1) {
          users[userIndex] = data;
          localStorage.setItem('chatflow_users', JSON.stringify(users));
        }
        localStorage.setItem('chatflow_current_user', JSON.stringify(data));
        onComplete();
      }}>
        Start My Dashboard
      </button>
    </div>
  );

  const stepsLabel = ['Signup', 'WhatsApp', 'Insta', 'FB', 'Replies', 'Launch'];
  const getObjKeyForStep = (stepNum) => {
    if (stepNum === 1) return 'user';
    if (stepNum === 2) return 'whatsapp';
    if (stepNum === 3) return 'instagram';
    if (stepNum === 4) return 'facebook';
    return null;
  };

  const canProceed = () => {
    if (step === 1) return false; // Handled by handleSignup
    const k = getObjKeyForStep(step);
    if (k && data[k]) return data[k].connected;
    return true; // for replies and launch
  };

  return (
    <div className="wizard-overlay">
      <div className="wizard-container">
        {/* PROGRESS BAR */}
        <div className="wizard-progress">
          {stepsLabel.map((label, i) => {
            const s = i + 1;
            return (
              <div key={s} className={`progress-segment ${step >= s ? 'active' : ''}`}>
                <div className="seg-dot">{step > s ? <Check size={10} /> : s}</div>
                <div className="seg-label">{label}</div>
              </div>
            )
          })}
        </div>

        <div className="wizard-content">
          {step === 1 && renderStep1()}
          {step === 2 && renderStep2()}
          {step === 3 && renderStep3()}
          {step === 4 && renderStep4()}
          {step === 5 && renderStep5()}
          {step === 6 && renderStep6()}
        </div>

        <div className="wizard-footer">
          {step > 1 && step < 6 && (
            <button className="btn-prev" onClick={prevStep}><ArrowLeft size={18} /> Back</button>
          )}
          {step > 1 && step < 5 && canProceed() && (
            <button className="btn-next-step" onClick={nextStep}>Next Step <ChevronRight size={18} /></button>
          )}
          {step === 5 && (
            <button className="btn-next-step" onClick={nextStep}>Finalize <ChevronRight size={18} /></button>
          )}
        </div>
      </div>
    </div>
  );
}

export default OnboardingWizard;
