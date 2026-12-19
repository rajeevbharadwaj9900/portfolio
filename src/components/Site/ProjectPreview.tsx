import { useId, useState, type MouseEvent } from 'react';
import { BellOff, Check, RefreshCw, ShieldCheck } from 'lucide-react';

interface PreviewProps {
  projectId: string;
}

const RICE_THEMES = [
  { id: 'tokyo', label: 'Tokyonight', bg: '#1a1b26', bar: '#7aa2f7', accent: '#bb9af7', text: '#c0caf5' },
  { id: 'mocha', label: 'Catppuccin', bg: '#1e1e2e', bar: '#89b4fa', accent: '#f38ba8', text: '#cdd6f4' },
  { id: 'gruvbox', label: 'Gruvbox', bg: '#282828', bar: '#fabd2f', accent: '#fe8019', text: '#ebdbb2' },
  { id: 'kanagawa', label: 'Kanagawa', bg: '#1f1f28', bar: '#7e9cd8', accent: '#957fb8', text: '#dcd7ba' },
];

const ACCOUNTS = [
  { id: 'c1', tag: 'CLAUDE', label: 'work-primary', pct: 82, status: 'ACTIVE', color: '#cc785c' },
  { id: 'c2', tag: 'CLAUDE', label: 'research-pool', pct: 96, status: 'READY', color: '#34d399' },
  { id: 'g1', tag: 'GPT', label: 'plus-slot-03', pct: 18, status: 'COOLDOWN', color: '#fbbf24' },
];

/**
 * Interactive / animated live preview header tailored to each project's domain.
 */
export function ProjectPreview({ projectId }: PreviewProps) {
  const gradId = useId();
  const [activeSlot, setActiveSlot] = useState(0);
  const [riceIdx, setRiceIdx] = useState(0);
  const [mutedWave, setMutedWave] = useState(true);

  const stopProp = (e: MouseEvent) => e.stopPropagation();

  if (projectId === 'relaycheck') {
    return (
      <div className="pv pv-relay" aria-hidden="true">
        <div className="pv-topbar">
          <span className="pv-dot pv-dot-green" />
          <span className="pv-mono">SOAK // 30 FEEDS</span>
          <span className="pv-pill-ok">VERY GOOD · 96%</span>
        </div>
        <div className="pv-relay-body">
          <svg className="pv-wave" viewBox="0 0 260 56" fill="none">
            <defs>
              <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#1d4ed8" />
                <stop offset="55%" stopColor="#ea580c" />
                <stop offset="100%" stopColor="#15803d" />
              </linearGradient>
            </defs>
            <path
              d="M0 40 C24 38, 34 18, 56 22 C78 26, 92 44, 114 31 C136 18, 152 12, 174 20 C196 28, 214 10, 260 14"
              stroke="rgba(29, 78, 216, 0.2)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              className="pv-wave-line"
              d="M0 40 C24 38, 34 18, 56 22 C78 26, 92 44, 114 31 C136 18, 152 12, 174 20 C196 28, 214 10, 260 14"
              stroke={`url(#${gradId})`}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <circle className="pv-pulse-node" cx="174" cy="20" r="4" fill="#ea580c" />
            <circle className="pv-pulse-node pv-delay" cx="240" cy="14" r="3.5" fill="#15803d" />
          </svg>
          <div className="pv-relay-bars">
            <div className="pv-bar-row"><span>p50</span><i style={{ width: '34%' }} /><b>184ms</b></div>
            <div className="pv-bar-row"><span>p95</span><i style={{ width: '68%' }} /><b>640ms</b></div>
            <div className="pv-bar-row"><span>blk</span><i className="is-warn" style={{ width: '8%' }} /><b>2.0%</b></div>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === 'account-switcher') {
    const slot = ACCOUNTS[activeSlot] ?? ACCOUNTS[0]!;
    return (
      <div className="pv pv-switch" onClick={stopProp}>
        <div className="pv-topbar">
          <span className="pv-mono">SWITCHSUITE // {activeSlot + 1}/10 POOL</span>
          <button
            type="button"
            className="pv-mini-btn"
            onClick={() => setActiveSlot((s) => (s + 1) % ACCOUNTS.length)}
            aria-label="Rotate simulated account"
          >
            <RefreshCw size={11} /> Rotate
          </button>
        </div>
        <div className="pv-switch-list">
          {ACCOUNTS.map((acc, i) => {
            const isSel = i === activeSlot;
            return (
              <button
                type="button"
                key={acc.id}
                onClick={() => setActiveSlot(i)}
                className={`pv-acc-row${isSel ? ' is-selected' : ''}`}
              >
                <span className="pv-acc-badge" style={{ background: acc.color }}>{acc.tag[0]}</span>
                <span className="pv-acc-meta">
                  <span className="pv-acc-name">{acc.label}</span>
                  <span className="pv-acc-track">
                    <span className="pv-acc-fill" style={{ width: `${acc.pct}%`, background: acc.color }} />
                  </span>
                </span>
                <span className="pv-acc-state">{isSel ? 'ACTIVE' : acc.status}</span>
              </button>
            );
          })}
        </div>
        <div className="pv-switch-foot">
          <span>Verified swap · {slot.tag} ({slot.pct}% quota)</span>
        </div>
      </div>
    );
  }

  if (projectId === 'youtube-multiselect') {
    return (
      <div className="pv pv-yt" aria-hidden="true">
        <div className="pv-topbar">
          <span className="pv-mono">CTRL+M // BULK ENGINE</span>
          <span className="pv-pill-cyan">4 SELECTED · 48:12</span>
        </div>
        <div className="pv-yt-grid">
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const selected = i < 4;
            return (
              <div
                key={i}
                className={`pv-yt-card${selected ? ' is-sel' : ''}`}
                style={{ animationDelay: `${i * 120}ms` }}
              >
                <span className="pv-yt-check">{selected && <Check size={9} strokeWidth={3} />}</span>
                <span className="pv-yt-bar" />
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (projectId === 'telegram-mute-all') {
    return (
      <div className="pv pv-tg" onClick={stopProp}>
        <div className="pv-topbar">
          <span className="pv-mono">127.0.0.1:4780 // MTPROTO</span>
          <button
            type="button"
            className="pv-mini-btn"
            onClick={() => setMutedWave((m) => !m)}
          >
            <BellOff size={11} /> {mutedWave ? 'Muted ∞' : 'Unmuted'}
          </button>
        </div>
        <div className="pv-tg-rows">
          {['Announcements HQ', 'Data Eng Digest', 'OSS Releases'].map((name, idx) => (
            <div className="pv-tg-row" key={name} style={{ animationDelay: `${idx * 140}ms` }}>
              <span className="pv-tg-name">{name}</span>
              <span className={`pv-tg-chip${mutedWave ? ' is-muted' : ''}`}>
                {mutedWave ? '2147483647 · ∞' : 'LIVE'}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (projectId === 'plant-disease') {
    return (
      <div className="pv pv-plant" aria-hidden="true">
        <div className="pv-topbar">
          <span className="pv-mono">EFFICIENTNET // 38 CLASSES</span>
          <span className="pv-pill-ok">99.86% VAL</span>
        </div>
        <div className="pv-plant-stage">
          <div className="pv-leaf-box">
            <svg viewBox="0 0 64 64" width="44" height="44" fill="none">
              <path
                d="M14 50 C14 24, 32 10, 52 12 C50 32, 38 48, 14 50 Z"
                stroke="#15803d"
                strokeWidth="2"
                fill="rgba(21,128,61,0.14)"
              />
              <path d="M14 50 L42 22" stroke="#15803d" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <div className="pv-scanline" />
          </div>
          <div className="pv-model-bars">
            <div className="pv-bar-row"><span>CNN</span><i style={{ width: '82%' }} /><b>96.8%</b></div>
            <div className="pv-bar-row"><span>ResNet</span><i style={{ width: '94%' }} /><b>99.2%</b></div>
            <div className="pv-bar-row"><span>EffNet</span><i className="is-best" style={{ width: '99%' }} /><b>99.86%</b></div>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === 'linux-mint-rice') {
    const theme = RICE_THEMES[riceIdx] ?? RICE_THEMES[0]!;
    return (
      <div className="pv pv-rice" onClick={stopProp}>
        <div className="pv-topbar">
          <span className="pv-mono">i3wm // {theme.label.toUpperCase()}</span>
          <div className="pv-swatches">
            {RICE_THEMES.map((t, idx) => (
              <button
                key={t.id}
                type="button"
                className={`pv-swatch${idx === riceIdx ? ' is-active' : ''}`}
                style={{ background: t.bar }}
                onClick={() => setRiceIdx(idx)}
                aria-label={`Preview ${t.label} palette`}
                title={t.label}
              />
            ))}
          </div>
        </div>
        <div className="pv-wm" style={{ background: theme.bg, borderColor: `${theme.bar}44` }}>
          <div className="pv-polybar" style={{ background: `${theme.bar}22`, color: theme.text }}>
            <span style={{ color: theme.bar }}>● 1:term</span>
            <span style={{ color: theme.accent }}>2:code</span>
            <span>i3 · polybar</span>
          </div>
          <div className="pv-tiles">
            <div className="pv-tile" style={{ borderColor: theme.bar }}>
              <span style={{ background: theme.bar }} />
              <span style={{ background: theme.text, opacity: 0.35, width: '70%' }} />
            </div>
            <div className="pv-tile-col">
              <div className="pv-tile" style={{ borderColor: theme.accent }}>
                <span style={{ background: theme.accent }} />
              </div>
              <div className="pv-tile" style={{ borderColor: `${theme.text}33` }}>
                <span style={{ background: theme.text, opacity: 0.4 }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // laptop-price fallback
  return (
    <div className="pv pv-laptop" aria-hidden="true">
      <div className="pv-topbar">
        <span className="pv-mono">SCIKIT-LEARN // STREAMLIT</span>
        <span className="pv-pill-cyan">R² 0.88</span>
      </div>
      <div className="pv-laptop-body">
        <svg viewBox="0 0 220 56" className="pv-reg-svg" fill="none">
          <line x1="12" y1="48" x2="208" y2="10" stroke="#1d4ed8" strokeWidth="2" strokeDasharray="4 3" />
          {[
            [28, 43],
            [62, 35],
            [95, 33],
            [132, 24],
            [168, 17],
            [196, 12],
          ].map(([cx, cy], idx) => (
            <circle
              key={idx}
              cx={cx}
              cy={cy}
              r="4"
              fill={idx % 2 === 0 ? '#ea580c' : '#1d4ed8'}
              className="pv-pulse-node"
              style={{ animationDelay: `${idx * 180}ms` }}
            />
          ))}
        </svg>
        <div className="pv-chip-row">
          <span><ShieldCheck size={11} /> CPU · RAM · GPU · NVMe</span>
        </div>
      </div>
    </div>
  );
}
