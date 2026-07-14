import React, { useState, useEffect } from 'react';

export default function App() {
  // Theme state
  const [theme, setTheme] = useState('dark');
  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    if (nextTheme === 'light') {
      document.documentElement.classList.add('light');
    } else {
      document.documentElement.classList.remove('light');
    }
  };

  // Navigation active section tracker
  const [activeSection, setActiveSection] = useState('hero');

  // Hero Live Map Simulator State
  const [heroStep, setHeroStep] = useState('spawning'); // 'spawning', 'scanning', 'matched'
  const [heroMatchCount, setHeroMatchCount] = useState(0);

  // Trip hero simulator state
  const [tripStep, setTripStep] = useState(1); // 1→2→3→4 members joining

  // Problem simulation switcher
  const [problemView, setProblemView] = useState('traditional'); // 'traditional', 'sharego'

  // TAM / SAM / SOM state
  const [commuters, setCommuters] = useState(200000);
  const [somShare, setSomShare] = useState(15);

  // Finance projection state
  const [projRides, setProjRides] = useState(10000);
  const [projFee, setProjFee] = useState(30);

  // FAQ open states
  const [qnaOpen, setQnaOpen] = useState(null);

  // Hero loop effect to demonstrate live matching continuously
  useEffect(() => {
    const timer = setInterval(() => {
      setHeroStep(prev => {
        if (prev === 'spawning') return 'scanning';
        if (prev === 'scanning') return 'matched';
        return 'spawning';
      });
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  // Sync match counts based on state
  useEffect(() => {
    if (heroStep === 'spawning') setHeroMatchCount(0);
    else if (heroStep === 'scanning') setHeroMatchCount(3);
    else setHeroMatchCount(7);
  }, [heroStep]);

  // Trip hero auto-join simulator (1→2→3→4 members)
  useEffect(() => {
    const timer = setInterval(() => {
      setTripStep(prev => (prev >= 4 ? 1 : prev + 1));
    }, 2200);
    return () => clearInterval(timer);
  }, []);

  // Market Math
  // TAM (in Crores) = Commuters * 365 days * ₹600 average fare
  const tamVal = Math.round((commuters * 365 * 600) / 10000000);
  const somVal = Math.round(tamVal * (somShare / 100));

  // Finance Math
  const annualRides = projRides * 365;
  const annualGTV = (annualRides * 600) / 10000000; // in Crores
  const annualARR = (annualRides * projFee) / 10000000; // in Crores

  return (
    <div style={{ background: 'var(--bg-dark-1)', color: 'var(--text-primary)', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* STICKY NAVBAR */}
      <header className="header-nav">
        <div className="nav-container">
          <a href="#hero" className="logo-wrapper">
            <div className="logo-icon">SG</div>
            <span>ShareGo</span>
          </a>

          <nav className="nav-links">
            <a href="#problem" className="nav-link-item">Problem</a>
            <a href="#solution" className="nav-link-item">Solution</a>
            <a href="#ai-matching" className="nav-link-item">AI Matching</a>
            <a href="#why-different" className="nav-link-item">Why Different</a>
            <a href="#features" className="nav-link-item">Features</a>
            <a href="#market" className="nav-link-item">Market</a>
            <a href="#tech" className="nav-link-item">Technology</a>
            <a href="#roadmap" className="nav-link-item">Roadmap</a>
          </nav>

          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <div className="nav-status">
              <span className="status-dot"></span>
              <span style={{ fontSize: '12px', color: '#94A3B8' }}>Live System</span>
            </div>
            <button 
              onClick={toggleTheme}
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid var(--glass-border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-primary)',
                fontSize: '16px',
                cursor: 'pointer',
                transition: 'var(--transition-smooth)'
              }}
              title="Toggle Light/Dark Mode"
            >
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>
            <a href="#cta" className="btn-white" style={{ padding: '10px 20px', fontSize: '13px', textDecoration: 'none' }}>
              Get Early Access
            </a>
          </div>
        </div>
      </header>

      {/* SECTION 1: HERO */}
      <section id="hero" style={{ minHeight: '90vh', display: 'flex', alignItems: 'center', padding: '60px 0', background: 'radial-gradient(circle at 50% 30%, rgba(37, 99, 235, 0.15) 0%, transparent 70%)' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '40px', alignItems: 'center' }}>
          
          <div style={{ textAlign: 'left' }}>
            <div className="badge badge-green" style={{ marginBottom: '24px' }}>
              🌍 AI-Powered Travel & Mobility Super App
            </div>
            <h1 style={{ fontSize: '64px', lineHeight: '1.1', marginBottom: '20px', fontFamily: 'var(--font-heading)' }}>
              Don't Book a Cab. <br />
              <span className="gradient-text">Join a Movement.</span>
            </h1>
            <p style={{ color: '#94A3B8', fontSize: '18px', marginBottom: '36px', maxWidth: '540px' }}>
              ShareGo creates live mobility trips. Travelers either join an existing trip or instantly create a new one. As more people join, the trip becomes <b style={{ color: 'var(--text-primary)' }}>cheaper and smarter.</b>
            </p>
            <div style={{ display: 'flex', gap: '16px' }}>
              <a href="#cta" className="btn-white" style={{ textDecoration: 'none' }}>Get Early Access</a>
              <a href="#solution" className="btn-secondary" style={{ textDecoration: 'none' }}>
                See How Trips Work
              </a>
            </div>

            <div style={{ display: 'flex', gap: '40px', marginTop: '48px', borderTop: '1px solid var(--glass-border)', paddingTop: '32px' }}>
              <div>
                <div style={{ fontSize: '28px', fontWeight: '800', color: '#FFFFFF' }}>₹320+</div>
                <div style={{ fontSize: '12px', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '1px', marginTop: '4px' }}>Average Savings</div>
              </div>
              <div style={{ borderLeft: '1px solid var(--glass-border)' }} />
              <div>
                <div style={{ fontSize: '28px', fontWeight: '800', color: '#FFFFFF' }}>70%</div>
                <div style={{ fontSize: '12px', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '1px', marginTop: '4px' }}>Traffic Reduction</div>
              </div>
              <div style={{ borderLeft: '1px solid var(--glass-border)' }} />
              <div>
                <div style={{ fontSize: '28px', fontWeight: '800', color: '#FFFFFF' }}>95%</div>
                <div style={{ fontSize: '12px', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '1px', marginTop: '4px' }}>AI Match Accuracy</div>
              </div>
            </div>
          </div>

          {/* Interactive Hero Animation: Live Trip Board */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div className="glass-panel" style={{ width: '100%', maxWidth: '420px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>

              {/* App header bar */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="badge badge-blue" style={{ fontSize: '10px' }}>🛫 Bangalore Airport Hub</span>
                <span style={{ fontSize: '10px', color: '#94A3B8', fontFamily: 'monospace' }}>LIVE TRIPS</span>
              </div>

              {/* TRIP 1 - Animated joining */}
              <div style={{ background: 'rgba(16,185,129,0.07)', border: '1px solid rgba(16,185,129,0.25)', borderRadius: '14px', padding: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: 'bold' }}>✈️ Airport → Whitefield</div>
                    <div style={{ fontSize: '11px', color: '#94A3B8', marginTop: '2px' }}>🕘 Departure: 9:00–9:15 PM</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '15px', fontWeight: '800', color: '#10B981' }}>₹{tripStep === 1 ? 420 : tripStep === 2 ? 280 : tripStep === 3 ? 210 : 175}</div>
                    <div style={{ fontSize: '9px', color: '#94A3B8' }}>per person</div>
                  </div>
                </div>
                {/* Seat dots */}
                <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                  {[1,2,3,4].map(i => (
                    <div key={i} style={{
                      width: '28px', height: '28px', borderRadius: '50%',
                      background: i <= tripStep ? '#10B981' : 'rgba(255,255,255,0.06)',
                      border: `2px solid ${i <= tripStep ? '#10B981' : 'var(--glass-border)'}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '13px', transition: 'all 0.4s ease'
                    }}>
                      {i <= tripStep ? '👤' : ''}
                    </div>
                  ))}
                  <span style={{ fontSize: '11px', color: '#94A3B8', marginLeft: '4px' }}>
                    <b style={{ color: 'var(--text-primary)' }}>{tripStep}/4</b> Joined
                  </span>
                  {tripStep === 4 && (
                    <span style={{ marginLeft: 'auto', fontSize: '10px', background: '#10B981', color: '#000', padding: '2px 8px', borderRadius: '99px', fontWeight: 'bold' }}>
                      FULL · Book Now
                    </span>
                  )}
                </div>
              </div>

              {/* TRIP 2 - static */}
              <div style={{ background: 'rgba(37,99,235,0.06)', border: '1px solid rgba(37,99,235,0.2)', borderRadius: '14px', padding: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: 'bold' }}>✈️ Airport → Electronic City</div>
                    <div style={{ fontSize: '11px', color: '#94A3B8', marginTop: '2px' }}>🕘 Departure: 9:15–9:30 PM</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '15px', fontWeight: '800', color: '#3b82f6' }}>₹180</div>
                    <div style={{ fontSize: '9px', color: '#94A3B8' }}>per person</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                  {[1,2,3,4].map(i => (
                    <div key={i} style={{ width: '28px', height: '28px', borderRadius: '50%', background: i <= 3 ? 'rgba(37,99,235,0.4)' : 'rgba(255,255,255,0.06)', border: `2px solid ${i <= 3 ? '#3b82f6' : 'var(--glass-border)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px' }}>
                      {i <= 3 ? '👤' : ''}
                    </div>
                  ))}
                  <span style={{ fontSize: '11px', color: '#94A3B8', marginLeft: '4px' }}><b style={{ color: 'var(--text-primary)' }}>3/4</b> Joined</span>
                  <span style={{ marginLeft: 'auto', fontSize: '10px', color: '#3b82f6', border: '1px solid rgba(37,99,235,0.4)', padding: '2px 8px', borderRadius: '99px' }}>1 Seat Left</span>
                </div>
              </div>

              {/* TRIP 3 - static */}
              <div style={{ background: 'rgba(167,139,250,0.06)', border: '1px solid rgba(167,139,250,0.2)', borderRadius: '14px', padding: '14px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: 'bold' }}>✈️ Airport → HSR Layout</div>
                    <div style={{ fontSize: '11px', color: '#94A3B8', marginTop: '2px' }}>🕘 Departure: 9:30–9:45 PM</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '14px', fontWeight: '800', color: '#a78bfa' }}>₹240</div>
                    <div style={{ fontSize: '9px', color: '#94A3B8' }}>1/4 Joined</div>
                  </div>
                </div>
              </div>

              {/* Footer hint */}
              <div style={{ textAlign: 'center', fontSize: '11px', color: '#64748B', borderTop: '1px solid var(--glass-border)', paddingTop: '10px' }}>
                💡 Fare drops as more people join • Powered by ShareGo AI
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 2: PROBLEM */}
      <section id="problem" style={{ background: 'var(--bg-dark-2)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <div className="badge badge-red" style={{ marginBottom: '16px' }}>Current System Status</div>
            <h2 style={{ fontSize: '36px', fontFamily: 'var(--font-heading)' }}>
              Daily Travel Is <span style={{ color: '#ef4444' }}>Broken.</span>
            </h2>
            <p style={{ color: '#94A3B8', maxWidth: '600px', margin: '10px auto 0 auto' }}>
              Why do commuters pay extreme prices when thousands of people head in the exact same direction every single day?
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px', marginBottom: '60px' }}>
            <div className="glass-panel" style={{ padding: '24px', borderColor: 'rgba(239, 68, 68, 0.15)' }}>
              <div style={{ fontSize: '28px', marginBottom: '12px' }}>💸</div>
              <h4 style={{ fontSize: '18px', marginBottom: '10px' }}>Highly Expensive</h4>
              <p style={{ color: '#94A3B8', fontSize: '13px' }}>
                Solo cab rides to Bangalore Airport cost ₹700 - ₹1000. People commute alone because they lack coordinated options.
              </p>
            </div>
            
            <div className="glass-panel" style={{ padding: '24px', borderColor: 'rgba(239, 68, 68, 0.15)' }}>
              <div style={{ fontSize: '28px', marginBottom: '12px' }}>🚗</div>
              <h4 style={{ fontSize: '18px', marginBottom: '10px' }}>Wasted Traffic</h4>
              <p style={{ color: '#94A3B8', fontSize: '13px' }}>
                Thousands of cars run with 3 empty seats, causing major traffic jams, delayed ETAs, and road blockages.
              </p>
            </div>

            <div className="glass-panel" style={{ padding: '24px', borderColor: 'rgba(239, 68, 68, 0.15)' }}>
              <div style={{ fontSize: '28px', marginBottom: '12px' }}>🗣️</div>
              <h4 style={{ fontSize: '18px', marginBottom: '10px' }}>No Social Connect</h4>
              <p style={{ color: '#94A3B8', fontSize: '13px' }}>
                Strangers going to the same building or office parks standing at the same gate have no safe, structured channel to match.
              </p>
            </div>

            <div className="glass-panel" style={{ padding: '24px', borderColor: 'rgba(239, 68, 68, 0.15)' }}>
              <div style={{ fontSize: '28px', marginBottom: '12px' }}>🌱</div>
              <h4 style={{ fontSize: '18px', marginBottom: '10px' }}>Carbon Footprint</h4>
              <p style={{ color: '#94A3B8', fontSize: '13px' }}>
                Individual bookings result in multiple redundant taxi trips, burning fuel and accelerating environmental damage.
              </p>
            </div>
          </div>

          {/* Interactive Problem Simulation Section */}
          <div className="glass-panel" style={{ padding: '32px', textAlign: 'center' }}>
            <h3 style={{ fontSize: '22px', marginBottom: '12px' }}>Visualizing the Commute Efficiency</h3>
            <p style={{ color: '#94A3B8', fontSize: '14px', marginBottom: '24px', maxWidth: '500px', margin: '0 auto 24px auto' }}>
              Compare how traditional ride systems handle airport arrivals compared to ShareGo's AI traveler network.
            </p>

            <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginBottom: '32px' }}>
              <button 
                onClick={() => setProblemView('traditional')}
                style={{
                  padding: '10px 20px',
                  background: problemView === 'traditional' ? '#ef4444' : 'transparent',
                  color: '#FFFFFF',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '9999px',
                  cursor: 'pointer',
                  fontSize: '13px',
                  fontWeight: '600'
                }}
              >
                Traditional Apps (Cab First)
              </button>
              <button 
                onClick={() => setProblemView('sharego')}
                style={{
                  padding: '10px 20px',
                  background: problemView === 'sharego' ? '#10B981' : 'transparent',
                  color: '#FFFFFF',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '9999px',
                  cursor: 'pointer',
                  fontSize: '13px',
                  fontWeight: '600'
                }}
              >
                ShareGo Model (Passenger First)
              </button>
            </div>

            {problemView === 'traditional' ? (
              <div className="screen-transition" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '10px', maxWidth: '400px' }}>
                  {Array.from({ length: 15 }).map((_, i) => (
                    <div key={i} style={{ padding: '8px', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', color: '#ef4444', borderRadius: '6px', fontSize: '11px', fontWeight: 'bold' }}>
                      🚗 1 Rider
                    </div>
                  ))}
                </div>
                <div style={{ color: '#ef4444', fontSize: '14px', fontWeight: 'bold', marginTop: '10px' }}>
                  Total: 15 passengers ➔ 15 separate cabs. Cost: ₹9,000 total.
                </div>
              </div>
            ) : (
              <div className="screen-transition" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
                <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
                  <div style={{ padding: '16px', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.3)', color: '#10B981', borderRadius: '12px', textAlign: 'left', minWidth: '150px' }}>
                    <div style={{ fontWeight: 'bold', fontSize: '14px' }}>🚗 Shared Cab 1</div>
                    <div style={{ fontSize: '11px', color: '#94A3B8', marginTop: '4px' }}>Whitefield (4 passengers)</div>
                  </div>
                  <div style={{ padding: '16px', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.3)', color: '#10B981', borderRadius: '12px', textAlign: 'left', minWidth: '150px' }}>
                    <div style={{ fontWeight: 'bold', fontSize: '14px' }}>🚗 Shared Cab 2</div>
                    <div style={{ fontSize: '11px', color: '#94A3B8', marginTop: '4px' }}>E-City (4 passengers)</div>
                  </div>
                  <div style={{ padding: '16px', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.3)', color: '#10B981', borderRadius: '12px', textAlign: 'left', minWidth: '150px' }}>
                    <div style={{ fontWeight: 'bold', fontSize: '14px' }}>🚗 Shared Cab 3</div>
                    <div style={{ fontSize: '11px', color: '#94A3B8', marginTop: '4px' }}>HSR Layout (4 passengers)</div>
                  </div>
                  <div style={{ padding: '16px', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.3)', color: '#10B981', borderRadius: '12px', textAlign: 'left', minWidth: '150px' }}>
                    <div style={{ fontWeight: 'bold', fontSize: '14px' }}>🚗 Shared Cab 4</div>
                    <div style={{ fontSize: '11px', color: '#94A3B8', marginTop: '4px' }}>Koramangala (3 riders)</div>
                  </div>
                </div>
                <div style={{ color: '#10B981', fontSize: '14px', fontWeight: 'bold', marginTop: '10px' }}>
                  Total: 15 passengers ➔ 4 shared cabs. Cost: ₹2,700 total. Saved 73%!
                </div>
              </div>
            )}

          </div>

        </div>
      </section>

      {/* SECTION 3: THE SOLUTION — 4 PILLARS */}
      <section id="solution">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <div className="badge badge-green" style={{ marginBottom: '16px' }}>The Platform</div>
            <h2 style={{ fontSize: '42px', lineHeight: '1.2', fontFamily: 'var(--font-heading)' }}>
              One App. <span className="gradient-text">Four Superpowers.</span>
            </h2>
            <p style={{ color: '#94A3B8', maxWidth: '660px', margin: '16px auto 0 auto', fontSize: '16px' }}>
              ShareGo is an AI-powered Travel & Mobility Network. Find shared rides for daily commutes, discover weekend trips, connect with travel companions, and explore local experiences — all in one platform.
            </p>
          </div>

          {/* 4 Pillar Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px', marginBottom: '60px' }}>

            {/* Pillar 1: Commute */}
            <div className="glass-panel" style={{ padding: '32px', borderColor: 'rgba(37,99,235,0.3)', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: '-20px', right: '-20px', fontSize: '80px', opacity: 0.06 }}>🚕</div>
              <div style={{ fontSize: '36px', marginBottom: '16px' }}>🚕</div>
              <div style={{ fontSize: '11px', color: '#3b82f6', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px' }}>Pillar 1 · MVP</div>
              <h3 style={{ fontSize: '22px', fontFamily: 'var(--font-heading)', marginBottom: '12px' }}>Commute</h3>
              <p style={{ color: '#94A3B8', fontSize: '13px', lineHeight: '1.7' }}>Daily shared rides for airports, offices, metro stations & railway hubs. AI groups travelers by geo-partition and time window.</p>
              <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {['✈️ Airport rides', '🏢 Office commute', '🚉 Metro last-mile', '⏱️ Time-bucketed trips'].map(f => (
                  <div key={f} style={{ fontSize: '12px', color: '#64748B' }}>{f}</div>
                ))}
              </div>
            </div>

            {/* Pillar 2: Trips */}
            <div className="glass-panel" style={{ padding: '32px', borderColor: 'rgba(16,185,129,0.3)', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: '-20px', right: '-20px', fontSize: '80px', opacity: 0.06 }}>🧳</div>
              <div style={{ fontSize: '36px', marginBottom: '16px' }}>🧳</div>
              <div style={{ fontSize: '11px', color: '#10B981', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px' }}>Pillar 2 · MVP</div>
              <h3 style={{ fontSize: '22px', fontFamily: 'var(--font-heading)', marginBottom: '12px' }}>Trips</h3>
              <p style={{ color: '#94A3B8', fontSize: '13px', lineHeight: '1.7' }}>Weekend getaways, road trips, pilgrimages & intercity adventures. Create or join a trip — fare splits automatically as more join.</p>
              <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {['🏔️ Weekend getaways', '🚗 Road trips', '🛕 Pilgrimages', '🌆 Intercity travel'].map(f => (
                  <div key={f} style={{ fontSize: '12px', color: '#64748B' }}>{f}</div>
                ))}
              </div>
            </div>

            {/* Pillar 3: Community */}
            <div className="glass-panel" style={{ padding: '32px', borderColor: 'rgba(167,139,250,0.3)', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: '-20px', right: '-20px', fontSize: '80px', opacity: 0.06 }}>👥</div>
              <div style={{ fontSize: '36px', marginBottom: '16px' }}>👥</div>
              <div style={{ fontSize: '11px', color: '#a78bfa', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px' }}>Pillar 3 · MVP</div>
              <h3 style={{ fontSize: '22px', fontFamily: 'var(--font-heading)', marginBottom: '12px' }}>Community</h3>
              <p style={{ color: '#94A3B8', fontSize: '13px', lineHeight: '1.7' }}>Find travel companions, build trust through verified profiles, share stories, and join women-only groups for safe travel.</p>
              <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {['🤝 Travel companions', '🚺 Women-only groups', '⭐ Verified profiles', '📸 Travel stories'].map(f => (
                  <div key={f} style={{ fontSize: '12px', color: '#64748B' }}>{f}</div>
                ))}
              </div>
            </div>

            {/* Pillar 4: Explore */}
            <div className="glass-panel" style={{ padding: '32px', borderColor: 'rgba(251,191,36,0.3)', position: 'relative', overflow: 'hidden', opacity: 0.85 }}>
              <div style={{ position: 'absolute', top: '-20px', right: '-20px', fontSize: '80px', opacity: 0.06 }}>🌍</div>
              <div style={{ fontSize: '36px', marginBottom: '16px' }}>🌍</div>
              <div style={{ fontSize: '11px', color: '#fbbf24', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px' }}>Pillar 4 · V2 Roadmap</div>
              <h3 style={{ fontSize: '22px', fontFamily: 'var(--font-heading)', marginBottom: '12px' }}>Explore</h3>
              <p style={{ color: '#94A3B8', fontSize: '13px', lineHeight: '1.7' }}>Verified local guides, curated experiences (scuba, paragliding, food walks), and activity bookings layered on top of trips.</p>
              <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {['🧭 Local guides', '🎟️ Experiences', '🏄 Activities', '🤿 Adventure sports'].map(f => (
                  <div key={f} style={{ fontSize: '12px', color: '#64748B' }}>{f}</div>
                ))}
              </div>
            </div>
          </div>

          {/* AI Intent Engine visual */}
          <div className="glass-panel" style={{ padding: '32px', textAlign: 'center' }}>
            <div className="badge badge-blue" style={{ marginBottom: '16px' }}>🤖 One AI, All Intents</div>
            <p style={{ color: '#94A3B8', fontSize: '14px', marginBottom: '24px', maxWidth: '500px', margin: '0 auto 24px auto' }}>User types <b style={{ color: 'var(--text-primary)' }}>"Going to Goa next weekend"</b> — AI detects intent and surfaces everything relevant.</p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
              {[
                { icon: '🚕', label: '8 Shared Rides', color: '#3b82f6' },
                { icon: '🧳', label: '12 Active Trips', color: '#10B981' },
                { icon: '👥', label: '5 Companions', color: '#a78bfa' },
                { icon: '🌍', label: '15 Experiences', color: '#fbbf24' },
              ].map(({ icon, label, color }) => (
                <div key={label} style={{ padding: '14px 20px', background: 'rgba(255,255,255,0.03)', border: `1px solid ${color}33`, borderRadius: '12px', minWidth: '130px' }}>
                  <div style={{ fontSize: '24px' }}>{icon}</div>
                  <div style={{ fontSize: '13px', fontWeight: 'bold', color, marginTop: '6px' }}>{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: HOW IT WORKS TIMELINE */}
      <section id="how-it-works" style={{ background: 'var(--bg-dark-2)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <div className="badge badge-blue" style={{ marginBottom: '16px' }}>User Journey</div>
            <h2 style={{ fontSize: '36px', fontFamily: 'var(--font-heading)' }}>How It Works</h2>
            <p style={{ color: '#94A3B8', maxWidth: '500px', margin: '10px auto 0 auto' }}>From landing at the airport corridor to splitting the bill, here is your path.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
            <div className="glass-panel" style={{ padding: '24px', minHeight: '160px', position: 'relative' }}>
              <span style={{ position: 'absolute', top: '10px', right: '16px', fontSize: '24px', fontWeight: 'bold', color: 'rgba(37,99,235,0.15)' }}>01</span>
              <h4 style={{ fontSize: '15px', marginBottom: '8px' }}>Open ShareGo</h4>
              <p style={{ color: '#94A3B8', fontSize: '12px' }}>Verify your account, load the home map layout, and specify your details.</p>
            </div>
            
            <div className="glass-panel" style={{ padding: '24px', minHeight: '160px', position: 'relative' }}>
              <span style={{ position: 'absolute', top: '10px', right: '16px', fontSize: '24px', fontWeight: 'bold', color: 'rgba(16,185,129,0.15)' }}>02</span>
              <h4 style={{ fontSize: '15px', marginBottom: '8px' }}>Choose Destination</h4>
              <p style={{ color: '#94A3B8', fontSize: '12px' }}>Enter where you are going (e.g. ITPL, Whitefield Corridor).</p>
            </div>

            <div className="glass-panel" style={{ padding: '24px', minHeight: '160px', position: 'relative' }}>
              <span style={{ position: 'absolute', top: '10px', right: '16px', fontSize: '24px', fontWeight: 'bold', color: 'rgba(37,99,235,0.15)' }}>03</span>
              <h4 style={{ fontSize: '15px', marginBottom: '8px' }}>AI Finds Travelers</h4>
              <p style={{ color: '#94A3B8', fontSize: '12px' }}>AI clusters matches along overlapping polyline vectors.</p>
            </div>

            <div className="glass-panel" style={{ padding: '24px', minHeight: '160px', position: 'relative' }}>
              <span style={{ position: 'absolute', top: '10px', right: '16px', fontSize: '24px', fontWeight: 'bold', color: 'rgba(16,185,129,0.15)' }}>04</span>
              <h4 style={{ fontSize: '15px', marginBottom: '8px' }}>Join Group</h4>
              <p style={{ color: '#94A3B8', fontSize: '12px' }}>Verify trust scores, mutual ratings, and click to enter the group.</p>
            </div>

            <div className="glass-panel" style={{ padding: '24px', minHeight: '160px', position: 'relative' }}>
              <span style={{ position: 'absolute', top: '10px', right: '16px', fontSize: '24px', fontWeight: 'bold', color: 'rgba(37,99,235,0.15)' }}>05</span>
              <h4 style={{ fontSize: '15px', marginBottom: '8px' }}>Chat & Coordinate</h4>
              <p style={{ color: '#94A3B8', fontSize: '12px' }}>Open chat room to sync exact pickup doors (Gate 1 vs 2).</p>
            </div>

            <div className="glass-panel" style={{ padding: '24px', minHeight: '160px', position: 'relative' }}>
              <span style={{ position: 'absolute', top: '10px', right: '16px', fontSize: '24px', fontWeight: 'bold', color: 'rgba(16,185,129,0.15)' }}>06</span>
              <h4 style={{ fontSize: '15px', marginBottom: '8px' }}>Book the Ride</h4>
              <p style={{ color: '#94A3B8', fontSize: '12px' }}>The Group Leader books a standard cab via Uber/Ola.</p>
            </div>

            <div className="glass-panel" style={{ padding: '24px', minHeight: '160px', position: 'relative' }}>
              <span style={{ position: 'absolute', top: '10px', right: '16px', fontSize: '24px', fontWeight: 'bold', color: 'rgba(37,99,235,0.15)' }}>07</span>
              <h4 style={{ fontSize: '15px', marginBottom: '8px' }}>Split Fare</h4>
              <p style={{ color: '#94A3B8', fontSize: '12px' }}>Integrated UPI split settlements transfer share values directly.</p>
            </div>
            <div className="glass-panel" style={{ padding: '24px', minHeight: '160px', position: 'relative' }}>
              <span style={{ position: 'absolute', top: '10px', right: '16px', fontSize: '24px', fontWeight: 'bold', color: 'rgba(16,185,129,0.15)' }}>08</span>
              <h4 style={{ fontSize: '15px', marginBottom: '8px' }}>Enjoy Trip</h4>
              <p style={{ color: '#94A3B8', fontSize: '12px' }}>Travel comfortably, reduce expenses, and save carbon.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: AI MATCHING & GEO-PARTITIONING */}
      <section id="ai-matching">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <div className="badge badge-green" style={{ marginBottom: '16px' }}>AI Route Geometry & Geo-Sharding</div>
            <h2 style={{ fontSize: '36px', fontFamily: 'var(--font-heading)' }}>
              AI That Understands <span className="gradient-text">Your Journey</span>
            </h2>
            <p style={{ color: '#94A3B8', maxWidth: '700px', margin: '10px auto 0 auto' }}>
              ShareGo doesn't maintain one global matching pool. We create hyper-local, real-time mobility networks. Every hub or pickup zone acts as its own sharded AI ecosystem, ensuring high-quality matches with under 100ms latency.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', alignItems: 'stretch' }}>
            {/* Column 1: SVG Overlap Simulation */}
            <div className="glass-panel" style={{ padding: '28px', display: 'flex', flexDirection: 'column', justifyOrigin: 'space-between', justifyContent: 'space-between' }}>
              <div>
                <h4 style={{ fontSize: '18px', marginBottom: '6px' }}>AI Overlap Vector Simulation</h4>
                <p style={{ color: '#94A3B8', fontSize: '13px', marginBottom: '16px' }}>Maps route polylines to cluster passengers heading along the same corridor.</p>
              </div>
              
              <div style={{ flex: 1, background: 'var(--bg-dark-2)', borderRadius: '12px', padding: '16px', position: 'relative', minHeight: '260px', display: 'flex', alignItems: 'center' }}>
                <svg width="100%" height="220" viewBox="0 0 320 200">
                  <path d="M 30 180 Q 150 150 160 100 T 280 20" stroke="rgba(255,255,255,0.03)" strokeWidth="8" fill="none" />
                  <path d="M 30 180 C 100 160 130 110 200 90 T 260 50" stroke="#2563EB" strokeWidth="3" fill="none" opacity="0.8" />
                  <path d="M 30 180 C 110 160 140 120 210 100 T 270 60" stroke="#10B981" strokeWidth="3" fill="none" opacity="0.8" />
                  <path d="M 30 180 C 120 160 150 130 220 110 T 280 70" stroke="#a78bfa" strokeWidth="3" fill="none" opacity="0.8" />
                  <path d="M 30 180 C 110 160 140 120 210 100" stroke="#10B981" strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.3" style={{ filter: 'drop-shadow(0 0 6px #10B981)' }} />
                  <circle cx="30" cy="180" r="5" fill="#f3f4f6" />
                  <text x="40" y="185" fill="#94A3B8" fontSize="10">Airport Start</text>
                  <circle cx="260" cy="50" r="4" fill="#2563EB" />
                  <circle cx="270" cy="60" r="4" fill="#10B981" />
                  <circle cx="280" cy="70" r="4" fill="#a78bfa" />
                  <text x="170" y="40" fill="#94A3B8" fontSize="9">Corridor endpoints</text>
                </svg>

                <div style={{ position: 'absolute', bottom: '12px', left: '12px', right: '12px', background: 'var(--glass-bg)', padding: '10px 14px', borderRadius: '8px', fontSize: '11px', border: '1px solid var(--glass-border)', display: 'flex', justifyOrigin: 'space-between', justifyContent: 'space-between' }}>
                  <span>Corridor Similarity</span>
                  <span style={{ color: '#10B981', fontWeight: 'bold' }}>95% Overlapping Route</span>
                </div>
              </div>
            </div>

            {/* Column 2: Geocoding Sharding & Redis visual */}
            <div className="glass-panel" style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '20px', textAlign: 'left' }}>
              <div>
                <h4 style={{ fontSize: '18px', marginBottom: '6px' }}>Hyper-Local Geo-Partitioning</h4>
                <p style={{ color: '#94A3B8', fontSize: '13px' }}>Reverse geocoding sharding tree maps incoming passenger coordinates into dedicated Redis pools.</p>
              </div>

              {/* Sharding tree graphic */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', background: 'rgba(255,255,255,0.02)', padding: '16px', borderRadius: '12px', border: '1px solid var(--glass-border)', fontSize: '12px', fontFamily: 'monospace' }}>
                <div style={{ color: '#94A3B8' }}>📍 GPS: 13.1986° N, 77.7066° E (Airport)</div>
                <div style={{ paddingLeft: '12px', borderLeft: '1px dashed rgba(255,255,255,0.2)' }}>
                  <div style={{ color: '#3b82f6' }}>🌍 Country: India</div>
                  <div style={{ paddingLeft: '12px', borderLeft: '1px dashed rgba(255,255,255,0.2)' }}>
                    <div style={{ color: '#a78bfa' }}>🏙️ City: Bangalore</div>
                    <div style={{ paddingLeft: '12px', borderLeft: '1px dashed rgba(255,255,255,0.2)' }}>
                      <div style={{ color: '#10B981', fontWeight: 'bold' }}>🏢 Hub: Kempegowda Airport</div>
                      <div style={{ paddingLeft: '12px', borderLeft: '1px dashed rgba(255,255,255,0.2)' }}>
                        <div style={{ color: '#fbbf24' }}>🎯 Zone: Terminal 1 - Pickup Gate A</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sharded Redis Key visual */}
              <div className="glass-panel" style={{ padding: '16px', background: 'rgba(239, 68, 68, 0.05)', borderColor: 'rgba(239, 68, 68, 0.2)' }}>
                <div style={{ fontSize: '9px', color: '#ef4444', textTransform: 'uppercase', fontWeight: 'bold' }}>Redis Sharded Pool Key</div>
                <div style={{ fontSize: '13px', fontWeight: 'bold', fontFamily: 'monospace', marginTop: '4px', color: '#FFFFFF', wordBreak: 'break-all' }}>
                  waiting_users:india:bangalore:airport:t1_gate_a
                </div>
              </div>

              {/* Pitch highlighting block */}
              <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '16px', fontSize: '13px', color: '#94A3B8', fontStyle: 'italic' }}>
                💡 <b>Why this is the USP:</b> Avoids querying a global database. Requests search only in their active local pickup gate channel, yielding matches in under 2 seconds.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: WHY SHAREGO */}
      <section id="why-different" style={{ background: 'var(--bg-dark-2)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <div className="badge badge-blue" style={{ marginBottom: '16px' }}>Competitive Edge</div>
            <h2 style={{ fontSize: '36px', fontFamily: 'var(--font-heading)' }}>
              How We Outperform <span className="gradient-text">Traditional Pooling</span>
            </h2>
            <p style={{ color: '#94A3B8', maxWidth: '500px', margin: '10px auto 0 auto' }}>Specialized community, waiting, and routing logic built for modern commuters.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', textAlign: 'left' }}>
            
            {/* Wait recommendation block */}
            <div className="glass-panel" style={{ padding: '32px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <span style={{ fontSize: '28px' }}>⏳</span>
                <span className="badge badge-green">Save ₹280</span>
              </div>
              <h3 style={{ fontSize: '20px', marginBottom: '12px' }}>Dynamic Wait Recommendation</h3>
              <p style={{ color: '#94A3B8', fontSize: '14px', marginBottom: '20px' }}>
                Instead of matching you immediately, ShareGo AI detects nearby landing schedules and coordinates: <i>"Wait 4 minutes to match 3 more people and save ₹280."</i>
              </p>
              <div style={{ padding: '12px', background: 'rgba(16, 185, 129, 0.05)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: '8px', fontSize: '12px', color: '#10B981' }}>
                💡 Nobody currently offers wait prediction suggestions in standard consumer booking flows.
              </div>
            </div>

            {/* Smart Groups */}
            <div className="glass-panel" style={{ padding: '32px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <span style={{ fontSize: '28px' }}>🏢</span>
                <span className="badge badge-blue">Smart Groups</span>
              </div>
              <h3 style={{ fontSize: '20px', marginBottom: '12px' }}>Corporate & University Mode</h3>
              <p style={{ color: '#94A3B8', fontSize: '14px', marginBottom: '20px' }}>
                Group matching syncs with verified company emails and colleges. You can specify: <i>"Match only with Microsoft employees"</i> or <i>"Match only with RV College students"</i> to ensure maximum ride comfort.
              </p>
              <div style={{ padding: '12px', background: 'rgba(37, 99, 235, 0.05)', border: '1px solid rgba(37,99,235,0.2)', borderRadius: '8px', fontSize: '12px', color: '#2563EB' }}>
                🤝 Increases safety and networking potential.
              </div>
            </div>

            {/* Women safety */}
            <div className="glass-panel" style={{ padding: '32px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <span style={{ fontSize: '28px' }}>🚺</span>
                <span className="badge badge-blue">Safety Shield</span>
              </div>
              <h3 style={{ fontSize: '20px', marginBottom: '12px' }}>Dedicated Women-Only Mode</h3>
              <p style={{ color: '#94A3B8', fontSize: '14px', marginBottom: '20px' }}>
                Verified female commuters can toggle to restrict matching exclusively to other women. Integrated with Aadhaar and face-matching KYC database validation before activation.
              </p>
              <div style={{ padding: '12px', background: 'rgba(37, 99, 235, 0.05)', border: '1px solid rgba(37,99,235,0.2)', borderRadius: '8px', fontSize: '12px', color: '#2563EB' }}>
                🔒 Zero compromise on comfort and travel integrity.
              </div>
            </div>

            {/* AI Trust Score */}
            <div className="glass-panel" style={{ padding: '32px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <span style={{ fontSize: '28px' }}>🛡️</span>
                <span className="badge badge-green">Trust Score: 96%</span>
              </div>
              <h3 style={{ fontSize: '20px', marginBottom: '12px' }}>AI Trust Score Ratings</h3>
              <p style={{ color: '#94A3B8', fontSize: '14px', marginBottom: '20px' }}>
                AI analyzes user statistics: cancellation rates, response speed, verification status, and ratings history to compute a live Trust Score. Priority matching triggers for high-trust members.
              </p>
              <div style={{ padding: '12px', background: 'rgba(16, 185, 129, 0.05)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: '8px', fontSize: '12px', color: '#10B981' }}>
                ✓ Vouched community standards.
              </div>
            </div>

          </div>

          {/* Additional details: Flight integration & Event Mode */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginTop: '30px', textAlign: 'left' }}>
            <div className="glass-panel" style={{ padding: '20px' }}>
              <h4 style={{ fontSize: '15px', marginBottom: '6px' }}>✈️ Flight Integration</h4>
              <p style={{ color: '#94A3B8', fontSize: '12px' }}>Provide flight number (e.g. 6E-512). Matching pipeline starts organizing groups before you collect baggage.</p>
            </div>
            <div className="glass-panel" style={{ padding: '20px' }}>
              <h4 style={{ fontSize: '15px', marginBottom: '6px' }}>🏟️ Event Mode</h4>
              <p style={{ color: '#94A3B8', fontSize: '12px' }}>When IPL matches or stadium concerts end, instant route-corridors trigger automatically to consolidate groups.</p>
            </div>
            <div className="glass-panel" style={{ padding: '20px' }}>
              <h4 style={{ fontSize: '15px', marginBottom: '6px' }}>🌱 ESG Carbon Tracker</h4>
              <p style={{ color: '#94A3B8', fontSize: '12px' }}>Displays exact emissions saved by sharing rides. A core metric targeted for green corporate partnerships.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: SUPER APP MODULES */}
      <section id="features">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <div className="badge badge-green" style={{ marginBottom: '16px' }}>Super App Architecture</div>
            <h2 style={{ fontSize: '36px', fontFamily: 'var(--font-heading)' }}>Built Like <span className="gradient-text">Grab & Gojek</span></h2>
            <p style={{ color: '#94A3B8', maxWidth: '560px', margin: '10px auto 0 auto' }}>Not a single-use app. A platform where every new module compounds user stickiness and monetization.</p>
          </div>

          {/* MVP Label */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
            <div style={{ height: '1px', flex: 1, background: 'var(--glass-border)' }} />
            <span style={{ fontSize: '11px', color: '#3b82f6', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px', whiteSpace: 'nowrap' }}>✅ MVP — Build First</span>
            <div style={{ height: '1px', flex: 1, background: 'var(--glass-border)' }} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', marginBottom: '40px', textAlign: 'left' }}>
            {[
              { icon: '🤖', title: 'AI Route Matching', desc: 'Geo-sharded pools match commuters by corridor overlap, not just destination string.' },
              { icon: '🧳', title: 'Trip Creation & Joining', desc: 'Create a trip (Bangalore→Coorg, Saturday). Others discover and join. Fare auto-splits.' },
              { icon: '👥', title: 'Travel Companion Matching', desc: 'Solo traveler? Find verified companions heading the same way. Not dating — travel.' },
              { icon: '💬', title: 'Live Group Chat', desc: 'Secure in-trip chat room — coordinate pickups, share ETAs, split bills via UPI.' },
              { icon: '🗺️', title: 'Maps & Tracking', desc: 'Real-time GPS streaming. Members track each other on a live shared map.' },
              { icon: '🛡️', title: 'KYC & Trust Scores', desc: 'Aadhaar + face verification. Women-only mode. SOS emergency dispatch.' },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="glass-panel" style={{ padding: '22px', borderColor: 'rgba(37,99,235,0.15)' }}>
                <div style={{ fontSize: '28px', marginBottom: '10px' }}>{icon}</div>
                <h4 style={{ fontSize: '15px', marginBottom: '8px' }}>{title}</h4>
                <p style={{ color: '#94A3B8', fontSize: '12px', lineHeight: '1.6' }}>{desc}</p>
              </div>
            ))}
          </div>

          {/* V2+ Label */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
            <div style={{ height: '1px', flex: 1, background: 'var(--glass-border)' }} />
            <span style={{ fontSize: '11px', color: '#fbbf24', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px', whiteSpace: 'nowrap' }}>🔮 V2 Onwards — Scale Layer</span>
            <div style={{ height: '1px', flex: 1, background: 'var(--glass-border)' }} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', textAlign: 'left', opacity: 0.7 }}>
            {[
              { icon: '🧭', title: 'Local Guide Booking', desc: 'Verified city guides available for hire directly inside a trip itinerary.' },
              { icon: '🎟️', title: 'Experiences Marketplace', desc: 'Scuba in Goa, paragliding in Manali, food walks in Delhi — book inside the app.' },
              { icon: '🏨', title: 'Stay & Rentals (V3)', desc: 'Group-stay recommendations tied to active trip members.' },
              { icon: '✈️', title: 'Full Travel Planner (V4)', desc: 'Flights, trains, buses — complete AI-powered itinerary planning.' },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="glass-panel" style={{ padding: '22px', borderColor: 'rgba(251,191,36,0.1)', borderStyle: 'dashed' }}>
                <div style={{ fontSize: '28px', marginBottom: '10px' }}>{icon}</div>
                <h4 style={{ fontSize: '15px', marginBottom: '8px' }}>{title}</h4>
                <p style={{ color: '#94A3B8', fontSize: '12px', lineHeight: '1.6' }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: NETWORK MOAT */}
      <section id="network-moat" style={{ background: 'var(--bg-dark-2)' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '50px', alignItems: 'center' }}>
          
          <div style={{ textAlign: 'left' }}>
            <div className="badge badge-blue" style={{ marginBottom: '16px' }}>Network Moat</div>
            <h2 style={{ fontSize: '38px', lineHeight: '1.2', marginBottom: '20px', fontFamily: 'var(--font-heading)' }}>
              Built Around the <br />
              <span className="gradient-text">Network Effect</span>
            </h2>
            <p style={{ color: '#94A3B8', fontSize: '15px', marginBottom: '24px' }}>
              Like Airbnb and Uber, ShareGo becomes exponentially more valuable with scale. A larger user pool means higher match probabilities, lower detours, and maximum savings.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '13px', color: '#94A3B8' }}>
              <div style={{ display: 'flex', gap: '8px' }}>
                <span style={{ color: '#10B981' }}>➔</span>
                <span><b>10 Users:</b> Poor matches, higher waiting times.</span>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <span style={{ color: '#10B981' }}>➔</span>
                <span><b>100 Users:</b> Coordinated corridor matches for Airport.</span>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <span style={{ color: '#10B981' }}>➔</span>
                <span><b>1,000+ Users:</b> Instant matches with under 3 minutes detour. Very difficult to duplicate.</span>
              </div>
            </div>
          </div>

          {/* Network curve mockup */}
          <div className="glass-panel" style={{ padding: '24px' }}>
            <h4 style={{ fontSize: '15px', marginBottom: '16px', textAlign: 'left' }}>Match Probability Curve</h4>
            <div style={{ background: 'var(--bg-dark-2)', borderRadius: '12px', padding: '16px', height: '240px', position: 'relative' }}>
              <svg width="100%" height="100%" viewBox="0 0 200 120">
                {/* Curve path */}
                <path d="M 10 110 Q 100 100 120 60 T 190 10" fill="none" stroke="#2563EB" strokeWidth="3" />
                <path d="M 10 110 Q 100 100 120 60 T 190 10" fill="none" stroke="#10B981" strokeWidth="3" strokeDasharray="100 100" strokeDashoffset="0">
                  <animate attributeName="stroke-dashoffset" values="100;0" dur="3s" repeatCount="indefinite" />
                </path>
                {/* Axis */}
                <line x1="10" y1="10" x2="10" y2="110" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                <line x1="10" y1="110" x2="190" y2="110" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                <text x="14" y="20" fill="#94A3B8" fontSize="8">Match Prob (%)</text>
                <text x="130" y="105" fill="#94A3B8" fontSize="8">User Density ➔</text>
              </svg>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 9: COMPETITIVE MATRIX */}
      <section id="comparison">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <div className="badge badge-green" style={{ marginBottom: '16px' }}>Competitor Analysis</div>
            <h2 style={{ fontSize: '36px', fontFamily: 'var(--font-heading)' }}>How We Compare</h2>
            <p style={{ color: '#94A3B8', maxWidth: '500px', margin: '10px auto 0 auto' }}>Analyzing parameters against traditional booking models.</p>
          </div>

          <div className="glass-panel" style={{ overflowX: 'auto' }}>
            <table className="comparison-table">
              <thead>
                <tr>
                  <th>Feature Parameter</th>
                  <th>Uber / Ola Pool</th>
                  <th style={{ color: '#10B981' }}>ShareGo AI</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Instant Ride Booking</td>
                  <td>✅ Yes</td>
                  <td style={{ color: '#10B981', fontWeight: 'bold' }}>✅ Yes</td>
                </tr>
                <tr>
                  <td>AI Route Similarity Clustering</td>
                  <td>❌ String Destination matches only</td>
                  <td style={{ color: '#10B981', fontWeight: 'bold' }}>✅ Overlapping Polyline analysis</td>
                </tr>
                <tr>
                  <td>Real-Time Group Chat Before Booking</td>
                  <td>❌ Limited</td>
                  <td style={{ color: '#10B981', fontWeight: 'bold' }}>✅ Full secure chat layout</td>
                </tr>
                <tr>
                  <td>Dynamic Wait Prediction Suggestions</td>
                  <td>❌ No</td>
                  <td style={{ color: '#10B981', fontWeight: 'bold' }}>✅ Save ₹280 recommendation alerts</td>
                </tr>
                <tr>
                  <td>Dedicated Women Only Mode</td>
                  <td>❌ Limited</td>
                  <td style={{ color: '#10B981', fontWeight: 'bold' }}>✅ Aadhaar + Face KYC verified groups</td>
                </tr>
                <tr>
                  <td>Smart Grouping (Microsoft, RV College, etc.)</td>
                  <td>❌ No</td>
                  <td style={{ color: '#10B981', fontWeight: 'bold' }}>✅ Corporate / University sync</td>
                </tr>
                <tr>
                  <td>Flight & Stadium Event integration</td>
                  <td>❌ No</td>
                  <td style={{ color: '#10B981', fontWeight: 'bold' }}>✅ Automatic gate-room matches</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* SECTION 10: MARKET OPPORTUNITY (TAM/SAM/SOM) */}
      <section id="market" style={{ background: 'var(--bg-dark-2)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <div className="badge badge-blue" style={{ marginBottom: '16px' }}>Market TAM / SAM / SOM</div>
            <h2 style={{ fontSize: '36px', fontFamily: 'var(--font-heading)' }}>Market Sizing Calculator</h2>
            <p style={{ color: '#94A3B8', maxWidth: '500px', margin: '10px auto 0 auto' }}>Tweak the parameters to project annual addressable target calculations.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '30px', alignItems: 'stretch' }}>
            
            <div className="glass-panel" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '24px', textAlign: 'left' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '13px' }}>
                  <span>Daily Transit Commuters (Cities)</span>
                  <span style={{ fontWeight: 'bold', color: '#2563EB' }}>{commuters.toLocaleString()}</span>
                </div>
                <input 
                  type="range" 
                  min="50000" 
                  max="500000" 
                  step="10000"
                  value={commuters}
                  onChange={(e) => setCommuters(Number(e.target.value))}
                  style={{ width: '100%', accentColor: '#2563EB', cursor: 'pointer' }}
                />
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '13px' }}>
                  <span>Target ShareGo SOM Share (%)</span>
                  <span style={{ fontWeight: 'bold', color: '#10B981' }}>{somShare}%</span>
                </div>
                <input 
                  type="range" 
                  min="5" 
                  max="50" 
                  value={somShare}
                  onChange={(e) => setSomShare(Number(e.target.value))}
                  style={{ width: '100%', accentColor: '#10B981', cursor: 'pointer' }}
                />
              </div>
            </div>

            <div className="glass-panel" style={{ padding: '32px', display: 'flex', flexDirection: 'column', justifyOrigin: 'center', justifyContent: 'center', gap: '20px', textAlign: 'left' }}>
              <div>
                <div style={{ fontSize: '12px', color: '#94A3B8', textTransform: 'uppercase' }}>Total Addressable Market (TAM)</div>
                <div style={{ fontSize: '32px', fontWeight: '800', fontFamily: 'var(--font-heading)' }}>₹{tamVal} Crores</div>
                <p style={{ fontSize: '11px', color: '#64748B', marginTop: '4px' }}>Calculated at average fare value of ₹600 per hub trip.</p>
              </div>

              <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '20px' }}>
                <div style={{ fontSize: '12px', color: '#94A3B8', textTransform: 'uppercase' }}>ShareGo SOM Potential Value</div>
                <div style={{ fontSize: '32px', fontWeight: '800', color: '#10B981', fontFamily: 'var(--font-heading)' }}>₹{somVal} Crores</div>
                <p style={{ fontSize: '11px', color: '#64748B', marginTop: '4px' }}>Targeted potential capture with the network effect locked.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 11: TECHNOLOGY STACK */}
      <section id="tech">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <div className="badge badge-green" style={{ marginBottom: '16px' }}>Architecture</div>
            <h2 style={{ fontSize: '36px', fontFamily: 'var(--font-heading)' }}>Technology Stack</h2>
            <p style={{ color: '#94A3B8', maxWidth: '500px', margin: '10px auto 0 auto' }}>Clean microservice stack engineered for low latency & safety auditing.</p>
          </div>

          {/* Stack flow block */}
          <div className="glass-panel" style={{ padding: '40px', textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}>
              <div style={{ padding: '14px 20px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', borderRadius: '12px', minWidth: '120px' }}>
                <div style={{ fontSize: '11px', color: '#94A3B8' }}>Frontend</div>
                <div style={{ fontWeight: 'bold', fontSize: '15px', marginTop: '4px' }}>Flutter</div>
              </div>
              <span style={{ color: '#94A3B8' }}>➔</span>
              <div style={{ padding: '14px 20px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', borderRadius: '12px', minWidth: '120px' }}>
                <div style={{ fontSize: '11px', color: '#94A3B8' }}>Backend Server</div>
                <div style={{ fontWeight: 'bold', fontSize: '15px', marginTop: '4px' }}>FastAPI</div>
              </div>
              <span style={{ color: '#94A3B8' }}>➔</span>
              <div style={{ padding: '14px 20px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', borderRadius: '12px', minWidth: '120px' }}>
                <div style={{ fontSize: '11px', color: '#94A3B8' }}>Cache (Waiting Pool)</div>
                <div style={{ fontWeight: 'bold', fontSize: '15px', marginTop: '4px', color: '#ef4444' }}>Redis</div>
              </div>
              <span style={{ color: '#94A3B8' }}>➔</span>
              <div style={{ padding: '14px 20px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', borderRadius: '12px', minWidth: '120px' }}>
                <div style={{ fontSize: '11px', color: '#94A3B8' }}>Durable SQL</div>
                <div style={{ fontWeight: 'bold', fontSize: '15px', marginTop: '4px', color: '#3b82f6' }}>PostgreSQL</div>
              </div>
              <span style={{ color: '#94A3B8' }}>➔</span>
              <div style={{ padding: '14px 20px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', borderRadius: '12px', minWidth: '120px' }}>
                <div style={{ fontSize: '11px', color: '#94A3B8' }}>Infrastructure</div>
                <div style={{ fontWeight: 'bold', fontSize: '15px', marginTop: '4px' }}>AWS Cloud</div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '30px', justifyContent: 'center', marginTop: '40px', borderTop: '1px solid var(--glass-border)', paddingTop: '32px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '13px', color: '#94A3B8' }}>🗺️ Google Maps API Integrated</span>
              <span style={{ fontSize: '13px', color: '#94A3B8' }}>💬 WebSockets Presence Realtime</span>
              <span style={{ fontSize: '13px', color: '#94A3B8' }}>🔥 Firebase FCM for Notifications</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 12: ROADMAP — MVP TO SUPER APP */}
      <section id="roadmap" style={{ background: 'var(--bg-dark-2)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <div className="badge badge-blue" style={{ marginBottom: '16px' }}>Product Roadmap</div>
            <h2 style={{ fontSize: '36px', fontFamily: 'var(--font-heading)' }}>MVP First. <span className="gradient-text">Super App Second.</span></h2>
            <p style={{ color: '#94A3B8', maxWidth: '560px', margin: '10px auto 0 auto' }}>We build focused and expand deliberately. Every version compounds on the last.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', textAlign: 'left' }}>
            <div className="glass-panel" style={{ padding: '26px', borderColor: 'rgba(37,99,235,0.35)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <div style={{ fontSize: '11px', color: '#3b82f6', fontWeight: 'bold', textTransform: 'uppercase' }}>MVP · Q1-Q2 2026</div>
                <span style={{ fontSize: '9px', background: '#3b82f6', color: '#fff', padding: '2px 7px', borderRadius: '99px' }}>NOW</span>
              </div>
              <h4 style={{ fontSize: '17px', margin: '0 0 10px 0' }}>🚕 Commute + Trips</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                {['Ride sharing (airports, offices)', 'Trip creation & joining', 'Travel companion matching', 'Live chat & UPI splits', 'KYC & Women-only mode'].map(i => (
                  <div key={i} style={{ fontSize: '11px', color: '#64748B', display: 'flex', gap: '6px' }}><span style={{ color: '#3b82f6' }}>✓</span>{i}</div>
                ))}
              </div>
            </div>

            <div className="glass-panel" style={{ padding: '26px', borderColor: 'rgba(16,185,129,0.25)' }}>
              <div style={{ fontSize: '11px', color: '#10B981', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '12px' }}>V2 · Q3-Q4 2026</div>
              <h4 style={{ fontSize: '17px', margin: '0 0 10px 0' }}>👥 Community + Scale</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                {['Companion community profiles', 'Travel stories & reviews', 'Multi-city expansion (Mumbai, Delhi)', 'Corporate B2B partnerships', 'Safety SOS + emergency system'].map(i => (
                  <div key={i} style={{ fontSize: '11px', color: '#64748B', display: 'flex', gap: '6px' }}><span style={{ color: '#10B981' }}>✓</span>{i}</div>
                ))}
              </div>
            </div>

            <div className="glass-panel" style={{ padding: '26px', borderColor: 'rgba(167,139,250,0.2)', opacity: 0.85 }}>
              <div style={{ fontSize: '11px', color: '#a78bfa', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '12px' }}>V3 · 2027</div>
              <h4 style={{ fontSize: '17px', margin: '0 0 10px 0' }}>🌍 Explore Layer</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                {['Verified local guide booking', 'Experiences marketplace', 'Activity & adventure bookings', 'Hotel & stay recommendations', 'Event-based trip creation'].map(i => (
                  <div key={i} style={{ fontSize: '11px', color: '#64748B', display: 'flex', gap: '6px' }}><span style={{ color: '#a78bfa' }}>✓</span>{i}</div>
                ))}
              </div>
            </div>

            <div className="glass-panel" style={{ padding: '26px', borderColor: 'rgba(251,191,36,0.15)', opacity: 0.75 }}>
              <div style={{ fontSize: '11px', color: '#fbbf24', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '12px' }}>V4 · 2028+</div>
              <h4 style={{ fontSize: '17px', margin: '0 0 10px 0' }}>✈️ Full Travel OS</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                {['Native in-app cab booking', 'Flights, trains & bus booking', 'AI travel planner', 'Insurance & rentals', 'Global expansion'].map(i => (
                  <div key={i} style={{ fontSize: '11px', color: '#64748B', display: 'flex', gap: '6px' }}><span style={{ color: '#fbbf24' }}>✓</span>{i}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 13: INVESTOR Q&A & ASK */}
      <section id="investor-ask">
        <div className="container" style={{ maxWidth: '800px' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <div className="badge badge-green" style={{ marginBottom: '16px' }}>Funding & Strategy</div>
            <h2 style={{ fontSize: '36px', fontFamily: 'var(--font-heading)' }}>Funding Ask & Core Q&A</h2>
            <p style={{ color: '#94A3B8', maxWidth: '500px', margin: '10px auto 0 auto' }}>Capital request specs and answers to key strategic questions.</p>
          </div>

          {/* Ask Card */}
          <div className="glass-panel" style={{ padding: '40px', textAlign: 'center', marginBottom: '40px', background: 'radial-gradient(circle at 100% 0%, var(--accent-bg-glow), transparent)' }}>
            <div style={{ fontSize: '13px', color: '#94A3B8', textTransform: 'uppercase' }}>SERIES SEED CAPITAL REQUEST</div>
            <div style={{ fontSize: '48px', fontWeight: '900', color: '#10B981', fontFamily: 'var(--font-heading)', margin: '16px 0' }}>$2.5 Million</div>
            <p style={{ color: '#94A3B8', fontSize: '14px', maxWidth: '400px', margin: '0 auto' }}>
              Allocation targets: 40% AI & Engineering, 30% KYC & Operations, 20% Corridor density marketing, 10% Legal compliance checks.
            </p>
          </div>

          {/* Tough Question Accordions */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', textAlign: 'left' }}>
            
            <div className="faq-item">
              <button 
                className="faq-question" 
                onClick={() => setQnaOpen(qnaOpen === 1 ? null : 1)}
              >
                <span>Q: If this is so good, why can't Uber/Ola build it?</span>
                <span>{qnaOpen === 1 ? '−' : '+'}</span>
              </button>
              {qnaOpen === 1 && (
                <div className="faq-answer" style={{ fontSize: '14px', color: '#94A3B8', padding: '8px 0 16px 0' }}>
                  <b>Uber optimizes the cab network; ShareGo optimizes the traveler network.</b> Our AI starts with people and their shared intent first, then matches the best cab option. This structural focus lets us build verified community profiles, flight integrations, and interactive chat split interfaces that aren't the primary operational focus of traditional ride-hailing networks.
                </div>
              )}
            </div>

            <div className="faq-item">
              <button 
                className="faq-question" 
                onClick={() => setQnaOpen(qnaOpen === 2 ? null : 2)}
              >
                <span>Q: How do you solve the cold-start / network density challenge?</span>
                <span>{qnaOpen === 2 ? '−' : '+'}</span>
              </button>
              {qnaOpen === 2 && (
                <div className="faq-answer" style={{ fontSize: '14px', color: '#94A3B8', padding: '8px 0 16px 0' }}>
                  We launch in highly dense, repeatable corridors first (specifically, Bangalore Airport gate arrivals and major corporate IT parks during exit periods). By narrowing our geographic target, we achieve the required user density to ensure match rates are immediately valuable for the user. Once corridor density is achieved, expansion rolls out to matching hubs.
                </div>
              )}
            </div>

            <div className="faq-item">
              <button 
                className="faq-question" 
                onClick={() => setQnaOpen(qnaOpen === 3 ? null : 3)}
              >
                <span>Q: If booking is handled on third-party apps, how do you capture transaction value?</span>
                <span>{qnaOpen === 3 ? '−' : '+'}</span>
              </button>
              {qnaOpen === 3 && (
                <div className="faq-answer" style={{ fontSize: '14px', color: '#94A3B8', padding: '8px 0 16px 0' }}>
                  Our entry phase is strictly asset-light to bypass cab fleet acquisition costs. We connect the travelers, who then book. However, <b>as soon as our active user base expands and network density is achieved, we will integrate a native direct cab booking system inside ShareGo.</b> By then, we will own the passenger demand liquidity, allowing us to lock in commission margins directly from cab companies.
                </div>
              )}
            </div>

            <div className="faq-item">
              <button 
                className="faq-question" 
                onClick={() => setQnaOpen(qnaOpen === 4 ? null : 4)}
              >
                <span>Q: Why position as a Super App and not just focus on ride sharing?</span>
                <span>{qnaOpen === 4 ? '−' : '+'}</span>
              </button>
              {qnaOpen === 4 && (
                <div className="faq-answer" style={{ fontSize: '14px', color: '#94A3B8', padding: '8px 0 16px 0' }}>
                  <b>Single-use apps have single-use retention.</b> If a user only uses ShareGo for airport rides, they open it once a month. But if we are also their platform for weekend trips, travel companions, and local experiences — they open it every week. This is exactly how <b>Grab (Singapore) grew from ride-hailing to a $40B super app</b> and Gojek from bike rides to Indonesia's largest digital platform. Our MVP is laser-focused: Commute + Trips + Community. The Super App layers are built deliberately on top, not all at once.
                </div>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 14: CTA & FOOTER */}
      <section id="cta" style={{ background: 'var(--bg-dark-2)', textAlign: 'center', padding: '120px 0' }}>
        <div className="container" style={{ maxWidth: '600px' }}>
          <h2 style={{ fontSize: '42px', fontFamily: 'var(--font-heading)', marginBottom: '16px' }}>
            Join the Future of <br />
            <span className="gradient-text">Shared Mobility</span>
          </h2>
          <p style={{ color: '#94A3B8', fontSize: '16px', marginBottom: '36px' }}>
            Get early access to our pilot release and secure fare splits on your airport commutes.
          </p>

          <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', maxWidth: '440px', margin: '0 auto 40px auto' }}>
            <input 
              type="email" 
              placeholder="Enter your work email" 
              className="glass-input" 
              style={{ flex: 1, padding: '12px 18px', fontSize: '14px', borderRadius: '9999px' }} 
            />
            <button className="btn-white" style={{ borderRadius: '9999px', padding: '12px 24px' }}>
              Subscribe
            </button>
          </div>
        </div>
      </section>

      <footer style={{ borderTop: '1px solid var(--glass-border)', padding: '48px 24px 32px 24px', background: 'var(--bg-dark-1)' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div className="logo-icon">SG</div>
            <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 'bold', fontSize: '18px' }}>ShareGo</span>
          </div>
          
          <div style={{ display: 'flex', gap: '24px', fontSize: '14px', color: '#94A3B8' }}>
            <a href="#problem" style={{ color: '#94A3B8', textDecoration: 'none' }}>Problem</a>
            <a href="#solution" style={{ color: '#94A3B8', textDecoration: 'none' }}>Solution</a>
            <a href="#ai-matching" style={{ color: '#94A3B8', textDecoration: 'none' }}>AI Matching</a>
            <a href="#roadmap" style={{ color: '#94A3B8', textDecoration: 'none' }}>Roadmap</a>
          </div>

          <div style={{ fontSize: '13px', color: '#64748B' }}>
            © 2026 ShareGo Technologies Inc. All rights reserved.
          </div>
        </div>
      </footer>

    </div>
  );
}
