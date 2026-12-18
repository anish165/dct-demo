// overlays.jsx — key moment overlays: push, lesson, coupon, announcement detail

// ═══ PUSH NOTIFICATION (appears at top of screen) ═══════════
function PushToast({ theme, show, onTap, onClose }) {
  if (!show) return null;
  return (
    <div onClick={onTap} style={{
      position: 'absolute', top: 60, left: 10, right: 10, zIndex: 200,
      background: 'rgba(255,255,255,0.92)',
      backdropFilter: 'blur(20px) saturate(180%)',
      WebkitBackdropFilter: 'blur(20px) saturate(180%)',
      borderRadius: 20, padding: '12px 14px',
      boxShadow: '0 12px 40px rgba(0,0,0,0.22), 0 0 0 0.5px rgba(0,0,0,0.05)',
      display: 'flex', alignItems: 'center', gap: 12,
      animation: 'pushIn 0.45s cubic-bezier(0.2, 0.8, 0.2, 1)',
      cursor: 'pointer',
    }}>
      <div style={{
        width: 38, height: 38, borderRadius: 9,
        background: theme.priority, color: '#fff',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
      }}><Icon name="alert" size={19} color="#fff"/></div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          display: 'flex', alignItems: 'baseline', gap: 6,
          fontSize: 12, color: 'rgba(0,0,0,0.6)', marginBottom: 2,
          fontFamily: '-apple-system, system-ui',
        }}>
          <span style={{ fontWeight: 600, color: '#000' }}>MODON CX ACADEMY</span>
          <span>now</span>
        </div>
        <div style={{
          fontSize: 14, fontWeight: 600, color: '#000', lineHeight: 1.25, marginBottom: 2,
          fontFamily: '-apple-system, system-ui',
        }}>Priority alert: Eid arrivals from 16:00</div>
        <div style={{
          fontSize: 13, color: 'rgba(0,0,0,0.75)', lineHeight: 1.3,
          fontFamily: '-apple-system, system-ui',
          overflow: 'hidden', textOverflow: 'ellipsis',
          display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical',
        }}>
          Front office briefing moves to 15:30. Answer yes to early check-ins, then confirm a time.
        </div>
      </div>
    </div>
  );
}

// ═══ LESSON MODAL — Weekly Modon Challenge scenario quiz → celebration ═══
// Spin-the-wheel outcomes: weighted, so small point wins are common and the big ones are rare.
const WHEEL = [
  { label: '+10', sub: 'points', pts: 10, w: 28 },
  { label: '+25', sub: 'points', pts: 25, w: 22 },
  { label: 'Coffee', sub: 'voucher', pts: 0, prize: 'a free coffee at Shoreline Beach Cafe', w: 10 },
  { label: '+15', sub: 'points', pts: 15, w: 20 },
  { label: '2x', sub: 'next lesson', pts: 0, prize: 'double points on your next lesson', w: 14 },
  { label: '+50', sub: 'points', pts: 50, w: 6 },
];
const SPIN_MS = 4200;

function RewardWheel({ theme, rot, win }) {
  const c = 120, r = 112, n = WHEEL.length, step = 360 / n;
  const pt = (deg, rad) => [c + rad * Math.sin(deg * Math.PI / 180), c - rad * Math.cos(deg * Math.PI / 180)];
  const fills = [theme.accent, theme.accent2, theme.accent3, theme.accent2, theme.accent, theme.accent3];
  return (
    <div style={{ position: 'relative', width: 240, height: 252, margin: '0 auto' }}>
      <div style={{
        position: 'absolute', left: '50%', top: 0, marginLeft: -11, zIndex: 2,
        width: 0, height: 0, borderLeft: '11px solid transparent', borderRight: '11px solid transparent',
        borderTop: `20px solid ${theme.ink}`,
      }}/>
      <div style={{
        position: 'absolute', top: 12, left: 0, width: 240, height: 240,
        transform: `rotate(${rot}deg)`,
        transition: rot ? `transform ${SPIN_MS}ms cubic-bezier(0.12, 0.7, 0.12, 1)` : 'none',
      }}>
        <svg width="240" height="240" viewBox="0 0 240 240">
          {WHEEL.map((seg, i) => {
            const [x1, y1] = pt(i * step - step / 2, r);
            const [x2, y2] = pt(i * step + step / 2, r);
            return (
              <g key={i}>
                <path d={`M${c},${c} L${x1},${y1} A${r},${r} 0 0 1 ${x2},${y2} Z`} fill={fills[i]} stroke="#fff" strokeWidth="2"
                  style={{ opacity: win !== null && win !== i ? 0.35 : 1, transition: 'opacity 0.5s' }}/>
                <g transform={`rotate(${i * step} ${c} ${c})`}>
                  <text x={c} y={c - r * 0.62} textAnchor="middle" fill="#fff" fontSize="20" fontWeight="700" fontFamily={theme.headerFont}>{seg.label}</text>
                  <text x={c} y={c - r * 0.62 + 15} textAnchor="middle" fill="#fff" fontSize="10.5" opacity="0.85" fontFamily={theme.bodyFont}>{seg.sub}</text>
                </g>
              </g>
            );
          })}
          <circle cx={c} cy={c} r="16" fill="#fff" stroke={theme.hairline} strokeWidth="2"/>
        </svg>
      </div>
    </div>
  );
}

// Burst of confetti from the wheel; pieces fan out, then fall and fade.
function Confetti({ theme, originY = 140 }) {
  const pieces = React.useMemo(() => {
    const colors = ['#D9B36A', '#A67C3D', theme.accent2, theme.accent, '#E8D9B0', theme.priority];
    return Array.from({ length: 36 }, (_, i) => {
      const ang = (Math.PI * 2 * i) / 36 + Math.random() * 0.4;
      const dist = 90 + Math.random() * 130;
      return {
        dx: Math.round(Math.cos(ang) * dist), dy: Math.round(Math.sin(ang) * dist * 0.8 - 40),
        rot: Math.round((Math.random() - 0.5) * 900), color: colors[i % colors.length],
        w: 6 + Math.round(Math.random() * 5), h: 9 + Math.round(Math.random() * 6),
        delay: Math.round(Math.random() * 180), dur: 1800 + Math.round(Math.random() * 900),
        round: i % 4 === 0,
      };
    });
  }, []);
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: '100%', pointerEvents: 'none', overflow: 'hidden', zIndex: 5 }}>
      {pieces.map((p, i) => (
        <div key={i} style={{
          position: 'absolute', left: '50%', top: originY, width: p.w, height: p.round ? p.w : p.h,
          borderRadius: p.round ? '50%' : 2, background: p.color,
          '--dx': p.dx + 'px', '--dy': p.dy + 'px', '--rot': p.rot + 'deg',
          animation: `confettiBurst ${p.dur}ms ${p.delay}ms cubic-bezier(0.2, 0.7, 0.3, 1) both`,
        }}/>
      ))}
    </div>
  );
}

function LessonModal({ theme, show, stage, onStageChange, onClose }) {
  const [wrong, setWrong] = React.useState([]);     // option indexes already tried
  const [done, setDone] = React.useState(false);    // answered correctly, or answer revealed after two misses
  const [spin, setSpin] = React.useState({ phase: 'idle', idx: null, rot: 0 });
  const timer = React.useRef(null);
  React.useEffect(() => {
    if (show && stage === 'playing') {
      setWrong([]); setDone(false); setSpin({ phase: 'idle', idx: null, rot: 0 });
    }
  }, [show, stage]);
  React.useEffect(() => () => clearTimeout(timer.current), []);
  // right answer: let the feedback read for a moment, then bring up the wheel on its own
  React.useEffect(() => {
    if (!(show && stage === 'playing' && done && wrong.length < 2)) return;
    const t = setTimeout(() => onStageChange('spin'), 1300);
    return () => clearTimeout(t);
  }, [show, stage, done]);
  // the wheel spins by itself as soon as it opens
  React.useEffect(() => {
    if (!(show && stage === 'spin' && spin.phase === 'idle')) return;
    const t = setTimeout(() => startSpin(), 500);
    return () => clearTimeout(t);
  }, [show, stage, spin.phase]);
  if (!show) return null;

  const startSpin = () => {
    if (spin.phase !== 'idle') return;
    let roll = Math.random() * WHEEL.reduce((t, s) => t + s.w, 0), idx = 0;
    for (; idx < WHEEL.length - 1; idx++) { roll -= WHEEL[idx].w; if (roll < 0) break; }
    const jitter = Math.random() * 30 - 15;
    setSpin({ phase: 'spinning', idx, rot: 360 * 5 - idx * (360 / WHEEL.length) + jitter });
    timer.current = setTimeout(() => setSpin(sp => ({ ...sp, phase: 'done' })), SPIN_MS + 150);
  };

  const options = [
    { k: 'A', label: 'Check-in is at 14:00. I can store your bags.', correct: false },
    { k: 'B', label: 'Yes. I will find you a room as early as I can and message you by 12:30.', correct: true },
    { k: 'C', label: 'Let me ask my manager and come back to you.', correct: false },
    { k: 'D', label: 'I will try my best to get it ready soon.', correct: false },
  ];
  const misses = wrong.length;
  const basePts = misses === 0 ? 25 : misses === 1 ? 15 : 5;
  const bonus = spin.idx !== null ? WHEEL[spin.idx] : null;
  const totalPts = basePts + (bonus ? bonus.pts : 0);
  const choose = (i) => {
    if (done || wrong.includes(i)) return;
    if (options[i].correct) { setDone(true); return; }
    const next = [...wrong, i];
    setWrong(next);
    if (next.length >= 2) setDone(true); // second miss: show the answer
  };

  return (
    <div style={{
      position: 'absolute', inset: 0, zIndex: 300,
      background: 'rgba(0,0,0,0.5)',
      animation: 'fadeIn 0.25s',
      display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
    }} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div style={{
        background: theme.surface, borderRadius: '24px 24px 0 0',
        overflow: 'hidden', animation: 'slideUp 0.35s cubic-bezier(0.2, 0.8, 0.2, 1)',
        maxHeight: '92%', display: 'flex', flexDirection: 'column',
      }}>
        <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 10 }}>
          <div style={{ width: 36, height: 5, borderRadius: 3, background: theme.hairline }}/>
        </div>

        {stage === 'playing' && (
          <>
            {/* quiz header */}
            <div style={{ padding: '14px 20px 8px' }}>
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                padding: '4px 9px', borderRadius: 999,
                background: theme.accent2, color: '#fff',
                fontSize: 10, fontWeight: 700, letterSpacing: 0.8,
                fontFamily: theme.bodyFont, marginBottom: 10,
              }}>WEEKLY MODON CHALLENGE</div>
              <div style={{
                fontFamily: theme.headerFont, fontSize: 22, fontWeight: 600,
                color: theme.ink, letterSpacing: -0.3, lineHeight: 1.22, marginBottom: 4,
                textWrap: 'pretty',
              }}>A guest asks for a room that is not ready. What do you say?</div>
            </div>

            {/* clue card — themed illustration w/ hints overlaid */}
            <div style={{ margin: '8px 20px 0', borderRadius: 16, overflow: 'hidden', position: 'relative' }}>
              <AbuDhabiScene variant="villa" height={150}/>
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(180deg, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.75) 100%)',
              }}/>
              <div style={{
                position: 'absolute', left: 14, right: 14, bottom: 12,
                color: '#fff', fontFamily: theme.bodyFont,
              }}>
                <div style={{ display: 'flex', gap: 6, marginBottom: 6, alignItems: 'center' }}>
                  <div style={{ width: 6, height: 6, borderRadius: 3, background: theme.accent2 }}/>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>It is 11:30. Check-in is at 14:00. The room is not ready.</div>
                </div>
                <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                  <div style={{ width: 6, height: 6, borderRadius: 3, background: theme.accent2 }}/>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>The guest flew overnight with two children.</div>
                </div>
              </div>
            </div>

            {/* options */}
            <div style={{ padding: '16px 20px 6px', display: 'flex', flexDirection: 'column', gap: 8 }}>
              {options.map((opt, i) => {
                const isWrong = wrong.includes(i);
                const isRight = done && opt.correct;
                const showState = isWrong || isRight;
                const bg = isRight ? `${theme.accent2}1a` : isWrong ? `${theme.priority}1a` : theme.surface;
                const borderColor = isRight ? theme.accent2 : isWrong ? theme.priority : theme.hairline;
                const fg = isRight ? theme.accent2 : isWrong ? theme.priority : theme.ink;
                return (
                  <button key={opt.k} onClick={() => choose(i)}
                    disabled={done || isWrong}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 12,
                      padding: '13px 14px', borderRadius: 12,
                      background: bg, border: `1.5px solid ${borderColor}`,
                      color: fg, fontFamily: theme.bodyFont,
                      fontSize: 14.5, fontWeight: 500, textAlign: 'left',
                      cursor: done || isWrong ? 'default' : 'pointer',
                      opacity: isWrong ? 0.75 : 1,
                      transition: 'all 0.2s',
                    }}>
                    <div style={{
                      width: 26, height: 26, borderRadius: 13, flexShrink: 0,
                      background: isRight ? theme.accent2 : isWrong ? theme.priority : theme.chipBg,
                      color: showState ? '#fff' : theme.ink,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 12, fontWeight: 700,
                    }}>{opt.k}</div>
                    <div style={{ flex: 1 }}>{opt.label}</div>
                    {isRight && <Icon name="check" size={18} color={theme.accent2} strokeWidth={2.8}/>}
                    {isWrong && <div style={{ fontSize: 14, color: theme.priority, fontWeight: 700 }}>✕</div>}
                  </button>
                );
              })}
            </div>

            {/* feedback row */}
            {(misses > 0 || done) && (
              <div style={{
                margin: '10px 20px 0', padding: '12px 14px', borderRadius: 12,
                background: done && misses < 2 ? `${theme.accent2}14` : `${theme.priority}12`,
                border: `1px solid ${done && misses < 2 ? theme.accent2 : theme.priority}44`,
                fontFamily: theme.bodyFont, fontSize: 13.5,
                color: theme.ink, lineHeight: 1.4,
              }}>
                {!done && (
                  <><b style={{ color: theme.priority }}>Not quite.</b> Hint: a guest who flew overnight wants a yes and a time, not a policy.
                    Try again for 15 points.</>
                )}
                {done && misses === 0 && (
                  <><b style={{ color: theme.accent2 }}>Well done. That was so Modon.</b><br/>
                    You said yes, owned the next step and gave a time you can keep. That is &ldquo;The answer is yes. What&rsquo;s next?&rdquo; and &ldquo;Every promise gets a deadline.&rdquo;</>
                )}
                {done && misses === 1 && (
                  <><b style={{ color: theme.accent2 }}>Got it.</b> Yes, then the next step, then a time you will keep. 15 points this time. First try earns 25.</>
                )}
                {done && misses >= 2 && (
                  <><b style={{ color: theme.priority }}>Not quite.</b> The Modon answer is <b>B</b>: start with yes, own the next step, and give a time you will keep.
                    You still earn 5 points. Get the next one right for a chance at the wheel.</>
                )}
              </div>
            )}

            {/* actions */}
            <div style={{ padding: '16px 20px 24px', display: 'flex', gap: 10 }}>
              <button onClick={onClose} style={{
                flex: 1, padding: '13px 16px', borderRadius: 14,
                border: `1px solid ${theme.hairline}`, background: 'transparent',
                color: theme.ink, fontSize: 15, fontWeight: 600, fontFamily: theme.bodyFont,
                cursor: 'pointer',
              }}>Close</button>
              <button onClick={() => done && onStageChange(misses >= 2 ? 'complete' : 'spin')}
                disabled={!done}
                style={{
                  flex: 2, padding: '13px 16px', borderRadius: 14, border: 'none',
                  background: done ? theme.accent : theme.chipBg,
                  color: done ? '#fff' : theme.inkMuted,
                  fontSize: 15, fontWeight: 600, fontFamily: theme.bodyFont,
                  cursor: done ? 'pointer' : 'default',
                  transition: 'all 0.2s',
                }}>
                {done ? 'Continue →' : misses ? 'Try another answer' : 'Pick an answer'}
              </button>
            </div>
          </>
        )}

        {stage === 'spin' && (
          <div style={{ padding: '18px 24px 26px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
            {spin.phase === 'done' && <Confetti theme={theme} originY={190}/>}
            <div style={{
              fontSize: 11, color: theme.accent, letterSpacing: 1, fontWeight: 700,
              fontFamily: theme.bodyFont, marginBottom: 6,
            }}>BONUS SPIN</div>
            <div style={{
              fontFamily: theme.headerFont, fontSize: 22, fontWeight: 600, color: theme.ink,
              letterSpacing: -0.3, marginBottom: 14,
            }}>{spin.phase === 'done' ? 'Congratulations!' : 'Right answer. Here comes your reward'}</div>

            <RewardWheel theme={theme} rot={spin.rot} win={spin.phase === 'done' ? spin.idx : null}/>

            {spin.phase !== 'done' && (
              <div style={{ minHeight: 44, margin: '10px 0 14px', fontFamily: theme.bodyFont, fontSize: 13.5, color: theme.inkMuted, lineHeight: 1.45 }}>
                Points, instant prizes and double-point boosts.
              </div>
            )}
            {spin.phase === 'done' && (
              <div style={{
                margin: '6px 0 14px', padding: '14px 16px', borderRadius: 16, color: '#fff',
                background: 'linear-gradient(135deg, #A67C3D 0%, #D9B36A 55%, #A67C3D 100%)',
                animation: 'pop 0.6s cubic-bezier(0.2, 1.3, 0.4, 1) both, glow 2s ease-in-out 0.6s infinite',
                fontFamily: theme.bodyFont,
              }}>
                <div style={{ fontSize: 11, letterSpacing: 1.2, fontWeight: 700, opacity: 0.9, marginBottom: 2 }}>YOU WON</div>
                <div style={{ fontFamily: theme.headerFont, fontSize: 30, fontWeight: 700, letterSpacing: -0.5, lineHeight: 1.1 }}>
                  {bonus.pts ? `${bonus.label} points` : bonus.label === 'Coffee' ? 'A free coffee' : 'Double points'}
                </div>
                <div style={{ fontSize: 12.5, opacity: 0.95, marginTop: 4 }}>
                  {bonus.pts ? `${totalPts} points in total with your challenge score` : bonus.prize.charAt(0).toUpperCase() + bonus.prize.slice(1)}
                </div>
              </div>
            )}

            <button onClick={() => spin.phase === 'done' && onStageChange('complete')}
              disabled={spin.phase !== 'done'}
              style={{
                width: '100%', padding: '14px', borderRadius: 14, border: 'none',
                background: spin.phase !== 'done' ? theme.chipBg : theme.accent,
                color: spin.phase !== 'done' ? theme.inkMuted : '#fff',
                fontSize: 15, fontWeight: 600, fontFamily: theme.bodyFont,
                cursor: spin.phase !== 'done' ? 'default' : 'pointer',
              }}>{spin.phase !== 'done' ? 'Spinning…' : 'Collect reward →'}</button>
          </div>
        )}

        {stage === 'complete' && (
          <div style={{
            padding: '28px 28px 28px', textAlign: 'center',
            background: `linear-gradient(180deg, ${theme.surface} 0%, ${theme.surfaceAlt} 100%)`,
          }}>
            <div style={{ position: 'relative', width: 120, height: 120, margin: '8px auto 20px' }}>
              <div style={{
                position: 'absolute', inset: 0,
                background: `radial-gradient(circle, ${theme.accent2}22 0%, transparent 70%)`,
                animation: 'pulse 2s ease-in-out infinite',
              }}/>
              <div style={{
                width: 96, height: 96, margin: '12px auto 0', borderRadius: 48,
                background: `linear-gradient(135deg, ${theme.accent2}, ${theme.accent})`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 50, color: '#fff', fontWeight: 600,
                boxShadow: `0 16px 40px ${theme.accent2}55`,
                animation: 'pop 0.6s cubic-bezier(0.2, 1.3, 0.4, 1)',
              }}>◆</div>
            </div>

            <div style={{
              fontSize: 11, color: theme.accent, letterSpacing: 1, fontWeight: 700,
              fontFamily: theme.bodyFont, marginBottom: 8,
            }}>CHALLENGE COMPLETE</div>

            <div style={{
              fontFamily: theme.headerFont, fontSize: 24, fontWeight: 600,
              color: theme.ink, letterSpacing: -0.4, lineHeight: 1.2, marginBottom: 8,
            }}>That was so Modon</div>

            <div style={{
              fontSize: 15, color: theme.inkMuted, lineHeight: 1.5, marginBottom: 20,
              fontFamily: theme.bodyFont, textWrap: 'pretty',
            }}>
              {misses === 0 && <>You unlocked the <b style={{ color: theme.ink }}>Answer Is Yes</b> badge and </>}
              {misses > 0 && <>You earned </>}
              <b style={{ color: theme.ink }}>+{totalPts} points</b>
              {bonus && bonus.prize && <>, plus <b style={{ color: theme.ink }}>{bonus.prize}</b></>}. New challenge drops every Monday.
            </div>

            <div style={{
              display: 'flex', gap: 10, padding: '14px', borderRadius: 14,
              background: theme.surface, border: `1px solid ${theme.hairline}`,
              marginBottom: 20,
            }}>
              <div style={{ flex: 1, textAlign: 'center' }}>
                <div style={{ fontSize: 11, color: theme.inkMuted, fontFamily: theme.bodyFont, marginBottom: 2 }}>POINTS</div>
                <div style={{ fontFamily: theme.headerFont, fontSize: 20, fontWeight: 600, color: theme.ink }}>+{totalPts}</div>
              </div>
              <div style={{ width: 1, background: theme.hairline }}/>
              <div style={{ flex: 1, textAlign: 'center' }}>
                <div style={{ fontSize: 11, color: theme.inkMuted, fontFamily: theme.bodyFont, marginBottom: 2 }}>XP</div>
                <div style={{ fontFamily: theme.headerFont, fontSize: 20, fontWeight: 600, color: theme.ink }}>+10</div>
              </div>
              <div style={{ width: 1, background: theme.hairline }}/>
              <div style={{ flex: 1, textAlign: 'center' }}>
                <div style={{ fontSize: 11, color: theme.inkMuted, fontFamily: theme.bodyFont, marginBottom: 2 }}>STREAK</div>
                <div style={{ fontFamily: theme.headerFont, fontSize: 20, fontWeight: 600, color: theme.priority }}>8d</div>
              </div>
            </div>

            <button onClick={onClose} style={{
              width: '100%', padding: '14px', borderRadius: 14, border: 'none',
              background: theme.ink, color: theme.surface,
              fontSize: 15, fontWeight: 600, fontFamily: theme.bodyFont, cursor: 'pointer',
            }}>Continue</button>
          </div>
        )}
      </div>
    </div>
  );
}

// ═══ COUPON REDEEM MODAL (QR) ═══════════════════════════════
function CouponRedeemModal({ theme, show, coupon, onClose }) {
  if (!show || !coupon) return null;
  return (
    <div style={{
      position: 'absolute', inset: 0, zIndex: 300,
      background: 'rgba(0,0,0,0.6)',
      animation: 'fadeIn 0.25s',
      display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
    }} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div style={{
        background: theme.surface, borderRadius: '24px 24px 0 0',
        overflow: 'hidden', animation: 'slideUp 0.35s cubic-bezier(0.2, 0.8, 0.2, 1)',
      }}>
        <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 10 }}>
          <div style={{ width: 36, height: 5, borderRadius: 3, background: theme.hairline }}/>
        </div>

        <div style={{ padding: '20px 24px 10px', textAlign: 'center' }}>
          <div style={{
            fontSize: 11, color: theme.inkMuted, letterSpacing: 1,
            fontWeight: 700, fontFamily: theme.bodyFont, marginBottom: 6,
          }}>{coupon.brand.toUpperCase()}</div>
          <div style={{
            fontFamily: theme.headerFont, fontSize: 24, fontWeight: 600,
            color: theme.ink, letterSpacing: -0.3, lineHeight: 1.2,
          }}>{coupon.title}</div>
        </div>

        {/* QR */}
        <div style={{ padding: '14px 24px 18px', display: 'flex', justifyContent: 'center' }}>
          <div style={{
            padding: 14, background: '#fff', borderRadius: 16,
            boxShadow: `0 1px 2px ${theme.hairline}, 0 10px 24px ${theme.hairline}`,
          }}>
            <QRPattern size={180} />
          </div>
        </div>

        <div style={{ padding: '0 24px 6px', textAlign: 'center' }}>
          <div style={{
            fontFamily: 'ui-monospace, "SF Mono", Menlo, monospace',
            fontSize: 18, letterSpacing: 4, color: theme.ink, marginBottom: 6,
          }}>MODON-H4K2-9P3M</div>
          <div style={{ fontSize: 12, color: theme.inkMuted, fontFamily: theme.bodyFont }}>
            Show this code at the counter · expires in 14:52
          </div>
        </div>

        <div style={{
          margin: '18px 24px 0', padding: '14px', borderRadius: 12,
          background: theme.surfaceAlt, display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <div style={{ width: 36, height: 36, borderRadius: 18, background: theme.accent, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="check" size={20} color="#fff" strokeWidth={2.6}/>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: theme.ink, fontFamily: theme.bodyFont }}>
              {coupon.cost.toLocaleString()} points deducted
            </div>
            <div style={{ fontSize: 11.5, color: theme.inkMuted, fontFamily: theme.bodyFont }}>
              Remaining balance: {Math.max(0, PERSONAS.leila.points - coupon.cost).toLocaleString()} pts
            </div>
          </div>
        </div>

        <div style={{ padding: '18px 24px 28px' }}>
          <button onClick={onClose} style={{
            width: '100%', padding: '14px', borderRadius: 14, border: 'none',
            background: theme.ink, color: theme.surface,
            fontSize: 15, fontWeight: 600, fontFamily: theme.bodyFont, cursor: 'pointer',
          }}>Done</button>
        </div>
      </div>
    </div>
  );
}

// deterministic-ish "QR" pattern (grid of squares)
function QRPattern({ size = 180 }) {
  const n = 21;
  const cells = [];
  // seeded pseudo-random
  let s = 1337;
  const rnd = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; };
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) cells.push(rnd() > 0.5);
  // finder patterns (3 corners)
  const inFinder = (x, y) => {
    const finders = [[0,0],[n-7,0],[0,n-7]];
    return finders.some(([fx,fy]) => x>=fx && x<fx+7 && y>=fy && y<fy+7);
  };
  const isFinderDark = (x, y) => {
    for (const [fx, fy] of [[0,0],[n-7,0],[0,n-7]]) {
      if (x>=fx && x<fx+7 && y>=fy && y<fy+7) {
        const lx = x - fx, ly = y - fy;
        if (lx===0||lx===6||ly===0||ly===6) return true;
        if (lx>=2&&lx<=4&&ly>=2&&ly<=4) return true;
        return false;
      }
    }
    return false;
  };
  const cs = size / n;
  return (
    <svg width={size} height={size}>
      {cells.map((on, i) => {
        const x = i % n, y = Math.floor(i / n);
        const dark = inFinder(x, y) ? isFinderDark(x, y) : on;
        if (!dark) return null;
        return <rect key={i} x={x*cs} y={y*cs} width={cs} height={cs} fill="#000"/>;
      })}
    </svg>
  );
}

// ═══ ANNOUNCEMENT DETAIL (from push) ════════════════════════
function AnnouncementDetail({ theme, show, onClose }) {
  if (!show) return null;
  return (
    <div style={{
      position: 'absolute', inset: 0, zIndex: 250,
      background: theme.appBg, overflow: 'auto',
      animation: 'slideLeft 0.3s cubic-bezier(0.2, 0.8, 0.2, 1)',
    }}>
      {/* nav */}
      <div style={{
        position: 'sticky', top: 0, zIndex: 10, background: theme.appBg,
        padding: '54px 16px 10px', display: 'flex', alignItems: 'center', gap: 10,
      }}>
        <button onClick={onClose} style={{
          width: 36, height: 36, borderRadius: 18, border: 'none',
          background: theme.surface, color: theme.ink, cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: `0 1px 2px ${theme.hairline}`,
        }}>
          <svg width="10" height="16" viewBox="0 0 10 16" fill="none">
            <path d="M8 2L2 8l6 6" stroke={theme.ink} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <div style={{ flex: 1, fontSize: 15, fontWeight: 600, color: theme.ink, fontFamily: theme.bodyFont }}>
          Priority alert
        </div>
      </div>

      {/* hero */}
      <div style={{
        margin: '4px 16px 0', padding: '18px 20px 20px', borderRadius: 20,
        background: theme.priority, color: '#fff',
      }}>
        <div style={{
          fontSize: 11, fontWeight: 700, letterSpacing: 1, opacity: 0.9,
          marginBottom: 10, fontFamily: theme.bodyFont,
        }}>HOSPITALITY OPS · 2 MIN AGO</div>
        <div style={{
          fontFamily: theme.headerFont, fontSize: 22, fontWeight: 600,
          letterSpacing: -0.3, lineHeight: 1.2, marginBottom: 10,
        }}>Eid arrivals: front office briefing moves to 15:30 today</div>
        <div style={{ fontSize: 14, lineHeight: 1.5, opacity: 0.95, fontFamily: theme.bodyFont }}>
          Expect a surge between <b>16:00</b> and <b>19:00</b>. Answer yes to early check-in requests,
          then confirm a <b>time</b> before the guest asks again.
        </div>
      </div>

      {/* what to tell guests */}
      <div style={{ padding: '20px 20px 6px' }}>
        <div style={{ fontFamily: theme.headerFont, fontSize: 15, fontWeight: 600, color: theme.ink, marginBottom: 10 }}>
          What to tell guests
        </div>
      </div>
      <div style={{ margin: '0 16px', padding: '16px', borderRadius: 14, background: theme.surface, boxShadow: `0 1px 2px ${theme.hairline}` }}>
        {[
          'Early check-in: yes, and I will message you by 12:30.',
          'Coffee and dates in the lobby while you wait.',
          'Your bags are tagged and stored. Your room number follows by message.',
        ].map((t, i) => (
          <div key={i} style={{ display: 'flex', gap: 10, marginBottom: i < 2 ? 10 : 0 }}>
            <div style={{
              width: 20, height: 20, borderRadius: 10, background: theme.accent, color: '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              fontSize: 10, fontWeight: 700, fontFamily: theme.bodyFont, marginTop: 2,
            }}>{i+1}</div>
            <div style={{ fontSize: 14, color: theme.ink, lineHeight: 1.45, fontFamily: theme.bodyFont }}>{t}</div>
          </div>
        ))}
      </div>

      {/* actions */}
      <div style={{ padding: '16px 16px 100px', display: 'flex', gap: 10 }}>
        <button style={{
          flex: 1, padding: '14px', borderRadius: 14, border: 'none',
          background: theme.ink, color: theme.surface,
          fontSize: 14, fontWeight: 600, cursor: 'pointer', fontFamily: theme.bodyFont,
        }}>Acknowledge — Got it</button>
        <button style={{
          padding: '14px 16px', borderRadius: 14,
          border: `1px solid ${theme.hairline}`, background: 'transparent', color: theme.ink,
          fontSize: 14, fontWeight: 600, cursor: 'pointer', fontFamily: theme.bodyFont,
          display: 'flex', alignItems: 'center', gap: 6,
        }}><Icon name="bookmark" size={15} color={theme.ink}/> Save</button>
      </div>
    </div>
  );
}

Object.assign(window, { PushToast, LessonModal, CouponRedeemModal, AnnouncementDetail, QRPattern });
