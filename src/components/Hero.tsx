import NeuralNetwork from "@/components/NeuralNetwork";
import type { SkillNode } from "@/data/nodes";

export default function Hero({ nodes }: { nodes: SkillNode[] }) {
  return (
    <section id="home" className="scene">
      <div className="space-grid" aria-hidden="true" />
      <div className="hero-copy">
        <div className="hero-meta">
          <span className="status">STATUS: ONLINE</span>
        </div>
        <p className="eyebrow">COMPUTER SCIENCE · COMPUTER VISION</p>
        <h1>
          A collection of
          <br />
          <em>work &amp; ideas.</em>
        </h1>
        <p className="hero-lede">
          I&apos;m a Computer Science student at Maejo University who enjoys turning ideas into things that actually work.
          My interests span Computer Vision, OpenCV, Cybersecurity, and IoT innovation. I like exploring how software
          interacts with the real world — from understanding visual information to building systems that are practical,
          secure, and useful. This portfolio is a record of that journey — the projects I build, the problems I encounter,
          and the things I learn along the way.
        </p>
        <div className="hero-actions">
          <a className="hero-button primary" href="#about">
            EXPLORE PROFILE <span>↓</span>
          </a>
          <a className="hero-button" href="#projects">
            VIEW WORK <span>→</span>
          </a>
        </div>
      </div>

      <NeuralNetwork nodes={nodes} />

      <div className="scroll-cue" aria-hidden="true">
        <div className="line" />
        <span>SCROLL TO EXPLORE</span>
      </div>
    </section>
  );
}
