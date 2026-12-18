"use client";

import { useRef, useState } from "react";
import Link from "next/link";

const AWARDS = [
  {
    id: "wireless",
    number: "01",
    year: "2022",
    place: "1ST PLACE · VOCATIONAL EDUCATION",
    title: "Wireless Helmet Signal Light",
    description: "อุปกรณ์เสริมหมวกกันน็อคที่รับสัญญาณไฟเลี้ยวและไฟเบรกจากรถจักรยานยนต์ผ่าน Wi-Fi แล้วแสดงผลด้วย LED บนหมวก เพื่อเพิ่มการมองเห็นและช่วยลดความเสี่ยงบนท้องถนน",
    team: "FTWOK",
    meta: "สสส. · PRIME MINISTER'S AWARD",
    href: "/projects/wireless-helmet-signal-light",
  },
  {
    id: "helmet-safe",
    number: "02",
    year: "2023",
    place: "HONORABLE MENTION",
    title: "Helmet Safe Your Life",
    description: "ระบบความปลอดภัยสำหรับรถจักรที่ตรวจสอบการสวมหมวกกันน็อคก่อนอนุญาตให้สตาร์ทรถ โดยใช้เซนเซอร์ภายในหมวก",
    team: "GOOD 4 YOU",
    meta: "SAFETY · IOT",
    href: "/projects/helmet-safe-your-life",
  },
] as const;

export default function RecognitionCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const selectAward = (index: number) => {
    setActive(index);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    trackRef.current?.children[index]?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "nearest", inline: "center" });
  };

  return (
    <div className="recognition-carousel">
      <div className="recognition-track" ref={trackRef}>
        {AWARDS.map((award, index) => (
          <article
            key={award.id}
            className={`achievement-card recognition-card ${active === index ? "is-active" : ""}`}
            onClick={() => selectAward(index)}
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.target !== event.currentTarget) return;
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                selectAward(index);
              }
            }}
            aria-current={active === index ? "true" : undefined}
          >
            <div className="achievement-top"><span>{award.number} / PRIME MINISTER&apos;S AWARD</span><span>{award.year}</span></div>
            <div className="recognition-context">NATIONAL LEVEL · HEALTH PROMOTION INNOVATION</div>
            <div className="recognition-card-body">
              <p className="achievement-place">{award.place}</p>
              <h3>{award.title}</h3>
              <p>{award.description}</p>
            </div>
            <div className="achievement-meta">
              <span>TEAM / {award.team}</span>
              <span>{award.meta}</span>
            </div>
            <Link className="recognition-case-link" href={award.href} onClick={(event) => event.stopPropagation()}>
              VIEW CASE STUDY <b>→</b>
            </Link>
          </article>
        ))}
      </div>
      <div className="recognition-controls" aria-label="Recognition selection">
        <div className="recognition-dots">
          {AWARDS.map((award, index) => (
            <button
              key={award.id}
              className={active === index ? "active" : ""}
              onClick={() => selectAward(index)}
              aria-label={`Select ${award.title}`}
              aria-pressed={active === index}
            />
          ))}
        </div>
        <span>{String(active + 1).padStart(2, "0")} / {String(AWARDS.length).padStart(2, "0")}</span>
        <span className="recognition-hint">CLICK CARD TO FOCUS · DRAG TO EXPLORE</span>
      </div>
    </div>
  );
}
