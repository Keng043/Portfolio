"use client";

import { useEffect, useRef, useState } from "react";

const CHANNELS = [
  { id: "about", label: "ABOUT", chapter: "CH.01" },
  { id: "projects", label: "PROJECTS", chapter: "CH.02" },
  { id: "achievements", label: "RECOGNITION", chapter: "" },
  { id: "timeline", label: "FOCUS", chapter: "CH.03" },
  { id: "contact", label: "CONTACT", chapter: "CH.04" },
] as const;
type Channel = typeof CHANNELS[number]["id"];

export default function Nav() {
  const [active, setActive] = useState<Channel | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting);
      if (visible[0]) setActive(visible[0].target.id as Channel);
    }, { rootMargin: "-25% 0px -55% 0px", threshold: 0 });
    CHANNELS.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <nav className="topnav" aria-label="Main navigation">
      <a className="brand" href="#home" aria-label="Kong home" onClick={() => setMenuOpen(false)}>
        KONG<span>{" // CS STUDENT"}</span>
      </a>
      <button ref={menuButton} type="button" className="menu-toggle" aria-expanded={menuOpen}
        aria-controls="site-navigation" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? "CLOSE" : "MENU"}
      </button>
      <div id="site-navigation" className={`links${menuOpen ? " is-open" : ""}`}>
        {CHANNELS.map(({ id, label, chapter }) => (
          <a key={id} className={active === id ? "active" : ""} href={`#${id}`}
            aria-current={active === id ? "location" : undefined} onClick={() => setMenuOpen(false)}>
            {chapter && <span>{chapter}</span>} {label}
          </a>
        ))}
      </div>
    </nav>
  );
}
