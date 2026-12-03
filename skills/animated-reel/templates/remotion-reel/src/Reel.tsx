import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {
  AMBER,
  BLUE,
  Character,
  DoodleCircle,
  DoodleUnderline,
  GREEN,
  MUTED,
  RED,
  Scene,
  Tag,
  Typed,
  bgStyle,
  card,
  Blobs,
  Cam,
  Grid,
  Rail,
  Sweep,
  useEnter,
  useFade,
} from './kit';

const S1: React.FC<{duration: number}> = ({duration}) => {
  const frame = useCurrentFrame();
  const fade = useFade(duration);
  const enter = useEnter();
  const count = Math.round(interpolate(frame, [4, 44], [0, 80], {extrapolateRight: 'clamp'}));
  return (
    <Cam duration={duration}>
      <AbsoluteFill style={{opacity: fade, alignItems: 'center', justifyContent: 'center'}}>
        <Tag text="HOOK" />
        <div style={{textAlign: 'center', transform: `scale(${0.86 + 0.14 * enter(0)})`}}>
          <div style={{fontSize: 250, fontWeight: 900, lineHeight: 0.92, letterSpacing: -10}}>{count}</div>
          <div style={{fontSize: 80, fontWeight: 800, color: BLUE, marginTop: 4}}>files</div>
          <div style={{opacity: enter(16), marginTop: 22, fontSize: 42, color: MUTED}}>in 10 minutes</div>
        </div>
        <Character kind="bot" x={780} y={1440} s={0.92} />
        <DoodleCircle cx={540} cy={820} rx={245} ry={168} delay={26} color={BLUE} />
      </AbsoluteFill>
    </Cam>
  );
};

const S2: React.FC<{duration: number}> = ({duration}) => {
  const fade = useFade(duration);
  return (
    <Cam duration={duration}>
      <AbsoluteFill style={{opacity: fade, justifyContent: 'center', padding: 60}}>
        <Tag text="BODY" />
        <div
          style={{
            borderRadius: 24,
            background: '#0B1220',
            padding: '24px 30px',
            boxShadow: '0 24px 60px rgba(11,18,32,0.25)',
          }}
        >
          <div style={{display: 'flex', gap: 9, marginBottom: 18}}>
            <div style={{width: 13, height: 13, borderRadius: 7, background: '#EF4444'}} />
            <div style={{width: 13, height: 13, borderRadius: 7, background: '#F59E0B'}} />
            <div style={{width: 13, height: 13, borderRadius: 7, background: '#22C55E'}} />
          </div>
          <Typed text="$ build" start={4} />
          <Typed text="contract ✓" start={30} color={GREEN} />
          <Typed text="slice M1 ✓" start={58} color={GREEN} />
          <Typed text="verify ✓ stop" start={86} color={GREEN} />
        </div>
        <div style={{marginTop: 24, fontSize: 34, color: MUTED}}>Ek slice. Ek verify. Ek turn.</div>
        <Character kind="gremlin" x={840} y={1420} s={0.62} flip />
        <DoodleUnderline x={90} y={1240} w={520} delay={40} color={RED} />
      </AbsoluteFill>
    </Cam>
  );
};

const S3: React.FC<{duration: number}> = ({duration}) => {
  const frame = useCurrentFrame();
  const fade = useFade(duration);
  const enter = useEnter();
  const n = Math.max(0, Math.floor((frame - 6) * 0.9));
  const word = 'LINK'.slice(0, Math.min(4, n));
  const done = n >= 4;
  const bubble = enter(50);
  return (
    <Cam duration={duration}>
      <AbsoluteFill style={{opacity: fade, alignItems: 'center', justifyContent: 'center'}}>
        <Tag text="CTA" />
        <div style={{textAlign: 'center'}}>
          <div style={{fontSize: 38, color: MUTED, marginBottom: 12}}>Repo + installation</div>
          <div style={{...card, padding: '26px 44px', borderColor: 'rgba(37,99,235,0.35)'}}>
            <div style={{fontSize: 80, fontWeight: 900}}>
              Comment &quot;<span style={{color: BLUE}}>{word}</span>
              {!done ? <span style={{opacity: frame % 14 < 7 ? 0.7 : 0}}>|</span> : null}
              &quot;
            </div>
          </div>
          <div
            style={{
              marginTop: 26,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 12,
              padding: '16px 26px',
              borderRadius: 22,
              background: '#0B1220',
              color: '#E2E8F0',
              fontSize: 32,
              fontWeight: 700,
              transform: `scale(${bubble})`,
              opacity: Math.min(1, bubble),
            }}
          >
            <span style={{fontSize: 26}}>✉</span> DM mein bhej dunga
          </div>
        </div>
        <Character kind="bot" x={40} y={1440} s={0.86} />
        <Character kind="gremlin" x={840} y={1440} s={0.6} flip />
      </AbsoluteFill>
    </Cam>
  );
};

export const Reel: React.FC = () => {
  const frame = useCurrentFrame();
  const progress = frame / 300;
  return (
    <AbsoluteFill style={bgStyle}>
      <Grid />
      <Blobs />
      <Audio src={staticFile('voiceover.mp3')} />
      <Rail />
      <Scene from={0} duration={90}><S1 duration={90} /></Scene>
      <Scene from={90} duration={120}><S2 duration={120} /></Scene>
      <Scene from={210} duration={90}><S3 duration={90} /></Scene>
      <Sweep from={90} />
      <Sweep from={210} />
      <div
        style={{
          position: 'absolute',
          left: 0,
          bottom: 0,
          height: 7,
          width: `${progress * 100}%`,
          background: `linear-gradient(90deg, ${BLUE}, ${GREEN})`,
        }}
      />
    </AbsoluteFill>
  );
};
