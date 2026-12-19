import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight, MapPin, Briefcase, Github, Linkedin, Mail, Download,
  Database, Terminal, Cpu, Sparkles,
} from 'lucide-react';
import { resumeData } from '../../data/resumeData';
import { TiltCard } from './TiltCard';
import { useParallax } from '../../utils/useParallax';
import { useTextScramble } from '../../utils/useTextScramble';

const FOCUS = ['PySpark', 'Databricks', 'SQL', 'Python', 'Node.js', 'Manifest V3'];

const PILLARS = [
  {
    id: 'data',
    label: '01 Data',
    icon: Database,
    title: 'Enterprise ETL Pipelines',
    org: 'Accenture · Databricks',
    stat: '100 GB+',
    statNote: 'ingested, validated & normalized',
    rows: [
      'PySpark DataFrames & SQL transformations at scale',
      'Automated schema validation & downstream reconciliation',
    ],
  },
  {
    id: 'tooling',
    label: '02 Tooling',
    icon: Terminal,
    title: 'Local-First Systems & Extensions',
    org: 'Relaycheck · SwitchSuite · YouTube · Telegram',
    stat: '30 feeds',
    statNote: 'soaked & graded · zero telemetry',
    rows: [
      'Proxy soak console, MV3 account pools & bulk playlist tools',
      'Direct MTProto local server & X11 i3wm desktop automation',
    ],
  },
  {
    id: 'ml',
    label: '03 Vision & ML',
    icon: Cpu,
    title: 'Deep Learning & Regression',
    org: 'GITAM B.Tech AI & ML',
    stat: '99.86%',
    statNote: 'EfficientNet across 87K+ images',
    rows: [
      'Benchmarked CNN, ResNet, MobileNetV2 & EfficientNet',
      'Scikit-Learn & Streamlit hardware price estimation (88%)',
    ],
  },
];

export function Hero() {
  const socials = resumeData.socials;
  const cardRef = useRef<HTMLDivElement>(null);
  const [pillarIdx, setPillarIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useParallax(cardRef, 28);
  const eyebrow = useTextScramble('associate software engineer @ accenture', true, 180);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => {
      setPillarIdx((i) => (i + 1) % PILLARS.length);
    }, 4400);
    return () => window.clearInterval(id);
  }, [paused]);

  const active = PILLARS[pillarIdx] ?? PILLARS[0]!;
  const ActiveIcon = active.icon;

  return (
    <section className="hero space-hero" id="top">
      <div className="shell hero-grid">
        <div>
          <span className="status-chip" data-hero style={{ animationDelay: '60ms' }}>
            <span className="pulse-dot" /> {resumeData.status}
          </span>

          <p
            className="hero-eyebrow"
            data-hero
            style={{ animationDelay: '140ms' }}
            onMouseEnter={eyebrow.replay}
          >
            {eyebrow.text}
          </p>

          <h1 className="hero-title">
            <span className="hero-line">
              <span style={{ animationDelay: '220ms' }}>Rajeev</span>
            </span>
            <span className="hero-line">
              <span className="grad-text grad-kinetic space-shimmer" style={{ animationDelay: '340ms' }}>
                Bharadwaj.
              </span>
            </span>
          </h1>

          <p className="hero-lede" data-hero style={{ animationDelay: '480ms' }}>
            I engineer scalable ETL pipelines in <strong>Python, PySpark and SQL on Databricks</strong>,
            and ship local-first <strong>developer tools, browser extensions, and ML models</strong>.
            From 100 GB+ enterprise datasets to proxy soak consoles and Manifest V3 automation.
          </p>

          <div className="hero-actions" data-hero style={{ animationDelay: '580ms' }}>
            <a className="btn btn-primary btn-mag" href="#work">
              Explore {resumeData.projects.length} projects <ArrowRight size={16} />
            </a>
            <a className="btn btn-ghost btn-mag" href={resumeData.resumeFile} download>
              <Download size={16} /> Download résumé
            </a>
          </div>

          <div className="hero-meta" data-hero style={{ animationDelay: '680ms' }}>
            <span className="hero-meta-item">
              <MapPin size={13} /> <span>{resumeData.location}</span>
            </span>
            <span className="hero-meta-item">
              <Briefcase size={13} /> <span>Accenture — since Oct 2025</span>
            </span>
          </div>
        </div>

        <div data-hero style={{ animationDelay: '420ms' }} className="hero-orbit-stage">
          {/* Concentric orbital planetary rings with glowing satellite nodes */}
          <div className="hero-orbits" aria-hidden="true">
            <div className="orbit-ring orbit-r1">
              <span className="orbit-sat sat-cyan" />
            </div>
            <div className="orbit-ring orbit-r2">
              <span className="orbit-sat sat-violet" />
            </div>
            <div className="orbit-ring orbit-r3">
              <span className="orbit-sat sat-green" />
            </div>
          </div>

          <div
            ref={cardRef}
            className="hero-card-wrap zero-g-float"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <TiltCard className="hero-card hero-card-beam space-console" intensity={9}>
              <div className="console-radar-sweep" aria-hidden="true" />
              <div className="hero-card-head">
                <span className="hero-card-label">
                  <Sparkles size={12} style={{ color: 'var(--cyan)' }} /> Live Focus Console
                </span>
                <span className="badge badge-soft">GITAM · B.Tech 2025</span>
              </div>

              <div className="hero-tabs" role="tablist" aria-label="Focus areas">
                {PILLARS.map((p, i) => {
                  const Icon = p.icon;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      role="tab"
                      aria-selected={i === pillarIdx}
                      className={`hero-tab${i === pillarIdx ? ' is-active' : ''}`}
                      onClick={() => setPillarIdx(i)}
                    >
                      <Icon size={12} /> {p.label}
                    </button>
                  );
                })}
              </div>

              <div key={active.id} className="hero-panel-anim">
                <div className="hero-role-row">
                  <div>
                    <div className="hero-role">
                      <h2>{active.title}</h2>
                      <p>{active.org}</p>
                    </div>
                  </div>
                  <div className="hero-stat-pill">
                    <strong>{active.stat}</strong>
                    <span>{active.statNote}</span>
                  </div>
                </div>

                {active.rows.map((row) => (
                  <div className="hero-card-row" key={row}>
                    <ActiveIcon size={15} />
                    <span>{row}</span>
                  </div>
                ))}
              </div>

              <div className="hero-card-label" style={{ marginTop: 22 }}>Core stack</div>
              <div className="pills" style={{ marginTop: 10 }}>
                {FOCUS.map((f) => (
                  <span className="pill" key={f}>{f}</span>
                ))}
              </div>
            </TiltCard>
          </div>
        </div>
      </div>

      <div className="shell">
        <div className="hero-actions" style={{ marginTop: 36, animationDelay: '780ms' }} data-hero>
          <a className="icon-btn" href={socials.github} target="_blank" rel="noreferrer noopener" aria-label="GitHub">
            <Github size={17} />
          </a>
          <a className="icon-btn" href={socials.linkedin} target="_blank" rel="noreferrer noopener" aria-label="LinkedIn">
            <Linkedin size={17} />
          </a>
          <a className="icon-btn" href={`mailto:${socials.email}`} aria-label="Email">
            <Mail size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
