import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  ArrowDown, ArrowRight, ArrowUp, ArrowUpRight, Check, Copy,
  Github, Linkedin, Mail, Command, Sun, Moon, Gamepad2,
} from 'lucide-react';
import { resumeData, type Project, type ProjectCategory } from './data/resumeData';
import { MiniPixelGoku, GokuAvatar } from './components/Pixel/MiniPixelGoku';
import { AmbientStageFx } from './components/Fun/AmbientStageFx';
import { ProjectPreview } from './components/Site/ProjectPreview';
import { ProjectModal } from './components/Site/ProjectModal';
import { CommandPalette } from './components/Site/CommandPalette';

const NAV_LINKS = [
  { href: '#projects', label: 'projects' },
  { href: '#about', label: 'about' },
  { href: '#experience', label: 'experience' },
  { href: '#contact', label: 'contact' },
];

const STACK_STRIP = [
  'Accenture', 'Databricks', 'PySpark', 'Python', 'SQL', 'Node.js', 'Manifest V3', 'Linux i3wm', 'Scikit-Learn', 'Git',
];

const RIGHT_NOW = [
  'building scalable ETL pipelines in PySpark & SQL on Databricks',
  'maintaining Linux Mint Rice (chezmoi, i3, Polybar, 8 live themes)',
  'shipping local-first Manifest V3 extensions with zero telemetry',
  'climbing ranks & grinding competitive video games',
];

type FilterKey = 'all' | ProjectCategory;

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'tooling', label: 'Tooling' },
  { key: 'extensions', label: 'Extensions' },
  { key: 'ml', label: 'ML & Vision' },
  { key: 'systems', label: 'Systems' },
];

export function App() {
  const [cmdkOpen, setCmdkOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [filter, setFilter] = useState<FilterKey>('all');
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = window.localStorage.getItem('rb_theme_mode');
      return saved === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem('rb_theme_mode', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  const showToast = useCallback((msg: string) => setToast(msg), []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollPct(Math.min(100, (window.scrollY / max) * 100));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdkOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll('[data-reveal-card]').forEach((el) => el.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -4% 0px' }
    );
    document.querySelectorAll('[data-reveal-card]').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [filter]);

  const handleCopyEmail = useCallback(() => {
    navigator.clipboard?.writeText(resumeData.socials.email).catch(() => {});
    setCopied(true);
    showToast(`Copied ${resumeData.socials.email}`);
    window.setTimeout(() => setCopied(false), 2000);
  }, [showToast]);

  const navigateProject = useCallback((dir: -1 | 1) => {
    setSelectedProject((curr) => {
      if (!curr) return null;
      const idx = resumeData.projects.findIndex((p) => p.id === curr.id);
      if (idx === -1) return curr;
      const nextIdx = (idx + dir + resumeData.projects.length) % resumeData.projects.length;
      return resumeData.projects[nextIdx] ?? curr;
    });
  }, []);

  const visibleProjects = useMemo(() => {
    if (filter === 'all') return resumeData.projects;
    return resumeData.projects.filter((p) => p.category === filter);
  }, [filter]);

  const edu = resumeData.education[0];
  const allSkills = Array.from(
    new Set([
      ...resumeData.skills.languages,
      ...resumeData.skills.tools,
      ...resumeData.skills.libraries,
      'AI',
      'AGY',
    ])
  );

  return (
    <div className="site-root" id="top">
      <AmbientStageFx theme={theme} />

      {/* Unified Progress Rail */}
      <div className="progress-rail" aria-hidden="true">
        <div className="progress-fill" style={{ width: `${scrollPct}%` }} />
      </div>

      {/* Floating Crisp Navbar */}
      <header className={`nav-wrap${scrolled ? ' is-scrolled' : ''}`}>
        <div className="nav-bar card-frame">
          <a href="#top" className="nav-brand">
            <span className="nav-avatar">
              <GokuAvatar size={32} />
            </span>
            <span className="nav-brand-name">rajeev</span>
          </a>

          <nav className="nav-links-row" aria-label="Primary">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href}>{l.label}</a>
            ))}
          </nav>

          <div className="nav-right">
            <button
              type="button"
              className="btn-ui btn-sand btn-sm nav-theme-btn"
              onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? <Moon size={14} /> : <Sun size={14} />}
            </button>
            <button
              type="button"
              className="btn-ui btn-sand btn-sm nav-cmdk-btn"
              onClick={() => setCmdkOpen(true)}
              aria-label="Open command palette"
              title="Command palette (Ctrl+K)"
            >
              <Command size={13} /> <span>⌘K</span>
            </button>
            <a href="#contact" className="btn-ui btn-orange btn-sm">
              say hi <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* ═══════════════ HERO: ULTRA-HD MT. PAOZU VALLEY + TINY ANIMATED GOKU ═══════════════ */}
        <section className="hero-stage">
          <div className="hero-valley-bg" aria-hidden="true" />
          <div className="hero-sky-glow" aria-hidden="true" />

          <div className="hero-container">
            <div className="hero-content">
              <span className="hero-pill">
                <span className="status-dot pulse-live" /> open to work · accenture
              </span>
              <h1 className="hero-heading">
                hey, i&apos;m <span className="wave-name">rajeev.</span>
              </h1>
              <p className="hero-desc">
                data engineer at accenture. i build scalable pipelines,
                local-first developer tools, browser extensions, and linux setups.
              </p>
              <div className="hero-btns">
                <a href="#projects" className="btn-ui btn-orange fun-bounce-btn">
                  see my work <ArrowDown size={15} className="arrow-bob" />
                </a>
                <a href="#contact" className="btn-ui btn-ivory">
                  <Mail size={15} /> get in touch
                </a>
              </div>
              <div className="hero-socials-row">
                <a href={resumeData.socials.github} target="_blank" rel="noreferrer noopener" aria-label="GitHub" className="social-chip">
                  <Github size={16} />
                </a>
                <a href={resumeData.socials.linkedin} target="_blank" rel="noreferrer noopener" aria-label="LinkedIn" className="social-chip">
                  <Linkedin size={16} />
                </a>
                <a href={`mailto:${resumeData.socials.email}`} aria-label="Email" className="social-chip">
                  <Mail size={16} />
                </a>
              </div>
            </div>

            <div className="hero-goku-slot">
              <MiniPixelGoku
                onFormChange={(form) => {
                  const msg =
                    form === 'ssj'
                      ? 'Super Saiyan activated!'
                      : form === 'ui'
                      ? 'Ultra Instinct awakened!'
                      : 'Back to Base form';
                  showToast(msg);
                }}
              />
            </div>
          </div>

          <div className="hero-bottom-fade" aria-hidden="true" />
        </section>

        {/* ═══════════════ CLEAN STACK STRIP (NO REPEATED TRACK) ═══════════════ */}
        <section className="strip-section" aria-label="Technologies and teams">
          <div className="container">
            <div className="strip-static-row">
              {STACK_STRIP.map((item, idx) => (
                <span key={item} className="strip-word" style={{ animationDelay: `${idx * 0.16}s` }}>
                  {item}
                  {idx < STACK_STRIP.length - 1 && <span className="strip-sep">✦</span>}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════ UNIFIED PROJECTS SECTION ═══════════════ */}
        <section className="page-section" id="projects">
          <div className="container">
            <div className="section-top" data-reveal-card>
              <div>
                <h2 className="section-h2">projects</h2>
                <p className="section-lead">
                  {resumeData.projects.length} builds across proxy intelligence, browser extensions, Linux desktop automation, and machine learning.
                </p>
              </div>

              <div className="filter-tabs" role="tablist" aria-label="Filter projects">
                {FILTERS.map((f) => {
                  const count = f.key === 'all'
                    ? resumeData.projects.length
                    : resumeData.projects.filter((p) => p.category === f.key).length;
                  return (
                    <button
                      key={f.key}
                      type="button"
                      role="tab"
                      aria-selected={filter === f.key}
                      className={`filter-tab${filter === f.key ? ' is-active' : ''}`}
                      onClick={() => setFilter(f.key)}
                    >
                      {f.label} <span className="filter-tab-count">{count}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="projects-grid" key={filter}>
              {visibleProjects.map((proj, idx) => (
                <article
                  key={proj.id}
                  className="card-frame proj-card fun-card-sheen"
                  data-reveal-card
                  style={{ transitionDelay: `${(idx % 3) * 55}ms` }}
                >
                  <div
                    role="button"
                    tabIndex={0}
                    className="proj-preview-box"
                    onClick={() => setSelectedProject(proj)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedProject(proj);
                      }
                    }}
                    aria-label={`Inspect ${proj.name}`}
                  >
                    <ProjectPreview projectId={proj.id} />
                  </div>

                  <div className="proj-meta-row">
                    <span className="tag-chip tag-orange">
                      <span className="tag-dot" /> {proj.category}
                    </span>
                    {proj.metric && (
                      <span className="tag-chip tag-blue">
                        {proj.metric.value}
                      </span>
                    )}
                  </div>

                  <h3 className="proj-title">{proj.name}</h3>
                  <p className="proj-desc">{proj.description}</p>

                  <div className="proj-footer">
                    <button
                      type="button"
                      className="btn-ui btn-ivory btn-sm"
                      onClick={() => setSelectedProject(proj)}
                    >
                      details <ArrowUpRight size={14} />
                    </button>
                    {proj.github && (
                      <a
                        href={proj.github}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="proj-src-link"
                      >
                        <Github size={14} /> source
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════ ABOUT ═══════════════ */}
        <section className="page-section" id="about">
          <div className="container">
            <div className="about-grid">
              <div data-reveal-card>
                <h2 className="section-h2">a bit about me</h2>
                <p className="about-lead">
                  I&apos;m an Associate Software Engineer at Accenture, where I build ETL pipelines in Python, PySpark and SQL on Databricks. I studied Computer Science (AI &amp; ML) at GITAM, and outside work I build local-first developer tools, Manifest V3 browser extensions, and Linux desktop environments.
                </p>
                <p className="about-sub">
                  Most of my work is the part nobody sees: moving, validating, and automating systems until they can be trusted.
                  When I&apos;m off the terminal, I love playing video games — and I&apos;m quite good at them. Also a massive Dragon Ball fan.
                </p>
                <div className="about-fun-badge">
                  <Gamepad2 size={16} className="gamepad-wiggle" />
                  <span>competitive gamer · dragon ball enjoyer</span>
                </div>
              </div>

              <aside className="card-frame info-card fun-card-sheen" data-reveal-card>
                <div className="info-head">
                  <span className="status-dot pulse-live" /> right now
                </div>
                <ul className="clean-list">
                  {RIGHT_NOW.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <hr className="soft-rule" />

                <div className="info-head">what i use</div>
                <div className="skill-chips">
                  {allSkills.map((s) => (
                    <span key={s} className="skill-chip">{s.toLowerCase()}</span>
                  ))}
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* ═══════════════ EXPERIENCE & EDUCATION (Balanced Equal-Height 2-Column) ═══════════════ */}
        <section className="page-section page-section-last" id="experience">
          <div className="container">
            <h2 className="section-h2" data-reveal-card>experience</h2>
            <div className="exp-grid">
              <div className="exp-col">
                {resumeData.experience.map((exp) => (
                  <article key={exp.role + exp.company} className="card-frame info-card exp-card-balanced fun-card-sheen" data-reveal-card>
                    <div className="proj-meta-row" style={{ marginTop: 0 }}>
                      <span className="tag-chip tag-orange">{exp.duration}</span>
                      <span className="tag-chip">{exp.location}</span>
                    </div>
                    <h3 className="exp-role">{exp.role}</h3>
                    <div className="exp-org">{exp.company}</div>
                    <ul className="clean-list">
                      {exp.highlights.map((h) => (
                        <li key={h.slice(0, 28)}>{h}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>

              <div className="exp-col">
                {edu && (
                  <article className="card-frame info-card exp-card-balanced fun-card-sheen" data-reveal-card>
                    <div className="proj-meta-row" style={{ marginTop: 0 }}>
                      <span className="tag-chip tag-blue">education</span>
                      <span className="tag-chip">{edu.duration}</span>
                    </div>
                    <h3 className="exp-role">{edu.degree}</h3>
                    <div className="exp-org">{edu.institution}</div>
                    <p className="exp-meta">{edu.location}</p>
                    {edu.details && (
                      <div className="skill-chips" style={{ marginTop: 12 }}>
                        {resumeData.coursework.map((cw) => (
                          <span key={cw} className="skill-chip">{cw.toLowerCase()}</span>
                        ))}
                      </div>
                    )}
                  </article>
                )}

                <article className="card-frame info-card exp-card-balanced fun-card-sheen" data-reveal-card>
                  <div className="proj-meta-row" style={{ marginTop: 0 }}>
                    <span className="tag-chip tag-blue">certifications &amp; wins</span>
                  </div>
                  <div className="skill-chips" style={{ marginTop: 12 }}>
                    {resumeData.certificates.map((c) => (
                      <span key={c.title} className="skill-chip">
                        {c.title} · {c.issuer}
                      </span>
                    ))}
                  </div>
                  <ul className="clean-list" style={{ marginTop: 14 }}>
                    <li>{resumeData.extracurricular[0]?.description}</li>
                    <li>{resumeData.extracurricular[1]?.description}</li>
                  </ul>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════ SUNSET / AURORA FINALE ═══════════════ */}
        <section className="sunset-stage" id="contact">
          <div className="sunset-top-fade" aria-hidden="true" />
          <div className="sunset-valley-bg" aria-hidden="true" />

          <div className="sunset-content" data-reveal-card>
            <h2 className="sunset-title">building something?</h2>
            <div className="sunset-pill-title say-hi-wobble">say hi.</div>

            <div className="card-frame contact-card">
              <p className="contact-desc">
                Email is the fastest way to reach me. Happy to talk about AI,
                local-first tooling, Linux ricing, and gaming.
              </p>

              <div className="contact-btns">
                <a href={`mailto:${resumeData.socials.email}`} className="btn-ui btn-orange">
                  email me <ArrowRight size={14} />
                </a>
                <button type="button" onClick={handleCopyEmail} className="btn-ui btn-navy">
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  {copied ? 'copied!' : 'copy email'}
                </button>
              </div>

              <a href={`mailto:${resumeData.socials.email}`} className="contact-email">
                {resumeData.socials.email}
              </a>

              <hr className="soft-rule" />

              <div className="contact-links">
                <a href={resumeData.socials.github} target="_blank" rel="noreferrer noopener">
                  <Github size={14} /> github
                </a>
                <a href={resumeData.socials.linkedin} target="_blank" rel="noreferrer noopener">
                  <Linkedin size={14} /> linkedin
                </a>
              </div>
            </div>
          </div>

          <footer className="footer-outer">
            <div className="card-frame footer-bar">
              <span>2027 · rajeev bharadwaj</span>
              <a href="#top" className="back-top-link">
                back to top <ArrowUp size={13} />
              </a>
            </div>
          </footer>
        </section>
      </main>

      <CommandPalette
        open={cmdkOpen}
        onClose={() => setCmdkOpen(false)}
        onSelectProject={setSelectedProject}
        onCopyEmail={handleCopyEmail}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onNavigate={navigateProject}
      />

      {toast && (
        <div className="toast-ui card-frame" role="status" aria-live="polite">
          <span className="status-dot" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

export default App;
