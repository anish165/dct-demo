// onboarding.jsx — register flow: area → asset → role category → role → identity → tour
// Mirrors Modon's role workbook: training is assigned by role category + role level.
// Data comes from taxonomy.jsx (generated from Modon_Role_Categorisation_CX_Academy_V10.xlsx).

const AREAS = [
  { id: 'Hospitality',          label: 'Hospitality',          sub: 'Hotels, resorts and F&B',                scene: 'desert' },
  { id: 'Communities',          label: 'Communities',          sub: 'Districts, retail, sports and leisure',  scene: 'overwater' },
  { id: 'Real Estate',          label: 'Real Estate',          sub: 'Sales, handover and tenant relations',   scene: 'olympia' },
  { id: 'Events & Exhibitions', label: 'Events & Exhibitions', sub: 'ADNEC and event venues',                 scene: 'capital' },
];

const monogramOf = (label) => label.replace(/\(.*?\)/g, '').trim().split(/\s+/).filter(w => /^[A-Za-z0-9]/.test(w)).map(w => w[0]).join('').slice(0, 2).toUpperCase();
const shortRole = (role) => {
  const parts = role.split(' / ').map(p => p.trim());
  return parts.slice(0, 3).join(' / ') + (parts.length > 3 ? ` +${parts.length - 3} more` : '');
};
const rolesForArea = (area) => MODON_ROLES.filter(r => r.areas.includes(area));
const categoriesForArea = (area) => [...new Set(rolesForArea(area).map(r => r.cat))];
const rolesForCategory = (area, cat) => rolesForArea(area).filter(r => r.cat === cat);

// ═══ shared UI bits ═══════════════════════════════════════════
function OnboardHeader({ theme, step, total, onBack, title, kicker }) {
  return (
    <div style={{
      position: 'sticky', top: 0, zIndex: 5, background: theme.appBg,
      padding: '54px 20px 6px',
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16,
      }}>
        {step > 1 ? (
          <button onClick={onBack} style={{
            width: 34, height: 34, borderRadius: 17, border: 'none',
            background: theme.surface, cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: `0 1px 2px ${theme.hairline}`,
          }}>
            <svg width="10" height="16" viewBox="0 0 10 16" fill="none">
              <path d="M8 2L2 8l6 6" stroke={theme.ink} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        ) : <div style={{ width: 34, height: 34 }}/>}
        <div style={{ flex: 1 }}/>
        <div style={{
          fontSize: 11, color: theme.inkMuted, letterSpacing: 1,
          fontWeight: 600, fontFamily: theme.bodyFont,
        }}>STEP {step} OF {total}</div>
      </div>
      {/* progress bars */}
      <div style={{ display: 'flex', gap: 4, marginBottom: 18 }}>
        {[...Array(total)].map((_, i) => (
          <div key={i} style={{
            flex: 1, height: 3, borderRadius: 2,
            background: i < step ? theme.accent : theme.chipBg,
            transition: 'all 0.3s',
          }}/>
        ))}
      </div>
      {kicker && (
        <div style={{
          fontSize: 12.5, letterSpacing: 0.2,
          color: theme.accent, fontWeight: 700, marginBottom: 6,
          fontFamily: theme.bodyFont,
        }}>{kicker}</div>
      )}
      <div style={{
        fontFamily: theme.headerFont, fontSize: 26, fontWeight: 600,
        color: theme.ink, letterSpacing: -0.5, lineHeight: 1.15,
        textWrap: 'pretty',
      }}>{title}</div>
    </div>
  );
}

function OptionCard({ theme, selected, onClick, illustration, monogram, label, sub }) {
  return (
    <button onClick={onClick} style={{
      width: '100%', padding: 0, borderRadius: 16,
      background: theme.surface,
      border: selected ? `2px solid ${theme.accent}` : `1px solid ${theme.hairline}`,
      boxShadow: selected
        ? `0 6px 20px ${theme.accent}33`
        : `0 1px 2px ${theme.hairline}`,
      cursor: 'pointer', textAlign: 'left',
      display: 'flex', alignItems: 'stretch', gap: 0,
      overflow: 'hidden',
      transition: 'all 0.2s',
    }}>
      {illustration && (
        <div style={{ width: 80, flexShrink: 0, overflow: 'hidden' }}>
          <AbuDhabiScene variant={illustration} height={80}/>
        </div>
      )}
      {monogram && (
        <div style={{
          width: 64, flexShrink: 0,
          background: `linear-gradient(135deg, ${theme.accent}, ${theme.accent2})`,
          color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: theme.headerFont, fontSize: 22, fontWeight: 600, letterSpacing: -0.5,
        }}>{monogram}</div>
      )}
      <div style={{
        flex: 1, padding: '12px 14px',
        display: 'flex', flexDirection: 'column', justifyContent: 'center', minWidth: 0,
      }}>
        <div style={{
          fontFamily: theme.headerFont, fontSize: 15.5, fontWeight: 600,
          color: theme.ink, letterSpacing: -0.2, marginBottom: 2,
        }}>{label}</div>
        <div style={{
          fontSize: 12, color: theme.inkMuted, lineHeight: 1.35,
          fontFamily: theme.bodyFont,
        }}>{sub}</div>
      </div>
      <div style={{
        width: 44, flexShrink: 0, display: 'flex',
        alignItems: 'center', justifyContent: 'center',
      }}>
        {selected ? (
          <div style={{
            width: 22, height: 22, borderRadius: 11, background: theme.accent,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Icon name="check" size={13} color="#fff" strokeWidth={3}/>
          </div>
        ) : (
          <div style={{
            width: 22, height: 22, borderRadius: 11,
            border: `1.5px solid ${theme.hairline}`,
          }}/>
        )}
      </div>
    </button>
  );
}

function PrimaryCta({ theme, label, disabled, onClick }) {
  return (
    <button onClick={onClick} disabled={disabled} style={{
      width: '100%', padding: '15px 16px', borderRadius: 14, border: 'none',
      background: disabled ? theme.chipBg : theme.accent,
      color: disabled ? theme.inkMuted : '#fff',
      fontSize: 15, fontWeight: 600, fontFamily: theme.bodyFont,
      cursor: disabled ? 'default' : 'pointer', letterSpacing: 0.1,
      boxShadow: disabled ? 'none' : `0 6px 18px ${theme.accent}44`,
      transition: 'all 0.2s',
    }}>{label}</button>
  );
}

// ═══ STEP 1 · area ════════════════════════════════════════════
function StepArea({ theme, value, setValue, onNext }) {
  return (
    <>
      <OnboardHeader theme={theme} step={1} total={5}
        kicker="CX Academy · Let's get you set up"
        title="Where do you work at Modon?"/>
      <div style={{ padding: '10px 20px 0', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {AREAS.map(a => (
          <OptionCard key={a.id} theme={theme}
            selected={value === a.id}
            onClick={() => setValue(a.id)}
            illustration={a.scene}
            label={a.label} sub={a.sub}/>
        ))}
      </div>
      <div style={{ padding: '20px 20px 72px' }}>
        <PrimaryCta theme={theme} label="Continue" disabled={!value} onClick={onNext}/>
      </div>
    </>
  );
}

// ═══ STEP 2 · asset ═══════════════════════════════════════════
function StepAsset({ theme, area, value, setValue, onNext, onBack }) {
  const options = MODON_ASSETS[area] || [];
  return (
    <>
      <OnboardHeader theme={theme} step={2} total={5} onBack={onBack}
        kicker={area}
        title="Select your asset"/>
      <div style={{ padding: '10px 20px 0', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {options.map(a => (
          <OptionCard key={a} theme={theme}
            selected={value === a}
            onClick={() => setValue(a)}
            monogram={monogramOf(a)}
            label={a}/>
        ))}
      </div>
      <div style={{ padding: '20px 20px 72px' }}>
        <PrimaryCta theme={theme} label="Continue" disabled={!value} onClick={onNext}/>
      </div>
    </>
  );
}

// ═══ STEP 3 · role category (decides your training) ═══════════
function StepCategory({ theme, area, value, setValue, onNext, onBack }) {
  const cats = categoriesForArea(area);
  return (
    <>
      <OnboardHeader theme={theme} step={3} total={5} onBack={onBack}
        kicker="Role category"
        title="What kind of work do you do?"/>
      <div style={{
        margin: '4px 20px 4px', fontSize: 12.5, color: theme.inkMuted,
        lineHeight: 1.5, fontFamily: theme.bodyFont,
      }}>
        Your category decides which trainings you get. If your job title isn&rsquo;t listed, pick the closest match.
      </div>
      <div style={{ padding: '10px 20px 0', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {cats.map(c => {
          const n = rolesForCategory(area, c).length;
          return (
            <OptionCard key={c} theme={theme}
              selected={value === c}
              onClick={() => setValue(c)}
              label={c} sub={`${n} role${n > 1 ? 's' : ''}`}/>
          );
        })}
      </div>
      <div style={{ padding: '20px 20px 72px' }}>
        <PrimaryCta theme={theme} label="Continue" disabled={!value} onClick={onNext}/>
      </div>
    </>
  );
}

// ═══ STEP 4 · role (carries the role level) ═══════════════════
function StepRole({ theme, area, category, value, setValue, onNext, onBack }) {
  const options = rolesForCategory(area, category);
  return (
    <>
      <OnboardHeader theme={theme} step={4} total={5} onBack={onBack}
        kicker={category}
        title="Select your role"/>
      <div style={{ padding: '10px 20px 0', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {options.map(r => (
          <OptionCard key={r.role} theme={theme}
            selected={value === r.role}
            onClick={() => setValue(r.role)}
            label={shortRole(r.role)}
            sub={`${r.level} · ${r.desc.length > 74 ? r.desc.slice(0, 72).trim() + '…' : r.desc}`}/>
        ))}
      </div>
      <div style={{ padding: '20px 20px 72px' }}>
        <PrimaryCta theme={theme} label="Continue" disabled={!value} onClick={onNext}/>
      </div>
    </>
  );
}

// ═══ STEP 5 · identity ════════════════════════════════════════
function StepIdentity({ theme, form: formProp, setForm, onNext, onBack }) {
  const [localForm, setLocalForm] = React.useState(formProp || { name: '', mobile: '', email: '' });
  const form = localForm;
  const update = (patch) => { const n = {...localForm, ...patch}; setLocalForm(n); setForm(n); };
  const valid = form.name.trim().length > 0 && form.mobile.replace(/\D/g,'').length >= 8 && /@/.test(form.email);
  const fieldStyle = {
    width: '100%', padding: '13px 14px', borderRadius: 12,
    border: `1.5px solid ${theme.hairline}`, background: theme.surface,
    fontSize: 15, color: theme.ink, fontFamily: theme.bodyFont,
    outline: 'none', boxSizing: 'border-box',
    transition: 'border-color 0.2s',
  };
  const labelStyle = {
    fontSize: 11, letterSpacing: 0.8, color: theme.inkMuted,
    fontWeight: 600, fontFamily: theme.bodyFont, marginBottom: 6,
    textTransform: 'uppercase',
  };

  return (
    <>
      <OnboardHeader theme={theme} step={5} total={5} onBack={onBack}
        kicker="Almost there"
        title="Tell us who you are."/>

      {/* Single sign-on — fastest route for in-house staff */}
      <div style={{ padding: '10px 20px 0' }}>
        <button onClick={() => onNext()} style={{
          width: '100%', padding: '14px 16px', borderRadius: 14, border: 'none',
          background: theme.ink, color: '#fff',
          fontSize: 15, fontWeight: 600, fontFamily: theme.bodyFont, cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
        }}>
          <ModonMark size={20}/>
          Continue with Modon sign-in
        </button>
        <div style={{
          fontSize: 11.5, color: theme.inkMuted, textAlign: 'center',
          marginTop: 8, fontFamily: theme.bodyFont,
        }}>
          Fastest route for Modon team members.
        </div>
      </div>

      <div style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '22px 20px 14px',
      }}>
        <div style={{ flex: 1, height: 1, background: theme.hairline }}/>
        <div style={{ fontSize: 11, color: theme.inkMuted, letterSpacing: 1, fontFamily: theme.bodyFont, fontWeight: 600 }}>OR PARTNER STAFF</div>
        <div style={{ flex: 1, height: 1, background: theme.hairline }}/>
      </div>

      <div style={{ padding: '0 20px 0', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div>
          <div style={labelStyle}>Full name</div>
          <input type="text" value={form.name}
            onChange={e => update({ name: e.target.value })}
            placeholder="Leila Haddad" style={fieldStyle}/>
        </div>
        <div>
          <div style={labelStyle}>Mobile number</div>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 8,
            padding: '0 14px', borderRadius: 12,
            border: `1.5px solid ${theme.hairline}`, background: theme.surface,
          }}>
            <div style={{
              fontSize: 15, color: theme.ink, fontFamily: theme.bodyFont,
              fontWeight: 500, paddingRight: 8, borderRight: `1px solid ${theme.hairline}`,
            }}>+971</div>
            <input type="tel" value={form.mobile}
              onChange={e => update({ mobile: e.target.value.replace(/\D/g,'') })}
              placeholder="50 123 4567"
              style={{
                flex: 1, padding: '13px 0', border: 'none', background: 'transparent',
                fontSize: 15, color: theme.ink, fontFamily: theme.bodyFont, outline: 'none',
              }}/>
          </div>
        </div>
        <div>
          <div style={labelStyle}>Work email</div>
          <input type="email" value={form.email}
            onChange={e => update({ email: e.target.value })}
            placeholder="you@company.com" style={fieldStyle}/>
        </div>
      </div>

      <div style={{ padding: '24px 20px 10px' }}>
        <PrimaryCta theme={theme} label="Create my profile" disabled={!valid} onClick={onNext}/>
      </div>
      <div style={{
        padding: '0 20px 30px', fontSize: 11, color: theme.inkMuted,
        textAlign: 'center', lineHeight: 1.5, fontFamily: theme.bodyFont,
      }}>
        By continuing, you agree to the <u>Modon CX Academy</u> terms and privacy policy.
      </div>
    </>
  );
}

// ═══ POST-SIGNUP APP TOUR (5 slides) ═════════════════════════

const TOUR_SLIDES = [
  {
    id: 'welcome',
    kicker: 'Welcome to the CX Academy',
    title: 'Welcome to Authentically Modon.',
    body: 'Your learning, updates, rewards and recognition are now set up for your role and your destination.',
    scene: 'villa',
    cta: 'Show me around',
  },
  {
    id: 'learn',
    kicker: '01 · Learn',
    title: 'Grow a little every day.',
    body: 'The Modon Code, local culture and the skills for your role. Two-to-three minute lessons you can watch between guests. Earn points for every unit.',
    iconName: 'learn',
    scene: null,
    cta: 'Next',
  },
  {
    id: 'feed',
    kicker: '02 · Communicate',
    title: 'Know before your guests ask.',
    body: 'Priority alerts, the daily MODON Minute and the weekly Authentically Modon moment land straight on your Home screen.',
    scene: 'skyline',
    cta: 'Next',
  },
  {
    id: 'rewards',
    kicker: '03 · Incentivise',
    title: 'Earn as you serve.',
    body: 'Points stack up every time you learn, keep a promise or get recognised. Spend them across Modon destinations and everyday perks.',
    iconName: 'wallet',
    scene: null,
    cta: 'Next',
  },
  {
    id: 'recognition',
    kicker: '04 · Recognise',
    title: 'Every effort noticed.',
    body: 'Spotted cards from colleagues, a badge for each letter of MODON, and peer-nominated awards every quarter.',
    iconName: 'medal',
    scene: null,
    cta: "Let's go",
  },
];

function AppTourSlides({ theme, profile, onDone }) {
  const [idx, setIdx] = React.useState(0);
  const slide = TOUR_SLIDES[idx];
  const isLast = idx === TOUR_SLIDES.length - 1;

  return (
    <div style={{
      height: '100%', background: theme.appBg,
      display: 'flex', flexDirection: 'column', overflow: 'hidden',
      position: 'relative',
    }}>
      {/* hero */}
      <div style={{ position: 'relative', overflow: 'hidden', flexShrink: 0 }}>
        {slide.scene ? (
          <AbuDhabiScene variant={slide.scene} height={240}/>
        ) : (
          <div style={{
            height: 240,
            background: `linear-gradient(135deg, ${theme.accent} 0%, ${theme.accent2} 100%)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            {slide.iconName && (
              <div style={{
                width: 112, height: 112, borderRadius: 56,
                border: '1.5px solid rgba(255,255,255,0.45)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                animation: 'pop 0.5s cubic-bezier(0.34,1.56,0.64,1)',
              }}>
                <Icon name={slide.iconName} size={54} color="#fff" strokeWidth={1.4}/>
              </div>
            )}
            <div style={{ position: 'absolute', right: -10, bottom: -10, opacity: 0.16 }}>
              <ModonMark size={120}/>
            </div>
          </div>
        )}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: 60,
          background: `linear-gradient(transparent, ${theme.appBg})`,
        }}/>
      </div>

      {/* content */}
      <div style={{ flex: 1, padding: '8px 28px 0', overflow: 'auto' }}>
        <div style={{
          fontSize: 13, fontWeight: 600, letterSpacing: 0.1,
          color: theme.accent2, fontFamily: theme.bodyFont,
          marginBottom: 10,
        }}>{slide.kicker}</div>

        <div style={{
          fontFamily: theme.headerFont, fontSize: 28, fontWeight: 600,
          color: theme.ink, letterSpacing: -0.8, lineHeight: 1.1,
          marginBottom: 14, textWrap: 'pretty',
        }}>{slide.title}</div>

        <div style={{
          fontSize: 15, color: theme.inkMuted, lineHeight: 1.6,
          fontFamily: theme.bodyFont, textWrap: 'pretty',
        }}>{slide.body}</div>

        {/* assigned path on the first slide */}
        {slide.id === 'welcome' && profile?.name && (
          <div style={{
            marginTop: 18, padding: '14px 16px', borderRadius: 14,
            background: theme.surface, border: `1px solid ${theme.hairline}`,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: profile.category ? 12 : 0 }}>
              <div style={{
                width: 40, height: 40, borderRadius: 20,
                background: theme.accent,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#fff', fontFamily: theme.headerFont, fontWeight: 600, fontSize: 16,
              }}>{profile.name.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase()}</div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: theme.ink, fontFamily: theme.bodyFont }}>
                  Welcome, {profile.name.split(' ')[0]}
                </div>
                <div style={{ fontSize: 12, color: theme.inkMuted, fontFamily: theme.bodyFont }}>
                  {profile.assetLabel || 'Modon'}{profile.area ? ` · ${profile.area}` : ''}
                </div>
              </div>
            </div>
            {profile.category && (
              <div style={{ borderTop: `1px solid ${theme.hairline}`, paddingTop: 10 }}>
                <div style={{
                  fontSize: 12, fontWeight: 600, letterSpacing: 0, color: theme.accent2,
                  fontFamily: theme.bodyFont, marginBottom: 4,
                }}>Your path · {profile.category}</div>
                <div style={{ fontSize: 12.5, color: theme.ink, lineHeight: 1.5, fontFamily: theme.bodyFont }}>
                  The Modon Code &middot; Modon Roots &middot; {profile.category} essentials
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* footer: dots + CTA */}
      <div style={{ padding: '20px 28px 36px', flexShrink: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 6, marginBottom: 20 }}>
          {TOUR_SLIDES.map((_, i) => (
            <div key={i} onClick={() => setIdx(i)} style={{
              height: 6, borderRadius: 3, cursor: 'pointer',
              background: i === idx ? theme.accent : theme.chipBg,
              width: i === idx ? 24 : 6,
              transition: 'all 0.3s',
            }}/>
          ))}
        </div>

        <button onClick={() => isLast ? onDone() : setIdx(i => i + 1)} style={{
          width: '100%', padding: '15px', borderRadius: 14, border: 'none',
          background: theme.accent, color: '#fff',
          fontSize: 15, fontWeight: 600, fontFamily: theme.bodyFont,
          cursor: 'pointer', letterSpacing: 0.1,
          boxShadow: `0 6px 20px ${theme.accent}44`,
        }}>{slide.cta}</button>

        {!isLast && (
          <button onClick={onDone} style={{
            width: '100%', padding: '10px', marginTop: 6,
            background: 'none', border: 'none', color: theme.inkMuted,
            fontSize: 13, fontFamily: theme.bodyFont, cursor: 'pointer',
          }}>Skip tour</button>
        )}
      </div>
    </div>
  );
}

// ═══ MAIN CONTAINER ═══════════════════════════════════════════
function OnboardingFlow({ theme, onComplete }) {
  const [step, setStep] = React.useState(1);
  const [area, setArea] = React.useState(null);
  const [asset, setAsset] = React.useState(null);
  const [category, setCategory] = React.useState(null);
  const [role, setRole] = React.useState(null);
  const [form, setForm] = React.useState({ name: '', mobile: '', email: '' });
  const [profile, setProfile] = React.useState(null);
  const [showTour, setShowTour] = React.useState(false);

  // reset downstream selections when upstream changes
  const pickArea = (a) => { setArea(a); setAsset(null); setCategory(null); setRole(null); };
  const pickCategory = (c) => { setCategory(c); setRole(null); };

  const scroller = React.useRef(null);
  React.useEffect(() => { if (scroller.current) scroller.current.scrollTop = 0; }, [step]);

  if (showTour) {
    return (
      <AppTourSlides theme={theme} profile={profile}
        onDone={() => onComplete(profile)}/>
    );
  }

  return (
    <div ref={scroller} style={{
      height: '100%', overflow: 'auto', background: theme.appBg,
      position: 'relative',
    }}>
      {step === 1 && <StepArea theme={theme} value={area} setValue={pickArea} onNext={() => setStep(2)}/>}
      {step === 2 && <StepAsset theme={theme} area={area} value={asset} setValue={setAsset} onNext={() => setStep(3)} onBack={() => setStep(1)}/>}
      {step === 3 && <StepCategory theme={theme} area={area} value={category} setValue={pickCategory} onNext={() => setStep(4)} onBack={() => setStep(2)}/>}
      {step === 4 && <StepRole theme={theme} area={area} category={category} value={role} setValue={setRole} onNext={() => setStep(5)} onBack={() => setStep(3)}/>}
      {step === 5 && (
        <StepIdentity theme={theme} form={form} setForm={setForm}
          onNext={() => {
            const r = MODON_ROLES.find(x => x.role === role && x.cat === category) || {};
            const p = {
              area, assetLabel: asset, category, roleLevel: r.level,
              roleLabel: role ? shortRole(role).split(' / ')[0] : undefined,
              ...form,
            };
            setProfile(p);
            setShowTour(true);
          }}
          onBack={() => setStep(4)}/>
      )}
    </div>
  );
}

Object.assign(window, { OnboardingFlow, AppTourSlides });
