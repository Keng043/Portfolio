"use client";

import { useEffect, useRef, useState } from "react";
import { isVisitorId, parseVisitorStats, type VisitorStats } from "@/lib/visitor-data";

const VISITOR_SESSION_KEY = "portfolio_visitor_session";
const CHANNELS = [
  { id: "about", label: "ABOUT", chapter: "CH.01" },
  { id: "projects", label: "PROJECTS", chapter: "CH.02" },
  { id: "achievements", label: "RECOGNITION", chapter: "" },
  { id: "timeline", label: "FOCUS", chapter: "CH.03" },
  { id: "contact", label: "CONTACT", chapter: "CH.04" },
] as const;
type Channel = typeof CHANNELS[number]["id"];

function getVisitorId(): string | null {
  try {
    const stored = sessionStorage.getItem(VISITOR_SESSION_KEY);
    if (isVisitorId(stored)) return stored;
  } catch {}
  if (!globalThis.crypto?.randomUUID) return null;
  const id = crypto.randomUUID();
  try { sessionStorage.setItem(VISITOR_SESSION_KEY, id); } catch {}
  return id;
}

export default function Nav() {
  const [active, setActive] = useState<Channel | null>(null);
  const [stats, setStats] = useState<VisitorStats | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const visitorId = useRef<string | null>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const controller = new AbortController();
    visitorId.current ??= getVisitorId();
    let refreshing = false;
    const refresh = async () => {
      if (refreshing || document.visibilityState === "hidden") return;
      refreshing = true;
      try {
        if (visitorId.current) {
          const registration = await fetch("/api/visitor", {
            method: "POST", headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ sessionId: visitorId.current }), signal: controller.signal,
          });
          if (!registration.ok) {
            if (!controller.signal.aborted) setStats(null);
            return;
          }
        }
        const response = await fetch("/api/visitor", { cache: "no-store", signal: controller.signal });
        const data = response.ok ? parseVisitorStats(await response.json()) : null;
        if (!controller.signal.aborted) setStats(data);
      } catch {
        if (!controller.signal.aborted) setStats(null);
      } finally {
        refreshing = false;
      }
    };
    void refresh();
    const timer = window.setInterval(() => void refresh(), 30000);
    const onVisibility = () => { if (document.visibilityState === "visible") void refresh(); };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      controller.abort();
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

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
      <div className="visitor-status" aria-label={stats ? `${stats.online} visitors online, ${stats.visits} visits` : "Visitor statistics unavailable"}>
        {stats ? <><span className="visitor-live">● {stats.online} ONLINE</span><span className="visitor-divider">·</span><span>{stats.visits} VISITS</span></> : <span>STATS OFFLINE</span>}
      </div>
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
