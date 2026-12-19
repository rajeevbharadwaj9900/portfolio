import { useState, useEffect, useRef } from 'react';
import { Menu, X, Command, Download } from 'lucide-react';
import { resumeData } from '../../data/resumeData';

const LINKS = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const [hovered, setHovered] = useState<number | null>(null);
  const [pill, setPill] = useState({ left: 0, width: 0, visible: false });
  const linkRefs = useRef<Array<HTMLAnchorElement | null>>([]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (window.scrollY < 200) setActive('');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const sections = LINKS.map((l) => document.querySelector(l.href)).filter(Boolean) as Element[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive('#' + e.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const place = () => {
      const index = hovered !== null ? hovered : LINKS.findIndex((l) => l.href === active);
      const el = linkRefs.current[index];
      if (!el || !el.parentElement) {
        setPill((p) => ({ ...p, visible: false }));
        return;
      }
      const rect = el.getBoundingClientRect();
      const parent = el.parentElement.getBoundingClientRect();
      setPill({ left: rect.left - parent.left, width: rect.width, visible: true });
    };
    place();
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [active, hovered]);

  return (
    <header className={`site-nav${scrolled ? ' is-scrolled' : ''}`}>
      <div className="shell nav-inner">
        <a className="brand" href="#top" onClick={() => setOpen(false)}>
          <span className="brand-mark brand-mark-space">RB</span>
          <span>
            <span className="brand-name">Rajeev Bharadwaj</span>
            <span className="brand-sub">data engineering · systems · ml</span>
          </span>
        </a>

        <nav
          className={`nav-links${open ? ' is-open' : ''}`}
          aria-label="Primary"
          onMouseLeave={() => setHovered(null)}
        >
          <span
            className="nav-indicator"
            aria-hidden="true"
            style={{
              left: pill.left,
              width: pill.width,
              opacity: pill.visible ? 1 : 0,
            }}
          />
          {LINKS.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              ref={(el) => { linkRefs.current[i] = el; }}
              onClick={() => setOpen(false)}
              onMouseEnter={() => setHovered(i)}
              className={active === l.href ? 'is-active' : ''}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            className="btn btn-ghost btn-sm nav-cmdk"
            onClick={() => window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, bubbles: true }))}
            aria-label="Open command palette"
            style={{ gap: 6 }}
          >
            <Command size={14} /> <span style={{ fontSize: 11, opacity: 0.7 }}>⌘K</span>
          </button>
          <a className="btn btn-primary btn-sm" href={resumeData.resumeFile} download onClick={() => setOpen(false)}>
            <Download size={15} /> Résumé
          </a>
          <button
            className="nav-burger"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Nav;
