import { useEffect, useMemo, useRef, useState } from 'react';
import { resumeData, type Project } from '../../data/resumeData';

interface Props {
  open: boolean;
  onClose: () => void;
  onSelectProject?: (proj: Project) => void;
  onCopyEmail?: () => void;
}

const SECTIONS = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export function CommandPalette({ open, onClose, onSelectProject, onCopyEmail }: Props) {
  const [q, setQ] = useState('');
  const [idx, setIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo(() => {
    const s = resumeData.socials;
    const base = [
      ...resumeData.projects.map((proj) => ({
        label: `Inspect: ${proj.name}`,
        hint: proj.category,
        action: () => {
          document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          onSelectProject?.(proj);
        },
      })),
      ...SECTIONS.map((sec) => ({
        label: `Go to ${sec.label}`,
        hint: 'section',
        action: () => {
          document.querySelector(`#${sec.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        },
      })),
      {
        label: 'Copy email address',
        hint: 'action',
        action: () => {
          navigator.clipboard?.writeText(s.email).catch(() => {});
          onCopyEmail?.();
        },
      },
      { label: 'Open GitHub', hint: 'link', action: () => { window.open(s.github, '_blank', 'noopener'); } },
      { label: 'Open LinkedIn', hint: 'link', action: () => { window.open(s.linkedin, '_blank', 'noopener'); } },
    ];
    if (!q.trim()) return base;
    const norm = (v: string) => v.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const needle = norm(q);
    return base.filter((i) => norm(i.label).includes(needle) || norm(i.hint).includes(needle));
  }, [q, onSelectProject, onCopyEmail]);

  useEffect(() => {
    if (!open) return;
    setQ('');
    setIdx(0);
    const timer = window.setTimeout(() => inputRef.current?.focus(), 30);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowDown') { e.preventDefault(); setIdx((i) => Math.min(i + 1, items.length - 1)); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); setIdx((i) => Math.max(i - 1, 0)); }
      else if (e.key === 'Enter') {
        e.preventDefault();
        items[idx]?.action();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, items, idx, onClose]);

  if (!open) return null;
  return (
    <div className="cmdk-backdrop" onClick={onClose}>
      <div className="cmdk" onClick={(e) => e.stopPropagation()}>
        <input
          ref={inputRef}
          className="cmdk-input"
          placeholder="Search projects, sections, or actions…  (↑↓ ↵ esc)"
          value={q}
          onChange={(e) => { setQ(e.target.value); setIdx(0); }}
        />
        <div className="cmdk-list">
          {items.length === 0 && <div className="cmdk-item" style={{ opacity: 0.5 }}>No matches</div>}
          {items.map((it, i) => (
            <div
              key={it.label}
              className={`cmdk-item${i === idx ? ' is-active' : ''}`}
              onMouseEnter={() => setIdx(i)}
              onClick={() => { it.action(); onClose(); }}
            >
              <span>{it.label}</span>
              <kbd>{it.hint}</kbd>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CommandPalette;
