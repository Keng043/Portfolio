"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import type { Project } from "@/data/nodes";

export default function ProjectsPreview({ projects }: { projects: Project[] }) {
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
    <section id="projects" className="projects-section projects-selector-section">
      <div className="section-head">CH.02 — PROJECTS</div>
      <div className="project-selector-head">
        <div>
          <h2>PROJECT INDEX</h2>
          <p>เลือกงานที่ต้องการดูรายละเอียด</p>
        </div>
        <span className="project-selector-count">{projects.length.toString().padStart(2, "0")} ENTRIES</span>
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
    </section>
  );
}
