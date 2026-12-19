import { useEffect, useRef, useState } from 'react';

export type GokuForm = 'base' | 'ssj' | 'ui';
export type GokuPose = 'walk' | 'kata' | 'meditate';

const FORM_COLORS: Record<
  GokuForm,
  { hair: string; hi: string; dark: string; eye: string; aura: string; label: string }
> = {
  base: {
    hair: '#141926',
    hi: '#334155',
    dark: '#090c14',
    eye: '#141926',
    aura: 'rgba(249, 115, 22, 0.55)',
    label: 'BASE',
  },
  ssj: {
    hair: '#facc15',
    hi: '#fef9c3',
    dark: '#ca8a04',
    eye: '#0ea5e9',
    aura: 'rgba(250, 204, 21, 0.85)',
    label: 'SSJ',
  },
  ui: {
    hair: '#e2e8f0',
    hi: '#ffffff',
    dark: '#94a3b8',
    eye: '#e2e8f0',
    aura: 'rgba(125, 211, 252, 0.9)',
    label: 'UI',
  },
};

const POSE_LABELS: Record<GokuPose, string> = {
  walk: 'strolling',
  kata: 'training!',
  meditate: 'zen mode...',
};

/** Compact, handsome chibi pixel-art Goku sprite supporting Walk, Martial Arts (Kata), Meditate, and Flying frames. */
function PixelGokuSprite({
  form,
  pose,
  frame,
  flying,
  size = 76,
}: {
  form: GokuForm;
  pose: GokuPose;
  frame: number;
  flying: boolean;
  size?: number;
}) {
  const c = FORM_COLORS[form];
  const step = frame % 2 === 0;
  const punchFrame = frame % 4;
  const skin = '#f7caa4';
  const skinShade = '#e2a97e';
  const gi = '#f97316';
  const giShade = '#c2410c';
  const blue = '#1d4ed8';
  const blueDark = '#1e3a8a';
  const red = '#dc2626';

  const isMeditating = !flying && pose === 'meditate';
  const isWalking = !flying && pose === 'walk';
  const isKata = !flying && pose === 'kata';

  return (
    <svg
      viewBox="0 0 36 32"
      width={Math.round((size * 36) / 32)}
      height={size}
      shapeRendering="crispEdges"
      className="pgoku-svg"
      aria-hidden="true"
    >
      {/* ═══ ICONIC ASYMMETRIC GOKU HAIR SILHOUETTE (Pixel Art!) ═══ */}
      {form === 'base' ? (
        /* BASE GOKU: 4 famous long left spikes, 3 sharper right spikes, 2 tall angled crown peaks */
        <>
          {/* Dark Outline */}
          <g fill="#0b0f18">
            {/* Tall crown spike (sweeps slightly up-left) */}
            <rect x="13" y="0" width="2" height="2" />
            <rect x="12" y="1" width="4" height="3" />
            <rect x="11" y="3" width="6" height="3" />
            {/* Second smaller crown spike right */}
            <rect x="19" y="1" width="2" height="2" />
            <rect x="18" y="2" width="4" height="4" />
            {/* LEFT SPIKE 1 (high wide sweeping up-left) */}
            <rect x="4" y="2" width="3" height="2" />
            <rect x="5" y="3" width="6" height="3" />
            <rect x="7" y="5" width="7" height="3" />
            {/* LEFT SPIKE 2 (longest iconic horizontal-left blade) */}
            <rect x="0" y="7" width="4" height="2" />
            <rect x="2" y="6" width="9" height="4" />
            <rect x="5" y="8" width="8" height="3" />
            {/* LEFT SPIKE 3 (lower angled out-down-left) */}
            <rect x="3" y="11" width="4" height="2" />
            <rect x="5" y="10" width="8" height="4" />
            {/* LEFT SPIKE 4 (tiny cheek tuft) */}
            <rect x="8" y="13" width="5" height="3" />
            {/* RIGHT SPIKE 1 (upper sharp out-right) */}
            <rect x="23" y="4" width="5" height="2" />
            <rect x="21" y="5" width="9" height="3" />
            {/* RIGHT SPIKE 2 (big iconic mid-right sweep) */}
            <rect x="25" y="8" width="9" height="2" />
            <rect x="22" y="7" width="11" height="4" />
            {/* RIGHT SPIKE 3 (sharp lower-right spike) */}
            <rect x="24" y="11" width="6" height="2" />
            <rect x="22" y="10" width="7" height="3" />
            {/* Inner crown mass + head wrap */}
            <rect x="11" y="5" width="14" height="7" />
            <rect x="12" y="11" width="12" height="7" />
          </g>
          {/* Hair Fill */}
          <g fill={c.hair}>
            <rect x="13" y="1" width="2" height="4" />
            <rect x="12" y="3" width="4" height="4" />
            <rect x="19" y="2" width="2" height="4" />
            {/* L1 */}
            <rect x="5" y="3" width="3" height="1" />
            <rect x="6" y="4" width="5" height="2" />
            <rect x="8" y="5" width="5" height="2" />
            {/* L2 */}
            <rect x="1" y="7" width="9" height="1" />
            <rect x="3" y="8" width="8" height="1" />
            <rect x="6" y="7" width="6" height="3" />
            {/* L3 */}
            <rect x="4" y="11" width="8" height="1" />
            <rect x="6" y="12" width="6" height="1" />
            {/* L4 */}
            <rect x="9" y="14" width="4" height="1" />
            {/* R1 */}
            <rect x="23" y="5" width="5" height="1" />
            <rect x="22" y="6" width="6" height="1" />
            {/* R2 */}
            <rect x="24" y="8" width="8" height="1" />
            <rect x="23" y="9" width="7" height="1" />
            {/* R3 */}
            <rect x="23" y="11" width="6" height="1" />
            {/* Main scalp */}
            <rect x="12" y="5" width="12" height="7" />
            {/* Classic Goku forehead bangs (asymmetric V parting) */}
            <rect x="13" y="11" width="2" height="3" />
            <rect x="16" y="11" width="2" height="2" />
            <rect x="18" y="12" width="2" height="3" />
            <rect x="21" y="11" width="2" height="3" />
          </g>
          {/* Crisp Anime Highlights */}
          <g fill={c.hi}>
            <rect x="13" y="2" width="1" height="2" />
            <rect x="7" y="4" width="3" height="1" />
            <rect x="13" y="6" width="4" height="1" />
            <rect x="19" y="6" width="4" height="1" />
            <rect x="25" y="8" width="4" height="1" />
            <rect x="4" y="7" width="4" height="1" />
          </g>
        </>
      ) : (
        /* SUPER SAIYAN / ULTRA INSTINCT: Tall fiery swept-UP spiky crown! */
        <>
          <g fill="#0b0f18">
            {/* Tall central blazing peak */}
            <rect x="17" y="0" width="3" height="2" />
            <rect x="15" y="1" width="6" height="4" />
            <rect x="14" y="4" width="8" height="4" />
            {/* High upper-left sweep */}
            <rect x="10" y="1" width="3" height="2" />
            <rect x="10" y="2" width="5" height="5" />
            {/* Mid-left sharp spike */}
            <rect x="5" y="4" width="4" height="2" />
            <rect x="6" y="5" width="7" height="4" />
            {/* Lower-left flare */}
            <rect x="4" y="8" width="6" height="3" />
            <rect x="7" y="9" width="6" height="4" />
            {/* Upper-right blazing spike */}
            <rect x="22" y="1" width="4" height="2" />
            <rect x="21" y="2" width="6" height="5" />
            {/* Mid-right sharp spike */}
            <rect x="24" y="5" width="7" height="3" />
            <rect x="22" y="6" width="8" height="4" />
            {/* Lower-right flare */}
            <rect x="23" y="9" width="6" height="3" />
            {/* Crown & head wrap */}
            <rect x="11" y="6" width="14" height="6" />
            <rect x="12" y="11" width="12" height="7" />
          </g>
          <g fill={c.hair}>
            <rect x="17" y="1" width="2" height="4" />
            <rect x="15" y="3" width="5" height="5" />
            <rect x="11" y="2" width="3" height="5" />
            <rect x="6" y="5" width="6" height="2" />
            <rect x="7" y="6" width="5" height="2" />
            <rect x="5" y="9" width="7" height="2" />
            <rect x="23" y="2" width="3" height="5" />
            <rect x="23" y="6" width="7" height="2" />
            <rect x="23" y="10" width="5" height="1" />
            <rect x="12" y="6" width="12" height="6" />
            {/* Dramatic jagged SSJ/UI forehead bangs */}
            <rect x="13" y="11" width="2" height="4" />
            <rect x="16" y="11" width="2" height="3" />
            <rect x="18" y="12" width="1" height="3" />
            <rect x="20" y="11" width="2" height="4" />
            <rect x="22" y="11" width="1" height="3" />
          </g>
          <g fill={c.hi}>
            <rect x="17" y="2" width="1" height="3" />
            <rect x="11" y="3" width="2" height="3" />
            <rect x="23" y="3" width="2" height="3" />
            <rect x="14" y="6" width="8" height="1" />
            <rect x="7" y="6" width="3" height="1" />
            <rect x="25" y="6" width="4" height="1" />
          </g>
          <g fill={c.dark}>
            <rect x="12" y="10" width="12" height="1" />
          </g>
        </>
      )}

      {/* Body shifted right by +6 so all iconic spikes fit symmetrically around his head */}
      <g transform="translate(6, 4)">
        {/* Handsome Face */}
        <rect x="7" y="8" width="10" height="5" fill={skin} />
        <rect x="6" y="9" width="1" height="2" fill={skinShade} />
        <rect x="17" y="9" width="1" height="2" fill={skinShade} />

        {/* Bang tips overlapping forehead slightly */}
        <rect x="7" y="8" width="2" height="2" fill={c.hair} />
        <rect x="11" y="8" width="2" height="1" fill={c.hair} />
        <rect x="12" y="9" width="1" height="1" fill={c.hair} />
        <rect x="15" y="8" width="2" height="2" fill={c.hair} />

        {/* Eyes: calm closed for meditation, sharp expressive otherwise */}
        {isMeditating ? (
          <>
            <rect x="8" y="10" width="3" height="1" fill="#141926" />
            <rect x="13" y="10" width="3" height="1" fill="#141926" />
          </>
        ) : (
          <>
            <rect x="8" y="9" width="3" height="1" fill={c.hair} />
            <rect x="13" y="9" width="3" height="1" fill={c.hair} />
            <rect x="8" y="10" width="3" height="2" fill="#ffffff" />
            <rect x="9" y="10" width="2" height="2" fill={c.eye} />
            <rect x="9" y="10" width="1" height="1" fill="#ffffff" />
            <rect x="13" y="10" width="3" height="2" fill="#ffffff" />
            <rect x="14" y="10" width="2" height="2" fill={c.eye} />
            <rect x="14" y="10" width="1" height="1" fill="#ffffff" />
          </>
        )}
        <rect x="11" y="12" width="2" height="1" fill="#b46e4e" />

        {/* Torso (iconic orange gi + blue undershirt + sash) */}
        <rect x="7" y="13" width="10" height="8" fill="#0e121c" />
        <rect x="8" y="14" width="8" height="6" fill={gi} />
        <rect x="9" y="14" width="6" height="2" fill={blue} />
        <rect x="10" y="14" width="4" height="1" fill={blueDark} />
        <rect x="13" y="16" width="2" height="2" fill="#fffdf8" />
        <rect x="8" y="19" width="8" height="2" fill={blue} />
        {flying ? (
          <>
            <rect x="5" y="19" width="3" height="1" fill={blue} />
            <rect x="3" y="20" width="3" height="1" fill={blueDark} />
          </>
        ) : (
          <rect x="11" y="20" width="2" height="2" fill={blueDark} />
        )}

        {/* Arms by Pose */}
        {flying ? (
          <>
            <rect x="16" y="11" width="3" height="3" fill={skin} />
            <rect x="16" y="13" width="3" height="1" fill={blue} />
            <rect x="4" y="15" width="3" height="3" fill={skin} />
            <rect x="5" y="15" width="2" height="1" fill={blue} />
          </>
        ) : isMeditating ? (
          <>
            <rect x="5" y="16" width="3" height="3" fill={skin} />
            <rect x="6" y="17" width="2" height="1" fill={blue} />
            <rect x="16" y="16" width="3" height="3" fill={skin} />
            <rect x="16" y="17" width="2" height="1" fill={blue} />
          </>
        ) : isKata ? (
          punchFrame === 0 || punchFrame === 1 ? (
            <>
              <rect x="16" y="13" width="5" height="3" fill={skin} />
              <rect x="16" y="13" width="2" height="3" fill={blue} />
              <rect x="21" y="12" width="2" height="1" fill="#fde047" />
              <rect x="22" y="14" width="2" height="1" fill="#ffffff" />
              <rect x="21" y="16" width="2" height="1" fill="#fde047" />
              <rect x="5" y="15" width="2" height="3" fill={skin} />
              <rect x="5" y="16" width="2" height="1" fill={blue} />
            </>
          ) : (
            <>
              <rect x="3" y="13" width="5" height="3" fill={skin} />
              <rect x="6" y="13" width="2" height="3" fill={blue} />
              <rect x="1" y="12" width="2" height="1" fill="#fde047" />
              <rect x="0" y="14" width="2" height="1" fill="#ffffff" />
              <rect x="1" y="16" width="2" height="1" fill="#fde047" />
              <rect x="17" y="15" width="2" height="3" fill={skin} />
              <rect x="17" y="16" width="2" height="1" fill={blue} />
            </>
          )
        ) : step ? (
          <>
            <rect x="5" y="14" width="2" height="4" fill={skin} />
            <rect x="5" y="16" width="2" height="1" fill={blue} />
            <rect x="17" y="15" width="2" height="4" fill={skin} />
            <rect x="17" y="17" width="2" height="1" fill={blue} />
          </>
        ) : (
          <>
            <rect x="5" y="15" width="2" height="4" fill={skin} />
            <rect x="5" y="17" width="2" height="1" fill={blue} />
            <rect x="17" y="14" width="2" height="4" fill={skin} />
            <rect x="17" y="16" width="2" height="1" fill={blue} />
          </>
        )}

        {/* Legs & Blue Boots by Pose */}
        {isMeditating ? (
          <>
            <rect x="6" y="20" width="12" height="3" fill="#0e121c" />
            <rect x="7" y="20" width="10" height="2" fill={gi} />
            <rect x="7" y="21" width="4" height="2" fill={blue} />
            <rect x="13" y="21" width="4" height="2" fill={blue} />
            <rect x="9" y="21" width="1" height="1" fill={red} />
            <rect x="14" y="21" width="1" height="1" fill={red} />
          </>
        ) : flying ? (
          <>
            <rect x="7" y="21" width="4" height="4" fill={gi} />
            <rect x="12" y="21" width="4" height="3" fill={giShade} />
            <rect x="5" y="23" width="4" height="2" fill={blue} />
            <rect x="10" y="23" width="4" height="2" fill={blueDark} />
          </>
        ) : isKata && punchFrame === 3 ? (
          <>
            <rect x="8" y="21" width="3" height="4" fill={gi} />
            <rect x="7" y="24" width="4" height="2" fill={blue} />
            <rect x="7" y="24" width="4" height="1" fill={red} />
            <rect x="13" y="20" width="6" height="3" fill={gi} />
            <rect x="18" y="19" width="3" height="3" fill={blue} />
            <rect x="18" y="19" width="3" height="1" fill={red} />
            <rect x="21" y="18" width="2" height="1" fill="#fde047" />
          </>
        ) : isWalking ? (
          step ? (
            <>
              <rect x="7" y="21" width="4" height="3" fill={gi} />
              <rect x="6" y="24" width="4" height="2" fill={blue} />
              <rect x="6" y="24" width="4" height="1" fill={red} />
              <rect x="13" y="21" width="4" height="3" fill={giShade} />
              <rect x="14" y="23" width="4" height="2" fill={blue} />
              <rect x="14" y="23" width="4" height="1" fill={red} />
            </>
          ) : (
            <>
              <rect x="8" y="21" width="4" height="3" fill={giShade} />
              <rect x="8" y="23" width="4" height="2" fill={blue} />
              <rect x="8" y="23" width="4" height="1" fill={red} />
              <rect x="12" y="21" width="4" height="3" fill={gi} />
              <rect x="13" y="24" width="4" height="2" fill={blue} />
              <rect x="13" y="24" width="4" height="1" fill={red} />
            </>
          )
        ) : (
          <>
            <rect x="7" y="21" width="4" height="3" fill={gi} />
            <rect x="13" y="21" width="4" height="3" fill={gi} />
            <rect x="6" y="24" width="5" height="2" fill={blue} />
            <rect x="13" y="24" width="5" height="2" fill={blue} />
            <rect x="6" y="24" width="5" height="1" fill={red} />
            <rect x="13" y="24" width="5" height="1" fill={red} />
          </>
        )}
      </g>
    </svg>
  );
}

interface MiniPixelGokuProps {
  onFormChange?: (form: GokuForm) => void;
}

/** Tiny hero pixel Goku who walks, trains martial arts, and meditates on the meadow —
 *  then launches into Flying mode along the RIGHT edge of the screen as you scroll down & up! */
export function MiniPixelGoku({ onFormChange }: MiniPixelGokuProps) {
  const [form, setForm] = useState<GokuForm>('base');
  const [pose, setPose] = useState<GokuPose>('walk');
  const [frame, setFrame] = useState(0);
  const [jumping, setJumping] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  // Scroll-driven flight companion state
  const [flying, setFlying] = useState(false);
  const [flyY, setFlyY] = useState(24); // vh
  const [dir, setDir] = useState<'down' | 'up' | 'idle'>('idle');
  const lastScrollRef = useRef(0);
  const idleTimerRef = useRef(0);

  // Frame loop (fast crisp pixel animation)
  useEffect(() => {
    const id = window.setInterval(() => {
      setFrame((f) => (f + 1) % 8);
    }, pose === 'kata' ? 190 : 320);
    return () => window.clearInterval(id);
  }, [pose]);

  // Cycle idle activities automatically (walk → martial arts → meditate)
  useEffect(() => {
    const order: GokuPose[] = ['walk', 'kata', 'meditate'];
    const id = window.setInterval(() => {
      setPose((p) => order[(order.indexOf(p) + 1) % order.length]!);
    }, 4600);
    return () => window.clearInterval(id);
  }, []);

  // Scroll flight tracking along right edge
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.max(0, Math.min(1, y / max));

      const isFlyingNow = y > 260;
      setFlying(isFlyingNow);
      setFlyY(14 + pct * 58);

      const delta = y - lastScrollRef.current;
      lastScrollRef.current = y;
      if (Math.abs(delta) > 2) {
        setDir(delta > 0 ? 'down' : 'up');
      }
      window.clearTimeout(idleTimerRef.current);
      idleTimerRef.current = window.setTimeout(() => setDir('idle'), 260);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(idleTimerRef.current);
    };
  }, []);

  const handleClick = () => {
    const formOrder: GokuForm[] = ['base', 'ssj', 'ui'];
    const nextForm = formOrder[(formOrder.indexOf(form) + 1) % formOrder.length]!;
    const poseOrder: GokuPose[] = ['walk', 'kata', 'meditate'];
    const nextPose = poseOrder[(poseOrder.indexOf(pose) + 1) % poseOrder.length]!;
    setForm(nextForm);
    setPose(nextPose);
    setJumping(true);
    setBurstKey((k) => k + 1);
    onFormChange?.(nextForm);
    window.setTimeout(() => setJumping(false), 480);
  };

  const c = FORM_COLORS[form];

  // Shared sprite widget
  const renderActor = (isFlyMode: boolean) => (
    <div
      className={`pgoku-actor form-${form} pose-${pose}${isFlyMode ? ' is-flying' : ''}${
        jumping ? ' is-jumping' : ''
      } dir-${dir}`}
      style={{ ['--pg-aura' as string]: c.aura }}
    >
      <button
        type="button"
        className="pgoku-bubble"
        onClick={handleClick}
        title="Click to transform & switch action!"
      >
        <span>{isFlyMode ? (dir === 'up' ? 'flying up ↑' : 'flying ↓') : POSE_LABELS[pose]}</span>
        <b className="pgoku-pill">{c.label}</b>
      </button>

      <button
        type="button"
        className="pgoku-hit"
        onClick={handleClick}
        aria-label="Tiny pixel Goku — click to transform"
        title="Click Goku to transform (Base → SSJ → UI)"
      >
        {isFlyMode && <span className="pgoku-nimbus" aria-hidden="true" />}
        {(form !== 'base' || pose === 'meditate') && (
          <span className="pgoku-aura" aria-hidden="true" />
        )}
        {burstKey > 0 && (
          <span key={burstKey} className="pgoku-sparks" aria-hidden="true">
            <i className="ps-0" />
            <i className="ps-1" />
            <i className="ps-2" />
            <i className="ps-3" />
          </span>
        )}
        <PixelGokuSprite form={form} pose={pose} frame={frame} flying={isFlyMode} size={isFlyMode ? 78 : 96} />
        {!isFlyMode && <span className="pgoku-shadow" aria-hidden="true" />}
      </button>
    </div>
  );

  return (
    <>
      {/* Hero meadow perch (fades cleanly when he takes off!) */}
      <div className={`pgoku-hero-perch${flying ? ' is-gone' : ''}`}>
        {renderActor(false)}
      </div>

      {/* Fixed right-side scroll flight companion */}
      <div
        className={`pgoku-fly-rail${flying ? ' is-active' : ''}`}
        style={{ top: `${flyY}vh` }}
        aria-hidden={!flying}
      >
        {renderActor(true)}
      </div>
    </>
  );
}

/** Tiny pixel Goku head avatar for the navbar. */
export function GokuAvatar({ size = 28 }: { size?: number }) {
  return (
    <svg viewBox="0 0 22 20" width={size} height={size} shapeRendering="crispEdges" aria-hidden="true">
      <rect width="22" height="20" fill="#60a5fa" />
      {/* Real Goku asymmetric spikes! */}
      <g fill="#111622">
        <rect x="8" y="1" width="3" height="3" />
        <rect x="12" y="2" width="3" height="3" />
        <rect x="2" y="3" width="6" height="3" />
        <rect x="0" y="6" width="8" height="3" />
        <rect x="2" y="9" width="5" height="2" />
        <rect x="15" y="4" width="5" height="2" />
        <rect x="16" y="7" width="6" height="3" />
        <rect x="5" y="4" width="12" height="7" />
      </g>
      {/* Face */}
      <rect x="6" y="10" width="10" height="6" fill="#f7caa4" />
      <rect x="7" y="10" width="2" height="2" fill="#111622" />
      <rect x="10" y="10" width="2" height="1" fill="#111622" />
      <rect x="14" y="10" width="2" height="2" fill="#111622" />
      <rect x="7" y="12" width="2" height="2" fill="#111622" />
      <rect x="13" y="12" width="2" height="2" fill="#111622" />
      <rect x="7" y="12" width="1" height="1" fill="#ffffff" />
      <rect x="13" y="12" width="1" height="1" fill="#ffffff" />
      <rect x="9" y="15" width="4" height="1" fill="#9a5b3e" />
      {/* Orange gi collar */}
      <rect x="4" y="16" width="14" height="4" fill="#f97316" />
      <rect x="8" y="16" width="6" height="4" fill="#1d4ed8" />
    </svg>
  );
}

export default MiniPixelGoku;
