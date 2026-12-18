"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { FEATURED_PROJECT_IDS, type Project } from "@/data/nodes";

export default function ProjectsPreview({ projects }: { projects: Project[] }) {
  const featured = FEATURED_PROJECT_IDS.flatMap((id) => {
    const project = projects.find((item) => item.id === id);
    return project ? [project] : [];
  });
  const archive = projects.filter((project) => !featured.some((item) => item.id === project.id));

  return (
    <section id="projects" className="projects-section projects-selector-section">
      <div className="section-head">CH.02 — PROJECTS</div>
      <div className="project-selector-head">
        <div>
          <h2>FEATURED PROJECTS</h2>
          <p>ผลงานเด่นด้าน Cybersecurity, AI และ Computer Vision</p>
        </div>
        <span className="project-selector-count">{String(featured.length).padStart(2, "0")} FEATURED</span>
      </div>
      <div className="featured-project-grid">
        {featured.map((project, index) => (
          <article
            className={`featured-project-card${index === 0 ? " featured-primary" : ""}`}
            key={project.id}
            onPointerMove={(event) => {
              if (event.pointerType !== "mouse") return;
              const bounds = event.currentTarget.getBoundingClientRect();
              event.currentTarget.style.setProperty("--spot-x", `${event.clientX - bounds.left}px`);
              event.currentTarget.style.setProperty("--spot-y", `${event.clientY - bounds.top}px`);
            }}
            onPointerLeave={(event) => {
              event.currentTarget.style.removeProperty("--spot-x");
              event.currentTarget.style.removeProperty("--spot-y");
            }}
          >
            <div className="featured-card-top">
              <span>FEATURED / {String(index + 1).padStart(2, "0")}</span>
              <span aria-hidden="true">↗</span>
            </div>
            <div className="featured-card-mark" aria-hidden="true">
              <span></span><span></span><span></span>
            </div>
            <h3>{project.title}</h3>
            <div className="featured-card-tags">{project.tags}</div>
            <p>{project.description}</p>
            <div className="featured-card-links">
              <Link className="featured-card-link" href={project.href}>VIEW CASE STUDY <span aria-hidden="true">→</span></Link>
              {project.hasArchitecture && <Link className="featured-card-secondary" href={`${project.href}#architecture`}>ARCHITECTURE ↗</Link>}
              {project.previewLabel && <Link className="featured-card-secondary" href={`${project.href}#project-preview`}>{project.previewLabel} ↗</Link>}
            </div>
          </article>
        ))}
      </div>
      <details className="project-archive">
        <summary>
          <span><strong>PROJECT ARCHIVE</strong><small>เลือกดูผลงานอื่น</small></span>
          <span className="archive-count">{String(archive.length).padStart(2, "0")} PROJECTS <b aria-hidden="true">⌄</b></span>
        </summary>
        <ProjectArchive projects={archive} />
      </details>
    </section>
  );
}

function ProjectArchive({ projects }: { projects: Project[] }) {
  const [selectedId, setSelectedId] = useState(projects[0]?.id ?? "");
  const buttons = useRef(new Map<string, HTMLButtonElement>());
  const selected = projects.find((project) => project.id === selectedId) ?? projects[0];

  const focusProject = (index: number) => {
    const project = projects[index];
    if (!project) return;
    setSelectedId(project.id);
    buttons.current.get(project.id)?.focus();
  };

  const selectRelative = (currentId: string, delta: number) => {
    const index = projects.findIndex((project) => project.id === currentId);
    if (index < 0) return;
    const nextIndex = (index + delta + projects.length) % projects.length;
    focusProject(nextIndex);
  };

  return (
    <div className="archive-selector">
      <div className="archive-mobile-list">
        {projects.map((project) => (
          <Link key={project.id} href={project.href}>
            <span>{project.index}</span><strong>{project.title}</strong><b aria-hidden="true">→</b>
          </Link>
        ))}
      </div>
      <div className="project-selector">
        <div className="project-index-list" role="group" aria-label="Project index">
          {projects.map((project) => {
            const active = project.id === selected?.id;
            return (
              <button
                key={project.id}
                ref={(element) => {
                  if (element) buttons.current.set(project.id, element);
                  else buttons.current.delete(project.id);
                }}
                type="button"
                className={`project-index-item${active ? " active" : ""}`}
                onClick={() => setSelectedId(project.id)}
                onMouseEnter={() => setSelectedId(project.id)}
                onFocus={() => setSelectedId(project.id)}
                aria-pressed={active}
                aria-label={`${project.index}: ${project.title}`}
                onKeyDown={(event) => {
                  if (event.key === "ArrowDown" || event.key === "ArrowRight") {
                    event.preventDefault();
                    selectRelative(project.id, 1);
                  }
                  if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
                    event.preventDefault();
                    selectRelative(project.id, -1);
                  }
                  if (event.key === "Home") {
                    event.preventDefault();
                    focusProject(0);
                  }
                  if (event.key === "End") {
                    event.preventDefault();
                    focusProject(projects.length - 1);
                  }
                }}
              >
                <span className="project-index-number">{project.index}</span>
                <span className="project-index-title">{project.title}</span>
                <span className="project-index-arrow" aria-hidden="true">→</span>
              </button>
            );
          })}
        </div>
        {selected && (
          <article className="project-preview-panel" aria-live="polite">
            <span className="project-preview-kicker">{selected.index} / {selected.id.toUpperCase()}</span>
            <h3>{selected.title}</h3>
            <div className="project-preview-tags">{selected.tags}</div>
            <p>{selected.description}</p>
            <div className="project-preview-role">
              <span>MY ROLE</span>
              <strong>{selected.role}</strong>
            </div>
            <div className="project-preview-footer">
              <span>CASE STUDY / READY</span>
              <Link className="view-link" href={selected.href}>
                OPEN CASE STUDY →
              </Link>
            </div>
          </article>
        )}
      </div>
      <div className="project-archive-note">
        <span>INDEX / WORKS</span>
        <small>Hover, select, or use arrow keys to inspect the work.</small>
      </div>
    </div>
  );
}
