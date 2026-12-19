import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import {
  Briefcase, GraduationCap, Award, Heart, Database, Cpu, Braces, ArrowUpRight, Github,
  Linkedin, Mail, Download, BookOpen, Maximize2, Copy, Check,
} from 'lucide-react';
import { resumeData, type Project, type ProjectCategory } from '../../data/resumeData';
import { Counter } from './Counter';
import { TiltCard } from './TiltCard';
import { ProjectPreview } from './ProjectPreview';

/* ───────────────────────── Dual-Track Ticker ───────────────────────── */

const TICKER_ROW_A = [
  'PySpark', 'Databricks', 'SQL', 'Python', 'Node.js', 'TypeScript', 'JavaScript',
  'Manifest V3', 'HTTP / SOCKS5', 'Shadow DOM', 'Bash', 'i3wm', 'Git',
];

const TICKER_ROW_B = [
  'Relaycheck', 'SwitchClaude', 'SwitchGPT', 'YouTube Multi-Select', 'Telegram Mute All',
  'EfficientNet', 'Scikit-Learn', 'Pandas', 'Streamlit', 'Linux Mint Rice',
];

export function Ticker() {
  const trackARef = useRef<HTMLDivElement>(null);
  const trackBRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let lastY = window.scrollY;
    let timer = 0;

    const onScroll = () => {
      const dy = Math.abs(window.scrollY - lastY);
      lastY = window.scrollY;
      const rate = Math.min(3.8, 1 + dy * 0.036);
      [trackARef.current, trackBRef.current].forEach((el) => {
        el?.getAnimations().forEach((anim) => { anim.playbackRate = rate; });
      });
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        [trackARef.current, trackBRef.current].forEach((el) => {
          el?.getAnimations().forEach((anim) => { anim.playbackRate = 1; });
        });
      }, 180);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div className="ticker-wrap" aria-hidden="true">
      <div className="ticker">
        <div ref={trackARef} className="ticker-track">
          {[...TICKER_ROW_A, ...TICKER_ROW_A].map((item, i) => (
            <span className="ticker-item" key={`a-${item}-${i}`}>{item}</span>
          ))}
        </div>
      </div>
      <div className="ticker ticker-rev">
        <div ref={trackBRef} className="ticker-track ticker-track-rev">
          {[...TICKER_ROW_B, ...TICKER_ROW_B].map((item, i) => (
            <span className="ticker-item" key={`b-${item}-${i}`}>{item}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── Stats ───────────────────────── */

const STATS = [
  { value: '100', unit: 'GB+', label: 'enterprise data handled in ETL' },
  { value: '99.86', unit: '%', label: 'EfficientNet validation accuracy' },
  { value: '30', unit: ' feeds', label: 'scraped & soaked in Relaycheck' },
  { value: '3/3', unit: '', label: 'hackathons, top 30 of 190+' },
];

export function Stats() {
  return (
    <section className="section-tight">
      <div className="shell">
        <div className="stats">
          {STATS.map((s, i) => (
            <div className="stat-card card-beam space-stat-card" key={s.label} data-reveal={String(i)}>
              <div className="stat-value">
                <Counter value={s.value} />
                {s.unit && <small>{s.unit}</small>}
              </div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── About ───────────────────────── */

export function About() {
  const edu = resumeData.education[0];

  return (
    <section className="section hairline-top" id="about">
      <div className="shell">
        <div className="section-head" data-reveal="0">
          <div>
            <div className="kicker">About</div>
            <h2 className="section-title">
              A little <em>context.</em>
            </h2>
          </div>
          <p className="section-note">
            Enterprise data engineering at Accenture, paired with local-first developer tools, browser extensions, and ML models.
          </p>
        </div>

        <div className="split">
          <div data-reveal="1" data-reveal-mode="left">
            <p className="about-quote">
              Most of my work is the part nobody sees: moving, validating, and automating systems until they can be{' '}
              <em>trusted.</em>
            </p>
            <p className="about-body">{resumeData.bio}</p>
            <p className="about-body">
              Day to day that means ingestion and transformation jobs on Databricks, SQL for
              validation and normalization, and checking that downstream reports still line up after
              every change. Outside work, I obsess over clean local-first utilities with zero telemetry.
            </p>
            <div className="pills">
              {resumeData.skills.languages.concat(resumeData.skills.tools, resumeData.skills.libraries).map((s) => (
                <span className="pill" key={s}>{s}</span>
              ))}
            </div>
          </div>

          <div className="extras" data-reveal="2" data-reveal-mode="right">
            {edu && (
              <div className="edu-card">
                <div className="dur">{edu.duration}</div>
                <h4>{edu.degree}</h4>
                <p>{edu.institution}</p>
                <div className="loc">{edu.location}</div>
              </div>
            )}

            {resumeData.extracurricular.map((item) => (
              <div className="extra-card" key={item.title}>
                <h4>
                  <Heart size={16} /> {item.title}
                </h4>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Work ───────────────────────── */

type FilterKey = 'all' | ProjectCategory;

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All Builds' },
  { key: 'tooling', label: 'Tooling & CLI' },
  { key: 'extensions', label: 'Extensions' },
  { key: 'ml', label: 'ML & Vision' },
  { key: 'systems', label: 'Systems' },
];

interface WorkProps {
  onInspect: (proj: Project) => void;
}

export function Work({ onInspect }: WorkProps) {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [slider, setSlider] = useState({ left: 0, width: 0, ready: false });
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const visibleProjects = useMemo(() => {
    if (filter === 'all') return resumeData.projects;
    return resumeData.projects.filter((p) => p.category === filter);
  }, [filter]);

  useLayoutEffect(() => {
    const update = () => {
      const idx = FILTERS.findIndex((f) => f.key === filter);
      const el = tabRefs.current[idx];
      if (!el || !el.parentElement) return;
      const r = el.getBoundingClientRect();
      const pr = el.parentElement.getBoundingClientRect();
      setSlider({ left: r.left - pr.left, width: r.width, ready: true });
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [filter]);

  return (
    <section className="section hairline-top" id="work">
      <div className="shell">
        <div className="section-head" data-reveal="0">
          <div>
            <div className="kicker">Projects</div>
            <h2 className="section-title">
              Selected <em>builds.</em>
            </h2>
          </div>
          <p className="section-note">
            {resumeData.projects.length} builds across proxy intelligence, Manifest V3 browser extensions, Linux automation, and deep learning.
          </p>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Filter projects by category" data-reveal="1">
          <div className="filter-track">
            <span
              className="filter-pill-bg"
              aria-hidden="true"
              style={{
                transform: `translate3d(${slider.left}px, 0, 0)`,
                width: slider.width,
                opacity: slider.ready ? 1 : 0,
              }}
            />
            {FILTERS.map((f, idx) => {
              const count = f.key === 'all'
                ? resumeData.projects.length
                : resumeData.projects.filter((p) => p.category === f.key).length;
              return (
                <button
                  key={f.key}
                  ref={(el) => { tabRefs.current[idx] = el; }}
                  type="button"
                  role="tab"
                  aria-selected={filter === f.key}
                  className={`filter-btn${filter === f.key ? ' is-active' : ''}`}
                  onClick={() => setFilter(f.key)}
                >
                  <span>{f.label}</span>
                  <span className="filter-count">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="bento-grid" key={filter}>
          {visibleProjects.map((proj, i) => (
            <TiltCard
              key={proj.id}
              intensity={9}
              className={proj.featured && filter === 'all' ? 'bento-featured' : ''}
            >
              <article
                className="card project-card card-beam"
                data-reveal={String((i % 4) + 1)}
                data-reveal-mode="scale"
              >
                <div className="project-head">
                  <span className="card-index">
                    {String(i + 1).padStart(2, '0')}
                    {proj.duration ? ` / ${proj.duration}` : ''}
                  </span>
                  <div className="project-head-right">
                    {proj.tech[0] && <span className="badge badge-soft">{proj.tech[0]}</span>}
                    <button
                      type="button"
                      className="inspect-btn"
                      onClick={() => onInspect(proj)}
                      aria-label={`Inspect ${proj.name}`}
                      title="Inspect architecture"
                    >
                      <Maximize2 size={13} />
                    </button>
                  </div>
                </div>

                <div className="project-pv-wrap">
                  <ProjectPreview projectId={proj.id} />
                </div>

                <div className="project-title-group">
                  <h3 className="card-title">{proj.name}</h3>
                  {proj.subtitle && <div className="card-subtitle">{proj.subtitle}</div>}
                </div>
                <p className="card-text">{proj.description}</p>

                {proj.metric && (
                  <div className="project-metric-box">
                    <div className="project-metric">{proj.metric.value}</div>
                    <div className="project-metric-label">{proj.metric.label}</div>
                  </div>
                )}

                <details className="project-more">
                  <summary>Architecture notes</summary>
                  <p>{proj.details}</p>
                </details>

                <div className="pills">
                  {proj.tech.map((t) => (
                    <span className="pill" key={t}>{t}</span>
                  ))}
                </div>

                <div className="project-foot">
                  <button
                    type="button"
                    className="link-arrow link-btn"
                    onClick={() => onInspect(proj)}
                  >
                    Deep dive <ArrowUpRight size={15} />
                  </button>
                  {proj.github && (
                    <a className="link-arrow" href={proj.github} target="_blank" rel="noreferrer noopener">
                      Source <Github size={15} />
                    </a>
                  )}
                </div>
              </article>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Experience ───────────────────────── */

export function Experience() {
  const eduEntry = resumeData.education[0];

  useEffect(() => {
    const tl = document.querySelector('.timeline') as HTMLElement | null;
    const bar = document.getElementById('tl-progress');
    if (!tl || !bar) return;
    const onScroll = () => {
      const rect = tl.getBoundingClientRect();
      const top = rect.top + window.scrollY;
      const h = rect.height;
      const y = window.scrollY + window.innerHeight * 0.62;
      const pct = Math.min(100, Math.max(0, ((y - top) / h) * 100));
      bar.style.height = pct + '%';
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section className="section hairline-top" id="experience">
      <div className="shell">
        <div className="section-head" data-reveal="0">
          <div>
            <div className="kicker">Experience</div>
            <h2 className="section-title">
              Where I&apos;ve <em>worked.</em>
            </h2>
          </div>
          <p className="section-note">
            Enterprise data engineering at Accenture, preceded by an internship cleaning
            agricultural data.
          </p>
        </div>

        <div className="split">
          <div className="timeline" data-reveal="1" data-reveal-mode="left">
            <div className="timeline-progress" id="tl-progress" />
            {resumeData.experience.map((exp) => (
              <div className="tl-item card card-beam" key={exp.role + exp.company} style={{ padding: '26px 28px' }}>
                <div className="tl-meta">
                  <span className="badge badge-grad">{exp.duration}</span>
                  <span className="card-index">{exp.location}</span>
                </div>
                <h3 className="tl-role">{exp.role}</h3>
                <div className="tl-org">{exp.company}</div>
                <ul className="tl-list">
                  {exp.highlights.map((h) => (
                    <li key={h.slice(0, 32)}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="extras" data-reveal="2" data-reveal-mode="right">
            <div className="skill-group">
              <h4><GraduationCap size={15} /> Education</h4>
              {eduEntry && (
                <div className="edu-card" style={{ border: 'none', background: 'transparent', padding: 0 }}>
                  <div className="dur">{eduEntry.duration}</div>
                  <h4 style={{ fontSize: 17 }}>{eduEntry.degree}</h4>
                  <p>{eduEntry.institution}</p>
                  <p style={{ marginTop: 8, color: '#717a91', fontSize: 13 }}>
                    {eduEntry.details}
                  </p>
                </div>
              )}
            </div>

            <div className="skill-group">
              <h4><BookOpen size={15} /> Coursework</h4>
              <div className="pills" style={{ marginTop: 0 }}>
                {resumeData.coursework.map((t) => (
                  <span className="pill" key={t}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Skills & certs ───────────────────────── */

export function Skills() {
  const groups = [
    { label: 'Languages', icon: <Braces size={15} />, items: resumeData.skills.languages },
    { label: 'Platforms & tools', icon: <Database size={15} />, items: resumeData.skills.tools },
    { label: 'Libraries & frameworks', icon: <Cpu size={15} />, items: resumeData.skills.libraries },
  ];

  return (
    <section className="section hairline-top" id="skills">
      <div className="shell">
        <div className="section-head" data-reveal="0">
          <div>
            <div className="kicker">Skills</div>
            <h2 className="section-title">
              Tools I <em>use.</em>
            </h2>
          </div>
          <p className="section-note">
            The stack I work in daily, plus the certifications I&apos;ve picked up along the way.
          </p>
        </div>

        <div className="grid-3">
          {groups.map((g, i) => (
            <div className="skill-group card-beam" key={g.label} data-reveal={String(i + 1)}>
              <h4>{g.icon} {g.label}</h4>
              <div className="pills" style={{ marginTop: 0 }}>
                {g.items.map((s) => (
                  <span className="pill" key={s}>{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="grid-2" style={{ marginTop: 40 }}>
          <div data-reveal="2">
            <div className="kicker"><Award size={14} /> Certifications</div>
            <div className="cert-list">
              {resumeData.certificates.map((cert, i) => (
                <div
                  className="cert-item"
                  key={cert.title}
                  style={{ ['--i' as string]: i } as CSSProperties}
                >
                  <span className="cert-icon"><Award size={16} /></span>
                  <span>
                    <span className="cert-title">{cert.title}</span>
                    <span className="cert-issuer">{cert.issuer}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div data-reveal="3">
            <div className="kicker"><Briefcase size={14} /> Beyond the code</div>
            <div className="extras">
              <div className="extra-card">
                <h4><Heart size={16} /> Hackathons</h4>
                <p>{resumeData.extracurricular[0]?.description}</p>
              </div>
              <div className="extra-card">
                <h4><Heart size={16} /> Volunteering</h4>
                <p>{resumeData.extracurricular[1]?.description}</p>
              </div>
              <div className="extra-card">
                <h4><Download size={16} /> Résumé</h4>
                <p>
                  A one-page summary of my experience and core projects.{' '}
                  <a href={resumeData.resumeFile} download className="inline-link">Download the PDF</a>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Contact + footer ───────────────────────── */

interface ContactProps {
  onCopyEmail: () => void;
}

export function Contact({ onCopyEmail }: ContactProps) {
  const s = resumeData.socials;
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(s.email).catch(() => {});
    setCopied(true);
    onCopyEmail();
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="section hairline-top" id="contact">
      <div className="shell">
        <div className="cta-band cta-orbit space-cta" data-reveal="0" data-reveal-mode="scale">
          <div className="cta-star-ring cta-ring-a" aria-hidden="true" />
          <div className="cta-star-ring cta-ring-b" aria-hidden="true" />
          <div className="kicker" style={{ justifyContent: 'center' }}>Contact</div>
          <h2>
            Open to data engineering,
            <br />
            <span className="grad-text grad-kinetic space-shimmer">systems &amp; ML roles.</span>
          </h2>
          <p>
            Email is the fastest way to reach me. Happy to talk Databricks pipelines, local-first tooling,
            or getting datasets production-ready.
          </p>
          <div className="cta-actions">
            <a className="btn btn-primary btn-mag" href={`mailto:${s.email}`}>
              <Mail size={16} /> {s.email}
            </a>
            <button type="button" className="btn btn-ghost btn-mag" onClick={handleCopy}>
              {copied ? <Check size={16} style={{ color: 'var(--green)' }} /> : <Copy size={16} />}
              {copied ? 'Copied' : 'Copy email'}
            </button>
            <a className="btn btn-ghost btn-mag" href={s.linkedin} target="_blank" rel="noreferrer noopener">
              <Linkedin size={16} /> LinkedIn
            </a>
            <a className="btn btn-ghost btn-mag" href={resumeData.resumeFile} download>
              <Download size={16} /> Résumé
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const s = resumeData.socials;
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <div className="footer-note">
          © {new Date().getFullYear()} Theganahally Rajeev Bharadwaj
        </div>
        <div className="footer-socials">
          <a className="icon-btn" href={s.github} target="_blank" rel="noreferrer noopener" aria-label="GitHub">
            <Github size={17} />
          </a>
          <a className="icon-btn" href={s.linkedin} target="_blank" rel="noreferrer noopener" aria-label="LinkedIn">
            <Linkedin size={17} />
          </a>
          <a className="icon-btn" href={`mailto:${s.email}`} aria-label="Email">
            <Mail size={17} />
          </a>
        </div>
      </div>
    </footer>
  );
}
