"use client";

import { useState } from "react";
import type { ArchitectureStep } from "@/data/projectExperiences";

export default function ArchitectureExplorer({ steps }: { steps: ArchitectureStep[] }) {
  const [selected, setSelected] = useState(0);
  const current = steps[selected];
  if (!current) return null;

  return (
    <section id="architecture" className="architecture-section" aria-label="Project architecture">
      <div className="section-kicker">SYSTEM ARCHITECTURE</div>
      <h2>Explore the flow</h2>
      <p className="architecture-intro">เลือกแต่ละส่วนเพื่อดูหน้าที่ในระบบ</p>
      <ol className="architecture-flow">
        {steps.map((step, index) => (
          <li key={step.title}>
            <button
              type="button"
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{step.title}</strong>
            </button>
            {index < steps.length - 1 && <span className="flow-arrow" aria-hidden="true">→</span>}
          </li>
        ))}
      </ol>
      <div className="architecture-description" aria-live="polite">
        <span>COMPONENT / {String(selected + 1).padStart(2, "0")}</span>
        <strong>{current.title}</strong>
        <p>{current.description}</p>
      </div>
    </section>
  );
}
