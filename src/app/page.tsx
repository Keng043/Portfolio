import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import ProjectsPreview from "@/components/ProjectsPreview";
import RecognitionCarousel from "@/components/RecognitionCarousel";
import { SHOWCASE_PROJECT_IDS, NODE_POSITIONS, type Project, type SkillNode } from "@/data/nodes";
import { getProjectDetail } from "@/data/projectDetails";
import { PROJECT_ARCHITECTURES } from "@/data/projectExperiences";
import type { Metadata } from "next";
import { getSiteUrl } from "@/lib/site-url";

export const metadata: Metadata = {
  alternates: { canonical: new URL("/", getSiteUrl()).href },
};

const projects: Project[] = SHOWCASE_PROJECT_IDS.flatMap((id) => {
  const detail = getProjectDetail(id);
  return detail ? [{
    id, index: detail.index, title: detail.title, description: detail.summary,
    href: `/projects/${id}`, tags: detail.technologies.join(" · "), role: detail.role,
    hasArchitecture: Boolean(PROJECT_ARCHITECTURES[id]),
    previewLabel: id === "ai-security-agent" ? "SAMPLE REPORT" : detail.images?.length ? "VIEW IMAGES" : undefined,
  }] : [];
});

const nodes: SkillNode[] = NODE_POSITIONS.flatMap((position) => {
  const project = projects.find((item) => item.id === position.id);
  return project ? [{
    ...position, label: project.title.toUpperCase(), desc: project.description,
    tags: project.tags, href: project.href,
  }] : [];
});
function About() {
  return (
    <section id="about" className="about-section">
      <div className="section-kicker">CH.01 — ABOUT / SYSTEM PROFILE</div>
      <div className="about-grid">
        <div>
          <h2>I build practical systems across vision, software, and security.</h2>
          <p className="about-copy">
            I&apos;m a Computer Science student at Maejo University interested in
            Computer Vision, OpenCV, Cybersecurity, and IoT. I like taking an
            idea from a real problem to a working system — then testing what
            actually works and improving it from there.
          </p>
        </div>
        <div className="profile-panel">
          <div className="panel-top"><span>SYSTEM PROFILE</span><span>01 / 04</span></div>
          <div className="profile-row"><span>FOCUS</span><strong>VISION · SECURITY</strong></div>
          <div className="profile-row"><span>CORE TOOL</span><strong>OPENCV</strong></div>
          <div className="profile-row"><span>BUILD WITH</span><strong>PYTHON · WEB · IOT</strong></div>
          <div className="profile-row"><span>APPROACH</span><strong>BUILD · TEST · ITERATE</strong></div>
          <div className="profile-status"><i /> CURRENTLY LEARNING &amp; BUILDING</div>
        </div>
      </div>
    </section>
  );
}

function Achievements() {
  return (
    <section id="achievements" className="achievements-section">
      <div className="section-kicker">NATIONAL RECOGNITION</div>
      <div className="achievements-head">
        <div>
          <h2>RECOGNITION<br />BEYOND THE PROJECTS.</h2>
          <p>นอกจากโปรเจกต์ซอฟต์แวร์ ผมเคยพัฒนานวัตกรรม IoT และได้รับรางวัลจากเวทีระดับประเทศ</p>
        </div>
        <span className="achievements-readout">2 AWARDS / 2022–2023</span>
      </div>
      <RecognitionCarousel />
    </section>
  );
}

function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="contact-header">
        <span className="section-kicker">CH.04 — CONTACT / ESTABLISH CONNECTION</span>
        <h2>LET&apos;S ESTABLISH A CONNECTION.</h2>
        <p>Computer Science Student · Maejo University</p>
      </div>
      <div className="contact-grid">
        <div className="contact-block">
          <span>EMAIL</span>
          <a href="mailto:kengkiat4331@gmail.com">kengkiat4331@gmail.com</a>
          <a href="mailto:mju6704101306@mju.ac.th">mju6704101306@mju.ac.th</a>
        </div>
        <div className="contact-block">
          <span>SOCIAL</span>
          <a href="https://github.com/Keng043" target="_blank" rel="noopener noreferrer">GitHub <b>→</b></a>
          <a href="https://www.facebook.com/kong.kiat.32913/" target="_blank" rel="noopener noreferrer">Facebook <b>→</b></a>
        </div>
      </div>
      <a className="hero-button primary" href="mailto:kengkiat4331@gmail.com">SEND EMAIL →</a>
    </footer>
  );
}

export default function Home() {
  return <><a className="skip-link" href="#main-content">Skip to content</a><Nav /><main id="main-content"><Hero nodes={nodes} /><About /><ProjectsPreview projects={projects} /><Achievements /><section id="timeline" className="focus-section">
        <div className="section-kicker">CH.03 — CURRENT DIRECTION</div>
        <div className="focus-head">
          <div>
            <h2>WHAT I&apos;M EXPLORING</h2>
            <p>ตอนนี้ผมกำลังทดลองหลายด้านของ Computer Science เพื่อค้นหาสิ่งที่ตัวเองอยากไปต่อจริง ๆ โดยเน้นการเรียนรู้ผ่านการสร้างและทดลองกับระบบจริง</p>
          </div>
          <span className="focus-readout">STATUS / EXPLORING</span>
        </div>
        <div className="focus-grid">
          <article className="focus-card">
            <span>01 / SECURITY</span>
            <h3>Cybersecurity</h3>
            <p>กำลังเรียนรู้พื้นฐานด้าน Network Security และ System Security รวมถึงแนวคิดการมองระบบจากทั้งมุมของการป้องกันและการโจมตี</p>
            <small>STATUS: LEARNING</small>
          </article>
          <article className="focus-card">
            <span>02 / VISION</span>
            <h3>Computer Vision · OpenCV</h3>
            <p>พัฒนาความเข้าใจด้าน Computer Vision ผ่าน Face Recognition, Hand Gesture และการนำข้อมูลจากภาพไปเชื่อมกับซอฟต์แวร์ที่ใช้งานได้จริง</p>
            <small>STATUS: BUILDING</small>
          </article>
          <article className="focus-card">
            <span>03 / SYSTEMS</span>
            <h3>IoT &amp; Innovation</h3>
            <p>สนใจการเชื่อมต่อ Software, Hardware และข้อมูลเข้าด้วยกัน เพื่อสร้างระบบที่แก้ปัญหาในโลกจริงได้</p>
            <small>STATUS: EXPLORING</small>
          </article>
        </div>
        <div className="roadmap" aria-label="Learning roadmap">
          <div className="roadmap-head"><span>ROADMAP</span><span>PATH / IN PROGRESS</span></div>
          <div className="roadmap-track">
            <article className="roadmap-step"><span>01 / FOUNDATION</span><strong>Business Computer</strong><small>จุดเริ่มต้นด้านคอมพิวเตอร์</small></article>
            <div className="roadmap-line" aria-hidden="true" />
            <article className="roadmap-step"><span>02 / INNOVATION</span><strong>IoT Competitions</strong><small>เริ่มสร้างระบบจากปัญหาจริง</small></article>
            <div className="roadmap-line" aria-hidden="true" />
            <article className="roadmap-step active"><span>03 / CURRENT</span><strong>Computer Science</strong><small>พัฒนาพื้นฐานและสร้างโปรเจกต์</small></article>
            <div className="roadmap-line" aria-hidden="true" />
            <article className="roadmap-step next"><span>04 / NEXT</span><strong>Cybersecurity</strong><small>ทิศทางที่กำลังสำรวจต่อ</small></article>
          </div>
        </div>
      </section></main><Footer /></>;
}
