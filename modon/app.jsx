const PANEL_FONT = '"IBM Plex Sans", -apple-system, system-ui, sans-serif';

// app.jsx — main shell, tab bar, tweaks panel, pitch wrapper

const DEFAULTS = /*EDITMODE-BEGIN*/{
  "theme": "modon",
  "persona": "leila",
  "tab": "home",
  "showPitch": true,
  "showOnboarding": true
}/*EDITMODE-END*/;

function TabBar({ theme, active, setActive }) {
  const tabs = [
    { id: 'home', label: 'Home', icon: 'home' },
    { id: 'learn', label: 'Learn', icon: 'learn' },
    { id: 'feed', label: 'Feed', icon: 'feed' },
    { id: 'rewards', label: 'Rewards', icon: 'wallet' },
    { id: 'recognition', label: 'Recognition', icon: 'trophy' },
  ];
  return (
    <div style={{
      position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 20,
      padding: '6px 12px 24px',
      background: theme.id === 'editorial' ? 'rgba(14,16,19,0.7)' : 'rgba(255,255,255,0.7)',
      backdropFilter: 'blur(22px) saturate(180%)',
      WebkitBackdropFilter: 'blur(22px) saturate(180%)',
      borderTop: `1px solid ${theme.hairline}`,
      display: 'flex', justifyContent: 'space-around', alignItems: 'flex-end',
    }}>
      {tabs.map(t => {
        const on = active === t.id;
        return (
          <button key={t.id} onClick={() => setActive(t.id)} style={{
            background: 'none', border: 'none', cursor: 'pointer',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
            padding: '8px 0 4px', color: on ? theme.accent : theme.inkMuted,
            fontFamily: theme.bodyFont, fontSize: 10, fontWeight: 600,
            letterSpacing: 0.2, flex: 1, minWidth: 0,
          }}>
            <Icon name={t.icon} size={22} color={on ? theme.accent : theme.inkMuted} strokeWidth={on ? 2.2 : 1.7}/>
            <span>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}

function HomeScreen({ theme, persona, onNav, isNewUser }) {
  return (
    <div style={{ paddingTop: 54, paddingBottom: 100 }}>
      <div style={{ padding: '10px 20px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{
            fontFamily: theme.headerFont, fontSize: 28, fontWeight: 600,
            color: theme.ink, letterSpacing: -0.5,
          }}>Home</div>
          <img src="assets/modon-logo-dark.png" alt="Modon" style={{ height: 34, marginRight: -6 }}/>
        </div>
      </div>
      <HomeHero theme={theme} persona={persona} isNewUser={isNewUser}/>

      {/* next up: one clear action instead of duplicate stat tiles */}
      <div style={{ padding: '18px 16px 0' }}>
        <div onClick={() => onNav('learn')} style={{
          background: theme.surface, borderRadius: 16, padding: '14px 16px',
          boxShadow: `0 1px 2px ${theme.hairline}`, cursor: 'pointer',
          display: 'flex', alignItems: 'center', gap: 14,
        }}>
          <div style={{
            width: 44, height: 44, borderRadius: 12, background: theme.accent, color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}><Icon name="play" size={18} color="#fff"/></div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 12.5, color: theme.inkMuted, fontFamily: theme.bodyFont, marginBottom: 2 }}>
              {isNewUser ? 'Start your first lesson' : 'Continue · The Modon Code, 5 of 10'}
            </div>
            <div style={{ fontFamily: theme.headerFont, fontSize: 15.5, fontWeight: 600, color: theme.ink, letterSpacing: -0.2 }}>
              {isNewUser ? 'Authentically Modon: why it matters' : 'O · Owned: see it through'}
            </div>
            <div style={{ fontSize: 12, color: theme.inkMuted, fontFamily: theme.bodyFont, marginTop: 2 }}>
              2:45 · earn 20 pts
            </div>
          </div>
          <Icon name="chevron-right" size={16} color={theme.inkMuted}/>
        </div>
      </div>

      {/* today's priority */}
      <div style={{ padding: '18px 20px 6px' }}>
        <div style={{ fontFamily: theme.headerFont, fontSize: 15, fontWeight: 600, color: theme.ink, letterSpacing: -0.1 }}>
          Today at {persona.venue} · 12 updates
        </div>
      </div>
      <div style={{ padding: '0 16px' }}>
        {[
          { title: 'Eid arrivals: briefing at 15:30', sub: 'Today · priority', prio: true },
          { title: 'MODON Minute: Greet first, with warmth', sub: 'Every shift · pre-shift huddle' },
          { title: 'Customer chair: close the loop', sub: 'Thu 14:00 · call back two guests' },
        ].map((x,i) => (
          <div key={i} onClick={() => onNav('feed')} style={{
            background: theme.surface, borderRadius: 14, padding: '12px 14px',
            marginBottom: 8, boxShadow: `0 1px 2px ${theme.hairline}`,
            display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer',
          }}>
            <div style={{
              width: 8, height: 8, borderRadius: 4,
              background: x.prio ? theme.priority : theme.accent, flexShrink: 0,
            }}/>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13.5, fontWeight: 600, color: theme.ink, fontFamily: theme.bodyFont }}>{x.title}</div>
              <div style={{ fontSize: 11.5, color: theme.inkMuted, fontFamily: theme.bodyFont }}>{x.sub}</div>
            </div>
            <Icon name="chevron-right" size={16} color={theme.inkMuted}/>
          </div>
        ))}
      </div>

      {/* ── WEEKLY QUIZ ──────────────────────────────────────── */}
      <WeeklyQuizBanner theme={theme} onNav={onNav}/>

      {/* ── PRACTICAL SERVICE TIP ────────────────────────────── */}
      <ServiceTipCard theme={theme}/>
    </div>
  );
}

// ── Weekly quiz banner — loud, gamified ──
function WeeklyQuizBanner({ theme, onNav }) {
  const [timeLeft, setTimeLeft] = React.useState({ h: 11, m: 42, s: 7 });
  React.useEffect(() => {
    const t = setInterval(() => {
      setTimeLeft(prev => {
        let { h, m, s } = prev;
        s--;
        if (s < 0) { s = 59; m--; }
        if (m < 0) { m = 59; h--; }
        if (h < 0) return prev;
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(t);
  }, []);
  const pad = n => String(n).padStart(2, '0');

  return (
    <div style={{ padding: '18px 16px 0' }}>
      <div onClick={() => onNav('learn')} style={{
        borderRadius: 20, overflow: 'hidden', cursor: 'pointer', position: 'relative',
        background: `linear-gradient(135deg, #1B2E23 0%, #2C4536 55%, #4F6B5B 100%)`,
        padding: '18px 16px 16px',
        boxShadow: '0 8px 32px rgba(44,69,54,0.40)',
      }}>
        {/* sparkle dots */}
        {[[14,12],[80,8],[62,40],[22,52],[90,55],[50,18]].map(([x,y],i) => (
          <div key={i} style={{
            position: 'absolute', left: `${x}%`, top: `${y}%`,
            width: i%2===0 ? 4 : 6, height: i%2===0 ? 4 : 6,
            borderRadius: '50%', background: '#fff',
            opacity: 0.15 + (i%3)*0.12,
            animation: `pulse ${1.5 + i*0.3}s ease-in-out infinite`,
          }}/>
        ))}

        {/* LIVE badge + timer */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
          <div style={{
            padding: '3px 8px', borderRadius: 99,
            background: '#A67C3D', color: '#fff',
            fontSize: 9.5, fontWeight: 800, letterSpacing: 1.5,
            fontFamily: theme.bodyFont,
            display: 'flex', alignItems: 'center', gap: 4,
          }}>
            <div style={{
              width: 5, height: 5, borderRadius: '50%', background: '#fff',
              animation: 'pulse 1s ease-in-out infinite',
            }}/>
            LIVE
          </div>
          <div style={{
            fontSize: 11, color: 'rgba(255,255,255,0.7)', fontFamily: theme.bodyFont,
          }}>Ends in <span style={{ color: '#fff', fontWeight: 700 }}>{pad(timeLeft.h)}:{pad(timeLeft.m)}:{pad(timeLeft.s)}</span></div>
          <div style={{ flex: 1 }}/>
          <div style={{
            fontSize: 11, color: 'rgba(255,255,255,0.65)', fontFamily: theme.bodyFont,
          }}>500 pts</div>
        </div>

        <div style={{
          fontFamily: theme.headerFont, fontSize: 21, fontWeight: 700,
          color: '#fff', letterSpacing: -0.5, lineHeight: 1.15, marginBottom: 6,
        }}>Weekly Modon Challenge</div>
        <div style={{
          fontSize: 13, color: 'rgba(255,255,255,0.75)',
          fontFamily: theme.bodyFont, marginBottom: 14, lineHeight: 1.4,
        }}>5 scenarios · The Modon Code · climb the leaderboard</div>

        {/* participants + CTA */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {/* avatar stack */}
          <div style={{ display: 'flex' }}>
            {['FA','LH','DK'].map((a,i) => (
              <div key={a} style={{
                width: 24, height: 24, borderRadius: 12,
                background: [theme.accent, '#fff', theme.accent2][i],
                color: [theme.accent, theme.ink, '#fff'][i],
                border: '2px solid #2C4536',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 8, fontWeight: 700, fontFamily: theme.bodyFont,
                marginLeft: i > 0 ? -8 : 0, zIndex: 3-i,
                position: 'relative',
              }}>{a}</div>
            ))}
          </div>
          <div style={{
            fontSize: 11.5, color: 'rgba(255,255,255,0.7)', fontFamily: theme.bodyFont,
          }}>247 playing now</div>
          <div style={{ flex: 1 }}/>
          <div style={{
            padding: '9px 18px', borderRadius: 99, border: 'none',
            background: '#fff', color: '#2C4536',
            fontSize: 13, fontWeight: 700, fontFamily: theme.bodyFont,
            boxShadow: '0 4px 14px rgba(255,255,255,0.3)',
          }}>Play now →</div>
        </div>
      </div>
    </div>
  );
}

// ── Practical service tip of the day ──
const SERVICE_TIPS = [
  { icon: 'heart', tag: 'Greet first', tip: 'Greet the guest before they reach the desk. Use their name if you have it. Warmth first, process second.', credit: 'MODON Minute' },
  { icon: 'pin', tag: 'Every promise gets a deadline', tip: 'Never say "soon" or "shortly". Say "by 12:30, I will message you." Then message at 12:25.', credit: 'The Modon Three' },
  { icon: 'check', tag: 'The answer is yes', tip: 'Start with yes, then say what happens next. If it cannot be done today, offer the nearest thing you can do and give a time.', credit: 'The Modon Three' },
];
const todaysTip = SERVICE_TIPS[new Date().getDay() % SERVICE_TIPS.length];

function ServiceTipCard({ theme }) {
  const [saved, setSaved] = React.useState(false);
  return (
    <div style={{ padding: '18px 16px 0' }}>
      <div style={{ marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
        <div style={{
          fontSize: 10.5, fontWeight: 700, letterSpacing: 1.2, textTransform: 'uppercase',
          color: theme.accent, fontFamily: theme.bodyFont,
        }}>Service Tip of the Day</div>
        <div style={{
          fontSize: 9.5, padding: '2px 7px', borderRadius: 99,
          background: theme.chipBg, color: theme.inkMuted,
          fontWeight: 600, fontFamily: theme.bodyFont,
        }}>{todaysTip.tag}</div>
      </div>
      <div style={{
        background: theme.surface, borderRadius: 16,
        boxShadow: `0 1px 2px ${theme.hairline}`,
        overflow: 'hidden',
        borderLeft: `4px solid ${theme.accent}`,
      }}>
        <div style={{ padding: '14px 16px' }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: theme.navIconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 10 }}><Icon name={todaysTip.icon} size={18} color={theme.accent}/></div>
          <div style={{
            fontSize: 14.5, color: theme.ink, fontFamily: theme.bodyFont,
            lineHeight: 1.55, fontWeight: 500, textWrap: 'pretty',
            marginBottom: 12,
          }}>"{todaysTip.tip}"</div>
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          }}>
            <div style={{
              fontSize: 11, color: theme.inkMuted, fontFamily: theme.bodyFont,
            }}>— {todaysTip.credit}</div>
            <button onClick={() => setSaved(s => !s)} style={{
              background: 'none', border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: 4,
              fontSize: 11, fontWeight: 600, color: saved ? theme.accent : theme.inkMuted,
              fontFamily: theme.bodyFont, padding: 0,
            }}>
              <Icon name={saved ? 'bookmark-fill' : 'bookmark'} size={14} color={saved ? theme.accent : theme.inkMuted}/>
              {saved ? 'Saved' : 'Save'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function AppRoot() {
  const [state, setState] = React.useState(() => {
    try { return { ...DEFAULTS, ...(JSON.parse(localStorage.getItem('modon_state') || '{}')) }; }
    catch { return DEFAULTS; }
  });
  const update = (p) => setState(s => { const n = {...s, ...p}; localStorage.setItem('modon_state', JSON.stringify(n)); return n; });

  const theme = THEMES[state.theme] || THEMES.modon;
  const persona = PERSONAS[state.persona] || PERSONAS.leila;
  const [tab, setTab] = React.useState(state.tab || 'feed');
  const [filter, setFilter] = React.useState('all');
  const [savedIds, setSavedIds] = React.useState([]);
  const [lesson, setLesson] = React.useState({ show: false, stage: 'playing' });
  const [coupon, setCoupon] = React.useState(null);
  const [showAnnouncement, setShowAnnouncement] = React.useState(false);
  const [showPush, setShowPush] = React.useState(false);
  const [editMode, setEditMode] = React.useState(false);
  const [onboarded, setOnboarded] = React.useState(() => {
    try { return localStorage.getItem('modon_onboarded') === '1'; } catch { return false; }
  });
  const [profile, setProfile] = React.useState(() => {
    try { return JSON.parse(localStorage.getItem('modon_profile') || 'null'); } catch { return null; }
  });
  const [showTourOnly, setShowTourOnly] = React.useState(false);
  const [isNewUser, setIsNewUser] = React.useState(false);

  // build effective persona — zeroed stats for new users, profile-aware
  const effectivePersona = React.useMemo(() => {
    if (!isNewUser) return persona;
    const roleLabel = profile?.roleLabel || persona.role;
    const venueLabel = profile?.assetLabel || persona.venue;
    return {
      ...persona,
      name: profile?.name || persona.name,
      role: roleLabel,
      venue: venueLabel,
      avatar: (profile?.name || persona.name).split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase(),
      points: 0,
      xp: 0,
      xpNext: 1000,
      rank: null,
      badges: 0,
      tier: 'New joiner',
      nextTier: 'Mindful',
    };
  }, [isNewUser, persona, profile]);

  // push notification demo trigger
  const triggerPush = () => {
    setShowPush(true);
    setTimeout(() => setShowPush(false), 5000);
  };

  // tweaks wiring
  React.useEffect(() => {
    const handler = (e) => {
      if (e.data?.type === '__activate_edit_mode') setEditMode(true);
      if (e.data?.type === '__deactivate_edit_mode') setEditMode(false);
    };
    window.addEventListener('message', handler);
    window.parent.postMessage({ type: '__edit_mode_available' }, '*');
    return () => window.removeEventListener('message', handler);
  }, []);

  const toggleSave = (id) => setSavedIds(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);

  const onNav = (key) => {
    if (key === 'lesson') { setLesson({ show: true, stage: 'playing' }); return; }
    setTab(key);
    update({ tab: key });
  };

  return (
    <div style={{
      width: '100%', minHeight: '100vh', background: '#E9E6DE',
      fontFamily: PANEL_FONT,
    }}>
      <div style={{
        display: 'flex', justifyContent: 'center', alignItems: 'flex-start',
        gap: 40, padding: '40px 40px 60px', maxWidth: 1400, margin: '0 auto',
      }}>
        {/* left: pitch rationale */}
        {state.showPitch && (
          <div style={{ flex: '0 0 460px', paddingTop: 20, fontFamily: PANEL_FONT }}>
            <img src="assets/modon-logo-dark.png" alt="Modon" style={{ height: 40, display: 'block', marginLeft: -4, marginBottom: 6 }}/>
            <div style={{
              fontSize: 11, letterSpacing: 3, textTransform: 'uppercase',
              color: '#4F6B5B', fontWeight: 700, marginBottom: 20,
            }}>CX Academy · Prototype</div>
            <div style={{
              fontSize: 38, fontWeight: 500, color: '#1E2A23',
              letterSpacing: -1, lineHeight: 1.08, marginBottom: 16,
            }}>
              Authentically Modon, in every frontline moment.
            </div>
            <div style={{ fontSize: 15, lineHeight: 1.6, color: '#3a443d', marginBottom: 24 }}>
              The Authentically Modon CX Academy turns the Modon Code into daily habits. One app for frontliners,
              back office and leadership, across every destination: learn it, hear about it, earn for it, be recognised for it.
            </div>

            {/* Modon Code */}
            <div style={{ marginBottom: 24, padding: '14px 16px', background: '#2C4536', borderRadius: 14, color: '#fff' }}>
              <div style={{ fontSize: 10.5, letterSpacing: 2, fontWeight: 700, opacity: 0.7, marginBottom: 10 }}>THE MODON CODE</div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                {[['M','Mindful'],['O','Open'],['D','Dependable'],['O','Owned'],['N','Nurturing']].map(([l, w], i) => (
                  <div key={i} style={{ textAlign: 'center', flex: 1 }}>
                    <div style={{ fontSize: 26, fontWeight: 600, letterSpacing: 1 }}>{l}</div>
                    <div style={{ fontSize: 10.5, opacity: 0.8 }}>{w}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* pillars */}
            <div style={{
              fontSize: 11, letterSpacing: 2, textTransform: 'uppercase',
              color: '#667068', fontWeight: 600, marginBottom: 10,
            }}>Four pillars</div>
            <div style={{ marginBottom: 24 }}>
              {[
                { p: 'Learn', d: 'The Modon Code, Modon Roots and role essentials, assigned by your role category and level.' },
                { p: 'Communicate', d: 'Priority alerts, the daily MODON Minute and the weekly Authentically Modon moment.' },
                { p: 'Incentivise', d: 'Points for learning and kept promises, spent across Modon destinations and everyday perks.' },
                { p: 'Recognise', d: 'Spotted cards, a badge for every letter of MODON, venue leaderboards and quarterly awards.' },
              ].map((x, i) => (
                <div key={i} style={{
                  padding: '13px 0',
                  borderTop: i === 0 ? '1px solid rgba(30,42,35,0.14)' : 'none',
                  borderBottom: '1px solid rgba(30,42,35,0.14)',
                  display: 'flex', gap: 14,
                }}>
                  <div style={{ width: 32, fontSize: 18, color: '#4F6B5B', fontWeight: 600 }}>0{i + 1}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 15, fontWeight: 600, color: '#1E2A23', marginBottom: 3 }}>{x.p}</div>
                    <div style={{ fontSize: 13, color: '#566058', lineHeight: 1.5 }}>{x.d}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* demo actions */}
            <div style={{
              fontSize: 11, letterSpacing: 2, textTransform: 'uppercase',
              color: '#667068', fontWeight: 600, marginBottom: 10,
            }}>Try it live</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 22 }}>
              {[
                { label: '1. Register', fn: () => {
                    try { localStorage.removeItem('modon_onboarded'); localStorage.removeItem('modon_profile'); } catch {}
                    setOnboarded(false); setProfile(null); setIsNewUser(true);
                } },
                { label: '2. Learn', fn: () => { setIsNewUser(false); setTab('learn'); } },
                { label: '3. Earn points', fn: () => { setIsNewUser(false); setLesson({ show: true, stage: 'playing' }); } },
                { label: '4. Stay updated', fn: () => { setTab('feed'); } },
                { label: '5. Redeem', fn: () => { setIsNewUser(false); setCoupon(COUPONS[0]); } },
                { label: '6. Recognise', fn: () => { setIsNewUser(false); setTab('recognition'); } },
                { label: 'Simulate push', fn: triggerPush },
                { label: 'Onboarding tour', fn: () => { setShowTourOnly(true); } },
              ].map(b => (
                <button key={b.label} onClick={b.fn} style={{
                  padding: '9px 14px', borderRadius: 99,
                  border: '1px solid rgba(30,42,35,0.18)',
                  background: '#fff', color: '#1E2A23',
                  fontSize: 12.5, fontWeight: 600, cursor: 'pointer',
                  fontFamily: PANEL_FONT,
                }}>{b.label}</button>
              ))}
            </div>

            <div style={{
              padding: '14px 16px', borderRadius: 14, background: 'rgba(44,69,54,0.07)',
              border: '1px solid rgba(44,69,54,0.2)', fontSize: 12.5, color: '#2f3a33', lineHeight: 1.55,
            }}>
              <b style={{ color: '#2C4536' }}>Role decides the training.</b> The register flow follows
              Modon&rsquo;s own workbook: 4 areas, 17 role categories, 74 roles and 5 role levels.
              Shown here as Leila, Guest Relations at Dune & Palm Hotel. People, points and rewards are illustrative.
            </div>
          </div>
        )}

        {/* right: device */}
        <div style={{ flex: '0 0 402px', position: 'sticky', top: 40 }}>
          <div style={{ position: 'relative' }}>
            <IOSDevice width={402} height={874} dark={theme.statusDark}>
              <div style={{
                height: '100%', background: theme.appBg, overflow: 'hidden',
                position: 'relative', display: 'flex', flexDirection: 'column',
              }}>
                {showTourOnly ? (
                  <div style={{ flex: 1, overflow: 'hidden', position: 'relative' }}>
                    <AppTourSlides theme={theme} profile={profile || persona} onDone={() => {
                      setShowTourOnly(false);
                      setTab('home'); update({ tab: 'home' });
                    }}/>
                  </div>
                ) : !onboarded ? (
                  <div style={{ flex: 1, overflow: 'hidden', position: 'relative' }}>
                    <OnboardingFlow theme={theme} onComplete={(p) => {
                      setProfile(p); setOnboarded(true); setIsNewUser(true);
                      try {
                        localStorage.setItem('modon_onboarded', '1');
                        localStorage.setItem('modon_profile', JSON.stringify(p));
                      } catch {}
                      setTab('home'); update({ tab: 'home' });
                    }}/>
                  </div>
                ) : (
                <>
                <div style={{ flex: 1, overflow: 'auto', position: 'relative' }}>
                  {tab === 'home' && <HomeScreen theme={theme} persona={effectivePersona} onNav={onNav} isNewUser={isNewUser}/>}
                  {tab === 'feed' && (
                    <>
                      <FeedHeader theme={theme} persona={effectivePersona} filter={filter} setFilter={setFilter} unseen={3}/>
                      <FeedList theme={theme} persona={effectivePersona} filter={filter} savedIds={savedIds} toggleSave={toggleSave} onNav={onNav}/>
                    </>
                  )}
                  {tab === 'learn' && <LearningScreen theme={theme} persona={effectivePersona} onOpenLesson={() => setLesson({ show: true, stage: 'playing' })} isNewUser={isNewUser}/>}
                  {tab === 'recognition' && <RecognitionScreen theme={theme} persona={effectivePersona} onNav={onNav} isNewUser={isNewUser}/>}
                  {tab === 'rewards' && <IncentivesScreen theme={theme} persona={effectivePersona} onRedeem={c => setCoupon(c)} isNewUser={isNewUser}/>}
                </div>

                <TabBar theme={theme} active={tab} setActive={setTab}/>

                {/* overlays (inside device) */}
                <PushToast theme={theme} show={showPush}
                           onTap={() => { setShowPush(false); setShowAnnouncement(true); }}
                           onClose={() => setShowPush(false)}/>
                <LessonModal theme={theme}
                             show={lesson.show} stage={lesson.stage}
                             onStageChange={(s) => setLesson(l => ({...l, stage: s}))}
                             onClose={() => setLesson({ show: false, stage: 'playing' })}/>
                <CouponRedeemModal theme={theme} show={!!coupon} coupon={coupon} onClose={() => setCoupon(null)}/>
                <AnnouncementDetail theme={theme} show={showAnnouncement} onClose={() => setShowAnnouncement(false)}/>
                </>
                )}
              </div>
            </IOSDevice>
          </div>

          {/* caption under device */}
          <div style={{
            marginTop: 14, textAlign: 'center',
            fontSize: 11, color: '#6b635a', letterSpacing: 2, textTransform: 'uppercase',
            fontFamily: '-apple-system, system-ui',
          }}>
            {effectivePersona.role} · {effectivePersona.venue} · {theme.label} theme
          </div>
        </div>
      </div>

      {/* TWEAKS PANEL */}
      {editMode && (
        <div style={{
          position: 'fixed', bottom: 20, right: 20, width: 300, zIndex: 1000,
          background: '#fff', borderRadius: 18,
          boxShadow: '0 20px 60px rgba(0,0,0,0.22), 0 0 0 1px rgba(0,0,0,0.06)',
          overflow: 'hidden', fontFamily: '-apple-system, system-ui',
        }}>
          <div style={{
            padding: '14px 16px', borderBottom: '1px solid rgba(0,0,0,0.06)',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          }}>
            <div style={{ fontSize: 14, fontWeight: 600 }}>Tweaks</div>
            <button onClick={() => setEditMode(false)} style={{
              background: 'none', border: 'none', fontSize: 18, color: '#666', cursor: 'pointer',
            }}>×</button>
          </div>
          <div style={{ padding: '14px 16px' }}>
            <div style={{ fontSize: 11, letterSpacing: 1, textTransform: 'uppercase', color: '#888', marginBottom: 8, fontWeight: 600 }}>
              Visual direction
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6, marginBottom: 16 }}>
              {Object.values(THEMES).map(t => (
                <button key={t.id} onClick={() => update({ theme: t.id })} style={{
                  padding: '8px 4px', borderRadius: 10,
                  border: state.theme === t.id ? `2px solid ${t.accent}` : '1px solid #e6e6e6',
                  background: state.theme === t.id ? '#fafafa' : '#fff',
                  cursor: 'pointer', textAlign: 'center',
                }}>
                  <div style={{
                    display: 'flex', justifyContent: 'center', gap: 2, marginBottom: 6,
                  }}>
                    <div style={{ width: 14, height: 14, borderRadius: 7, background: t.accent }}/>
                    <div style={{ width: 14, height: 14, borderRadius: 7, background: t.accent2 }}/>
                    <div style={{ width: 14, height: 14, borderRadius: 7, background: t.appBg, border: '1px solid #eee' }}/>
                  </div>
                  <div style={{ fontSize: 11, fontWeight: 600 }}>{t.label}</div>
                </button>
              ))}
            </div>

            <div style={{ fontSize: 11, letterSpacing: 1, textTransform: 'uppercase', color: '#888', marginBottom: 8, fontWeight: 600 }}>
              Persona
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginBottom: 16 }}>
              {Object.values(PERSONAS).map(p => (
                <button key={p.id} onClick={() => update({ persona: p.id })} style={{
                  padding: '9px 12px', borderRadius: 10, textAlign: 'left',
                  border: state.persona === p.id ? '2px solid #3451b2' : '1px solid #e6e6e6',
                  background: state.persona === p.id ? '#f4f6fc' : '#fff', cursor: 'pointer',
                }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{p.name}</div>
                  <div style={{ fontSize: 11, color: '#888' }}>{p.role} · {p.venue}</div>
                </button>
              ))}
            </div>

            <div style={{ fontSize: 11, letterSpacing: 1, textTransform: 'uppercase', color: '#888', marginBottom: 8, fontWeight: 600 }}>
              Layout
            </div>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, cursor: 'pointer' }}>
              <input type="checkbox" checked={state.showPitch} onChange={e => update({ showPitch: e.target.checked })}/>
              Show pitch panel
            </label>
          </div>
        </div>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<AppRoot/>);
