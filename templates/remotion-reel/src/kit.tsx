import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export const INK = '#0B1220';
export const MUTED = '#64748B';
export const BORDER = '#E2E8F0';
export const GREEN = '#16A34A';
export const RED = '#DC2626';
export const BLUE = '#2563EB';
export const AMBER = '#D97706';
export const MONO = '"Cascadia Mono", "Consolas", monospace';
export const HEAD = '"Segoe UI", "Nirmala UI", sans-serif';

export const bgStyle: React.CSSProperties = {
  backgroundColor: '#F6F7FB',
  backgroundImage:
    'radial-gradient(900px 620px at 12% -5%, #DCE8FF 0%, transparent 55%), radial-gradient(820px 620px at 105% 105%, #DCFCE7 0%, transparent 55%)',
  fontFamily: HEAD,
  color: INK,
  overflow: 'hidden',
};

export const card: React.CSSProperties = {
  background: '#FFFFFF',
  border: `1px solid ${BORDER}`,
  borderRadius: 24,
  boxShadow: '0 18px 50px rgba(15,23,42,0.08)',
};

export const Grid: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        opacity: 0.5,
        backgroundImage:
          'linear-gradient(rgba(15,23,42,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.05) 1px, transparent 1px)',
        backgroundSize: '96px 96px',
        transform: `translateY(${(frame * 0.22) % 96}px)`,
      }}
    />
  );
};

export const Blobs: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div
        style={{
          position: 'absolute',
          width: 420,
          height: 420,
          borderRadius: 999,
          background: 'rgba(37,99,235,0.10)',
          filter: 'blur(80px)',
          left: -120 + Math.sin(frame / 90) * 34,
          top: 120 + Math.cos(frame / 110) * 44,
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 460,
          height: 460,
          borderRadius: 999,
          background: 'rgba(22,163,74,0.10)',
          filter: 'blur(90px)',
          right: -140 - Math.sin(frame / 100) * 34,
          bottom: -80 + Math.cos(frame / 120) * 44,
        }}
      />
    </AbsoluteFill>
  );
};

export const Scene: React.FC<{from: number; duration: number; children: React.ReactNode}> = ({
  from,
  duration,
  children,
}) => (
  <Sequence from={from} durationInFrames={duration}>
    <AbsoluteFill>{children}</AbsoluteFill>
  </Sequence>
);

export const useEnter = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (delay = 0) =>
    spring({frame: frame - delay, fps, config: {damping: 15, mass: 0.55, stiffness: 130}});
};

export const useFade = (duration: number) => {
  const frame = useCurrentFrame();
  return interpolate(frame, [0, 9, duration - 9, duration], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
};

export const Cam: React.FC<{duration: number; children: React.ReactNode}> = ({duration, children}) => {
  const frame = useCurrentFrame();
  const scale = 1 + 0.035 * Math.min(1, frame / duration);
  return <AbsoluteFill style={{transform: `scale(${scale})`}}>{children}</AbsoluteFill>;
};

export const Tag: React.FC<{text: string}> = ({text}) => (
  <div
    style={{
      position: 'absolute',
      top: 64,
      left: 64,
      padding: '10px 18px',
      borderRadius: 999,
      background: '#FFFFFF',
      border: `1px solid ${BORDER}`,
      fontSize: 24,
      fontWeight: 700,
      letterSpacing: 2,
      color: MUTED,
      boxShadow: '0 8px 24px rgba(15,23,42,0.06)',
    }}
  >
    {text}
  </div>
);

export const Rail: React.FC<{chapters?: {label: string; from: number}[]}> = ({
  chapters = [
    {label: 'HOOK', from: 0},
    {label: 'BODY', from: 90},
    {label: 'CTA', from: 210},
  ],
}) => {
  const frame = useCurrentFrame();
  let active = 0;
  chapters.forEach((c, i) => {
    if (frame >= c.from) active = i;
  });
  return (
    <div
      style={{
        position: 'absolute',
        right: 40,
        top: 320,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: 18,
      }}
    >
      {chapters.map((c, i) => {
        const on = i === active;
        return (
          <div key={c.label} style={{display: 'flex', alignItems: 'center', gap: 10}}>
            <div style={{fontSize: 16, letterSpacing: 2, fontWeight: 700, color: on ? INK : '#CBD5E1'}}>
              {c.label}
            </div>
            <div
              style={{
                width: on ? 10 : 7,
                height: on ? 10 : 7,
                borderRadius: 999,
                background: on ? BLUE : '#CBD5E1',
                boxShadow: on ? '0 0 0 5px rgba(37,99,235,0.12)' : 'none',
              }}
            />
          </div>
        );
      })}
    </div>
  );
};

export const BotArt: React.FC<{wave?: number}> = ({wave = 0}) => {
  const f = useCurrentFrame();
  const w = Math.sin(f / 6) * 10 + wave;
  const blink = f % 130 < 6;
  return (
    <g>
      <line x1="110" y1="34" x2="110" y2="12" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <circle cx="110" cy="9" r="8" fill={RED} stroke={INK} strokeWidth="3" />
      <rect x="28" y="32" width="164" height="120" rx="30" fill="#FFFFFF" stroke={INK} strokeWidth="6" />
      <ellipse cx="78" cy="88" rx="12" ry={blink ? 2 : 13} fill={INK} />
      <ellipse cx="142" cy="88" rx="12" ry={blink ? 2 : 13} fill={INK} />
      <path d="M82 116 Q110 134 138 116" stroke={INK} strokeWidth="5" fill="none" strokeLinecap="round" />
      <rect x="52" y="152" width="116" height="86" rx="22" fill="rgba(37,99,235,0.14)" stroke={INK} strokeWidth="6" />
      <circle cx="110" cy="190" r="14" fill={BLUE} />
      <line x1="52" y1="178" x2="20" y2={208 + w} stroke={INK} strokeWidth="6" strokeLinecap="round" />
      <line x1="168" y1="178" x2="200" y2={208 - w} stroke={INK} strokeWidth="6" strokeLinecap="round" />
      <line x1="80" y1="238" x2="72" y2="266" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      <line x1="140" y1="238" x2="148" y2="266" stroke={INK} strokeWidth="6" strokeLinecap="round" />
    </g>
  );
};

export const GremlinArt: React.FC = () => {
  const f = useCurrentFrame();
  const bob = Math.sin(f / 8) * 4;
  return (
    <g transform={`translate(0 ${bob})`}>
      <path d="M20 120 Q20 42 90 42 Q160 42 160 120 Q160 190 90 190 Q20 190 20 120 Z" fill="#EDE9FE" stroke={INK} strokeWidth="6" />
      <path d="M52 52 L42 18 L72 40" fill="#C4B5FD" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      <path d="M128 52 L138 18 L108 40" fill="#C4B5FD" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      <circle cx="68" cy="100" r="11" fill={INK} />
      <circle cx="112" cy="100" r="11" fill={INK} />
      <path d="M62 132 L74 122 L86 132 L98 122 L110 132 L122 122" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="28" y1="145" x2="4" y2="170" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <line x1="152" y1="145" x2="176" y2="170" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <rect x="132" y="150" width="64" height="76" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="4" transform="rotate(-8 164 188)" />
      <line x1="144" y1="172" x2="184" y2="168" stroke={MUTED} strokeWidth="4" strokeLinecap="round" />
      <line x1="146" y1="188" x2="186" y2="184" stroke={MUTED} strokeWidth="4" strokeLinecap="round" />
    </g>
  );
};

export const Character: React.FC<{
  kind: 'bot' | 'gremlin';
  x: number;
  y: number;
  s?: number;
  flip?: boolean;
}> = ({kind, x, y, s = 0.8, flip = false}) => (
  <svg
    viewBox="0 0 220 290"
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width: 220 * s,
      height: 290 * s,
      overflow: 'visible',
      transform: flip ? 'scaleX(-1)' : undefined,
      transformOrigin: 'center',
    }}
  >
    {kind === 'bot' ? <BotArt /> : <GremlinArt />}
  </svg>
);

export const DoodleCircle: React.FC<{
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  delay?: number;
  color?: string;
}> = ({cx, cy, rx, ry, delay = 20, color = BLUE}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - delay, [0, 22], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
      <ellipse
        cx={cx}
        cy={cy}
        rx={rx}
        ry={ry}
        fill="none"
        stroke={color}
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray="1600"
        strokeDashoffset={1600 * (1 - p)}
        transform={`rotate(-6 ${cx} ${cy})`}
      />
    </svg>
  );
};

export const DoodleUnderline: React.FC<{
  x: number;
  y: number;
  w: number;
  delay?: number;
  color?: string;
}> = ({x, y, w, delay = 20, color = GREEN}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - delay, [0, 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
      <path
        d={`M${x} ${y} Q${x + w * 0.35} ${y + 22} ${x + w * 0.65} ${y + 4} T${x + w} ${y + 10}`}
        fill="none"
        stroke={color}
        strokeWidth="7"
        strokeLinecap="round"
        strokeDasharray="1200"
        strokeDashoffset={1200 * (1 - p)}
      />
    </svg>
  );
};

export const DoodleArrow: React.FC<{d: string; delay?: number; color?: string}> = ({d, delay = 10, color = INK}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - delay, [0, 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="1400"
        strokeDashoffset={1400 * (1 - p)}
      />
    </svg>
  );
};

export const Typed: React.FC<{
  text: string;
  start: number;
  color?: string;
  size?: number;
  speed?: number;
}> = ({text, start, color = '#E2E8F0', size = 34, speed = 1.5}) => {
  const frame = useCurrentFrame();
  const n = Math.max(0, Math.floor((frame - start) * speed));
  const shown = text.slice(0, Math.min(text.length, n));
  const done = n >= text.length;
  return (
    <div style={{fontFamily: MONO, fontSize: size, color, minHeight: size * 1.5}}>
      {shown}
      {!done && frame >= start ? <span style={{opacity: frame % 14 < 7 ? 1 : 0}}>|</span> : null}
    </div>
  );
};

export const Sweep: React.FC<{from: number}> = ({from}) => (
  <Sequence from={from} durationInFrames={14}>
    <SweepInner />
  </Sequence>
);

const SweepInner: React.FC = () => {
  const frame = useCurrentFrame();
  const x = interpolate(frame, [0, 14], [-40, 140]);
  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        bottom: 0,
        left: `${x}%`,
        width: '34%',
        background: 'linear-gradient(90deg, transparent, rgba(37,99,235,0.14), transparent)',
      }}
    />
  );
};
