// theme.jsx — visual direction variants

const THEMES = {
  modon: {
    id: 'modon',
    label: 'Authentically Modon',
    desc: 'Modon CX Academy: deep green, stone and sand',
    appBg: '#F6F4EF',        // deck cream
    surface: '#FFFFFF',
    surfaceAlt: '#EFECE4',
    ink: '#1E2A23',
    inkMuted: '#667068',
    accent: '#2C4536',       // Modon deep green (primary)
    accent2: '#4F6B5B',      // sage
    accent3: '#8C6A3F',      // sand / earth
    accent4: '#B5452F',      // terracotta (alerts only)
    hairline: 'rgba(30,42,35,0.10)',
    chipBg: '#E7E3D8',
    chipInk: '#1E2A23',
    priority: '#B5452F',
    statusDark: false,
    headerFont: '"IBM Plex Sans", -apple-system, system-ui, sans-serif',
    bodyFont: '"IBM Plex Sans", -apple-system, system-ui, sans-serif',
    navIconBg: 'rgba(44,69,54,0.09)',
    showMosaic: true,
  },
};

// ─── tiny icon set (stroke) ───────────────────────────────────
const Icon = ({ name, size = 20, color = 'currentColor', strokeWidth = 1.8 }) => {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: color, strokeWidth, strokeLinecap: 'round', strokeLinejoin: 'round' };
  switch (name) {
    case 'home': return <svg {...common}><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/></svg>;
    case 'feed': return <svg {...common}><rect x="3" y="4" width="18" height="5" rx="1"/><rect x="3" y="11" width="18" height="9" rx="1"/></svg>;
    case 'learn': return <svg {...common}><path d="M3 6l9-3 9 3-9 3-9-3z"/><path d="M6 8v5c0 1.5 3 3 6 3s6-1.5 6-3V8"/></svg>;
    case 'trophy': return <svg {...common}><path d="M7 4h10v5a5 5 0 01-10 0V4z"/><path d="M7 6H4v2a3 3 0 003 3M17 6h3v2a3 3 0 01-3 3"/><path d="M9 18h6M12 14v4"/></svg>;
    case 'wallet': return <svg {...common}><rect x="3" y="6" width="18" height="13" rx="2"/><path d="M16 13h2"/><path d="M3 10h18"/></svg>;
    case 'bell': return <svg {...common}><path d="M6 9a6 6 0 1112 0c0 4 2 5 2 5H4s2-1 2-5z"/><path d="M10 19a2 2 0 004 0"/></svg>;
    case 'search': return <svg {...common}><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35"/></svg>;
    case 'bookmark': return <svg {...common}><path d="M6 3h12v18l-6-4-6 4V3z"/></svg>;
    case 'bookmark-fill': return <svg {...{...common, fill: color}}><path d="M6 3h12v18l-6-4-6 4V3z"/></svg>;
    case 'play': return <svg {...{...common, fill: color}}><path d="M7 4l13 8-13 8V4z"/></svg>;
    case 'check': return <svg {...common}><path d="M4 12l5 5L20 6"/></svg>;
    case 'chevron-right': return <svg {...common}><path d="M9 6l6 6-6 6"/></svg>;
    case 'chevron-up': return <svg {...common}><path d="M6 15l6-6 6 6"/></svg>;
    case 'qr': return <svg {...common}><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM20 14v3M14 20h3M20 20v1"/></svg>;
    case 'flame': return <svg {...common}><path d="M12 3s4 4 4 8a4 4 0 01-8 0c0-1 .5-2 1-3 .5 2 2 2 2 2s-2-3 1-7z"/></svg>;
    case 'sparkle': return <svg {...common}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/></svg>;
    case 'megaphone': return <svg {...common}><path d="M3 11v2a1 1 0 001 1h2l8 5V5L6 10H4a1 1 0 00-1 1z"/><path d="M18 8a5 5 0 010 8"/></svg>;
    case 'alert': return <svg {...common}><path d="M12 3l10 18H2L12 3z"/><path d="M12 10v4M12 18v.01"/></svg>;
    case 'medal': return <svg {...common}><circle cx="12" cy="15" r="5"/><path d="M8 3h8l-3 7h-2L8 3z"/></svg>;
    case 'user': return <svg {...common}><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>;
    case 'dot-h': return <svg {...common}><circle cx="5" cy="12" r="1.5" fill={color}/><circle cx="12" cy="12" r="1.5" fill={color}/><circle cx="19" cy="12" r="1.5" fill={color}/></svg>;
    case 'heart': return <svg {...common}><path d="M12 20s-7-4.5-7-10a4 4 0 017-2 4 4 0 017 2c0 5.5-7 10-7 10z"/></svg>;
    case 'comment': return <svg {...common}><path d="M4 5h16v11H9l-5 4V5z"/></svg>;
    case 'pin': return <svg {...common}><path d="M12 2v8M8 10h8l-2 4H10l-2-4zM12 14v8"/></svg>;
    case 'globe': return <svg {...common}><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a13 13 0 010 18M12 3a13 13 0 000 18"/></svg>;
    case 'arrow-up': return <svg {...common}><path d="M12 19V5M6 11l6-6 6 6"/></svg>;
    default: return null;
  }
};

// ─── stripe placeholder (stand-in for imagery) ────────────────
const StripePlaceholder = ({ label, tone = 'warm', height = 140, theme }) => {
  const palettes = {
    warm: ['#C9A24B', '#B8894B', '#8A6B3A', '#6B4F2A'],
    cool: ['#0B6E6E', '#145a5a', '#1f4a52', '#2a3a44'],
    sand: ['#E4D4B8', '#D6C29A', '#C2A87C', '#A68B5C'],
    dusk: ['#4A6B8A', '#3E5770', '#2E3F52', '#1F2B38'],
    night: ['#22262C', '#1B1F24', '#14171B', '#0E1013'],
  };
  const p = palettes[tone] || palettes.warm;
  return (
    <div style={{
      height, width: '100%', position: 'relative', overflow: 'hidden',
      background: `linear-gradient(180deg, ${p[0]} 0%, ${p[1]} 35%, ${p[2]} 70%, ${p[3]} 100%)`,
    }}>
      {/* subtle diagonal stripes */}
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.12,
        backgroundImage: 'repeating-linear-gradient(135deg, rgba(255,255,255,0.5) 0 1px, transparent 1px 14px)',
      }}/>
      {label && (
        <div style={{
          position: 'absolute', left: 14, bottom: 12,
          fontFamily: 'ui-monospace, "SF Mono", Menlo, monospace',
          fontSize: 10, letterSpacing: 1, textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.75)',
          background: 'rgba(0,0,0,0.25)', padding: '3px 7px', borderRadius: 3,
          backdropFilter: 'blur(4px)',
        }}>{label}</div>
      )}
    </div>
  );
};

// ─── avatar (initials, themed) ────────────────────────────────
const Avatar = ({ initials, size = 36, theme, tone }) => {
  const bg = tone === 'accent' ? theme.accent : tone === 'accent2' ? theme.accent2 : theme.chipBg;
  const fg = tone === 'accent' || tone === 'accent2' ? '#fff' : theme.ink;
  return (
    <div style={{
      width: size, height: size, borderRadius: size/2,
      background: bg, color: fg,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontWeight: 600, fontSize: size * 0.38, letterSpacing: 0.3,
      flexShrink: 0, fontFamily: theme.bodyFont,
    }}>{initials}</div>
  );
};

// ─── pillar chip ─────────────────────────────────────────────
const PILLAR_META = {
  comms:        { label: 'Communicate',  short: 'Communicate', icon: 'megaphone' },
  learning:     { label: 'Learn',         short: 'Learn', icon: 'learn' },
  recognition:  { label: 'Recognise',     short: 'Recognise',  icon: 'medal' },
  incentives:   { label: 'Incentivise',   short: 'Incentivise', icon: 'wallet' },
};

const PillarChip = ({ pillar, theme, priority, active }) => {
  const meta = PILLAR_META[pillar];
  if (!meta) return null;
  const bg = priority ? theme.priority : active ? theme.accent : theme.chipBg;
  const fg = priority || active ? '#fff' : theme.chipInk;
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      height: 22, padding: '0 9px', borderRadius: 11,
      background: bg, color: fg,
      fontSize: 11, fontWeight: 600, letterSpacing: 0.2,
      textTransform: 'uppercase', fontFamily: theme.bodyFont,
    }}>
      <Icon name={meta.icon} size={11} color={fg} strokeWidth={2}/>
      <span>{meta.short}</span>
    </div>
  );
};

// ─── Modon mark: the ring-and-dot from the wordmark's "Ö", used as a watermark ───
const ModonMark = ({ size = 120, opacity = 1, color = '#fff' }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ opacity }}>
    <path d="M 30 58 A 24 24 0 1 0 70 58" fill="none" stroke={color} strokeWidth="9" strokeLinecap="round"/>
    <circle cx="50" cy="26" r="7" fill={color}/>
  </svg>
);

// ─── image with SVG scene / URL / placeholder cascade ─────────
const FeedImage = ({ src, scene, label, tone = 'warm', height = 180, theme, overlay = true }) => {
  const [err, setErr] = React.useState(false);
  // 1. SVG illustration (always works, on-brand)
  if (scene) {
    return (
      <div style={{ position: 'relative', width: '100%', height, overflow: 'hidden' }}>
        <AbuDhabiScene variant={scene} height={height}/>
        {overlay && (
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(180deg, rgba(0,0,0,0) 60%, rgba(0,0,0,0.4) 100%)',
          }}/>
        )}
        {label && (
          <div style={{
            position: 'absolute', left: 12, bottom: 10,
            fontFamily: 'ui-monospace, "SF Mono", Menlo, monospace',
            fontSize: 10, letterSpacing: 1.2, textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.95)', fontWeight: 700,
            textShadow: '0 1px 2px rgba(0,0,0,0.5)',
          }}>{label}</div>
        )}
      </div>
    );
  }
  // 2. URL image with fallback
  if (err || !src) return <StripePlaceholder label={label} tone={tone} height={height} theme={theme}/>;
  return (
    <div style={{ position: 'relative', width: '100%', height, overflow: 'hidden', background: '#222' }}>
      <img src={src} alt={label || ''} onError={() => setErr(true)}
        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}/>
      {overlay && (
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(180deg, rgba(0,0,0,0) 50%, rgba(0,0,0,0.45) 100%)',
        }}/>
      )}
      {label && (
        <div style={{
          position: 'absolute', left: 12, bottom: 10,
          fontFamily: 'ui-monospace, "SF Mono", Menlo, monospace',
          fontSize: 10, letterSpacing: 1.2, textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.95)', fontWeight: 600,
        }}>{label}</div>
      )}
    </div>
  );
};

// ─── scene shim: photography from the deck, or a quiet green pattern ───
// Keeps the old <AbuDhabiScene variant height/> call sites working.
const AbuDhabiScene = ({ variant, height = 200, tint }) => {
  const photo = (IMG && IMG[variant]) || null;
  if (photo) {
    return (
      <div style={{ width: '100%', height, overflow: 'hidden', background: '#2C4536' }}>
        <img src={photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}/>
      </div>
    );
  }
  return (
    <div style={{
      width: '100%', height, position: 'relative', overflow: 'hidden',
      background: tint ? `linear-gradient(160deg, ${tint} 0%, ${tint}cc 100%)` : 'linear-gradient(160deg, #2C4536 0%, #4F6B5B 100%)',
    }}>
      <div style={{ position: 'absolute', right: -20, bottom: -30, opacity: 0.16 }}>
        <ModonMark size={height * 1.3}/>
      </div>
    </div>
  );
};

Object.assign(window, { THEMES, Icon, StripePlaceholder, FeedImage, AbuDhabiScene, Avatar, PillarChip, PILLAR_META, ModonMark });
