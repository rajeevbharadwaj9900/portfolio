import { useEffect } from 'react';
import { X, ArrowLeft, ArrowRight, Github, ArrowUpRight, Layers } from 'lucide-react';
import type { Project } from '../../data/resumeData';
import { ProjectPreview } from './ProjectPreview';

interface ModalProps {
  project: Project | null;
  onClose: () => void;
  onNavigate: (dir: -1 | 1) => void;
}

export function ProjectModal({ project, onClose, onNavigate }: ModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') onNavigate(-1);
      else if (e.key === 'ArrowRight') onNavigate(1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose, onNavigate]);

  if (!project) return null;

  return (
    <div className="pmodal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label={project.name}>
      <div className="pmodal" onClick={(e) => e.stopPropagation()}>
        <div className="pmodal-head">
          <div className="pmodal-head-meta">
            <span className="badge badge-soft">{project.category.toUpperCase()}</span>
          </div>
          <div className="pmodal-head-actions">
            <button type="button" className="icon-btn icon-btn-sm" onClick={() => onNavigate(-1)} aria-label="Previous project">
              <ArrowLeft size={15} />
            </button>
            <button type="button" className="icon-btn icon-btn-sm" onClick={() => onNavigate(1)} aria-label="Next project">
              <ArrowRight size={15} />
            </button>
            <button type="button" className="icon-btn icon-btn-sm" onClick={onClose} aria-label="Close modal">
              <X size={16} />
            </button>
          </div>
        </div>

        <div className="pmodal-preview">
          <ProjectPreview projectId={project.id} />
        </div>

        <div className="pmodal-body">
          <div className="pmodal-title-row">
            <div>
              <h3 className="pmodal-title">{project.name}</h3>
              {project.subtitle && <p className="pmodal-sub">{project.subtitle}</p>}
            </div>
            {project.metric && (
              <div className="pmodal-metric">
                <span className="project-metric">{project.metric.value}</span>
                <span className="project-metric-label">{project.metric.label}</span>
              </div>
            )}
          </div>

          <p className="pmodal-desc">{project.description}</p>

          {project.highlights && project.highlights.length > 0 && (
            <div className="pmodal-highlights">
              <div className="kicker" style={{ marginBottom: 12 }}>
                <Layers size={13} /> Engineering highlights
              </div>
              <ul className="tl-list">
                {project.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="pmodal-details">
            <div className="kicker" style={{ marginBottom: 10 }}>Architecture &amp; Scope</div>
            <p>{project.details}</p>
          </div>

          <div className="pills" style={{ marginTop: 20 }}>
            {project.tech.map((t) => (
              <span className="pill" key={t}>{t}</span>
            ))}
          </div>

          {(project.github || project.link) && (
            <div className="project-foot" style={{ marginTop: 26 }}>
              {project.github && (
                <a className="btn btn-ghost btn-sm" href={project.github} target="_blank" rel="noreferrer noopener">
                  <Github size={15} /> View source
                </a>
              )}
              {project.link && (
                <a className="btn btn-primary btn-sm" href={project.link} target="_blank" rel="noreferrer noopener">
                  Open live <ArrowUpRight size={15} />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
