import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ImageLightbox from "@/components/ImageLightbox";
import ArchitectureExplorer from "@/components/ArchitectureExplorer";
import ReportPreview from "@/components/ReportPreview";
import { PROJECT_ARCHITECTURES } from "@/data/projectExperiences";
import { PROJECT_DETAILS, getProjectDetail } from "@/data/projectDetails";
import { getSiteUrl } from "@/lib/site-url";

export function generateStaticParams() {
  return PROJECT_DETAILS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectDetail(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: `${project.title} | Kong's Portfolio`,
    description: project.summary,
    alternates: { canonical: new URL(`/projects/${project.slug}`, getSiteUrl()).href },
    openGraph: {
      title: project.title,
      description: project.summary,
      type: "article",
      url: new URL(`/projects/${project.slug}`, getSiteUrl()).href,
    },
  };
}

const hasContent = (text?: string) => Boolean(text && !text.startsWith("พื้นที่สำหรับ"));

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectDetail(slug);
  if (!project) notFound();

  return (
    <main className="project-detail-page">
      <header className="project-detail-nav">
        <Link href="/#projects" className="detail-back">← CH.02 / PROJECTS</Link>
        <span>KONG // PROJECT LOG</span>
      </header>

      <section className="project-detail-hero">
        <div className="detail-breadcrumb">PROJECTS / {project.index} / {project.title}</div>
        <div className="detail-kicker">{project.index} · {project.status}</div>
        <div className="detail-title-row">
          <div>
            <p className="detail-category">{project.category}</p>
            <h1>{project.title}</h1>
            <p className="detail-summary">{project.summary}</p>
          </div>
          <div className="detail-meta-panel">
            <span>YEAR</span><strong>{project.year}</strong>
            <span>TYPE</span><strong>{project.category}</strong>
            {project.team && <><span>TEAM</span><strong>{project.team}</strong></>}
            <span>MY ROLE</span><strong>{project.role}</strong>
          </div>
        </div>
      </section>

      {project.images && (
        <section id="project-preview" className="project-media-section" aria-label={`${project.title} image gallery`}>
          <div className="media-heading">
            <div className="section-kicker">PROJECT PREVIEW</div>
            <h2>ภาพจากโครงการ</h2>
          </div>
          <div className="project-gallery project-gallery-real">
          {project.images.map((image, index) => (
            <figure className={index === 0 ? "gallery-image gallery-image-main" : "gallery-image"} key={image.src}>
              <ImageLightbox src={image.src} alt={image.caption ?? `${project.title} image ${index + 1}`} label={image.label} />
              <figcaption><span>{image.label}</span>{image.caption && <small>{image.caption}</small>}</figcaption>
            </figure>
          ))}
          </div>
        </section>
      )}

      {project.slug === "ai-security-agent" && <ReportPreview />}

      {hasContent(project.motivation) && (
        <section className="project-context">
          <div className="section-kicker">PROJECT CONTEXT</div>
          <div className="context-grid">
            <article><span>01 / MOTIVATION</span><p>{project.motivation}</p></article>
            {project.event && <article><span>02 / AWARD CONTEXT</span><p>{project.event}</p></article>}
          </div>
        </section>
      )}

      <section className="project-story">
        {hasContent(project.problem) && <StoryBlock number="01" title="PROBLEM" text={project.problem} />}
        {hasContent(project.solution) && <StoryBlock number="02" title="WHAT I BUILT" text={project.solution} />}
        {hasContent(project.role) && <StoryBlock number="03" title="MY ROLE" text={project.role} />}
        {hasContent(project.result) && <StoryBlock number="04" title="RESULT" text={project.result} />}
      </section>

      {PROJECT_ARCHITECTURES[project.slug] && (
        <ArchitectureExplorer steps={PROJECT_ARCHITECTURES[project.slug]} />
      )}

      {hasContent(project.howItWorks) && (
        <section className="project-how-it-works">
          <div className="section-kicker">SYSTEM FLOW</div>
          <h2>How it works</h2>
          <p>{project.howItWorks}</p>
        </section>
      )}

      <section className="project-tech">
        <div className="section-kicker">TECHNICAL PROFILE</div>
        <h2>Built with</h2>
        <div className="tech-list">
          {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
        </div>
      </section>

      {project.achievement && (
        <section className="project-achievement">
          <div className="section-kicker">ACHIEVEMENT</div>
          <div className="achievement-panel">
            <span>AWARD / {project.year}</span>
            <strong>{project.achievement}</strong>
            {project.team && <small>{project.team}</small>}
          </div>
        </section>
      )}

      {project.members && (
        <section className="project-credits">
          <div className="section-kicker">TEAM / CREDITS</div>
          <div className="credits-panel">
            <div><span>INSTITUTION</span><strong>{project.institution}</strong></div>
            <div><span>TEAM</span><strong>{project.team}</strong></div>
            <div><span>STUDENT MEMBERS</span><ul>{project.members.map((member) => <li key={member}>{member}</li>)}</ul></div>
            {project.advisor && <div><span>ADVISOR</span><strong>{project.advisor}</strong></div>}
            {project.eventDate && <div><span>DATE</span><strong>{project.eventDate}</strong></div>}
            {project.location && <div><span>LOCATION</span><strong>{project.location}</strong></div>}
          </div>
        </section>
      )}

      <footer className="project-detail-footer">
        <Link href="/#projects" className="detail-back">← BACK TO PROJECTS</Link>
        {project.repositoryUrl && <a href={project.repositoryUrl} className="detail-contact" target="_blank" rel="noopener noreferrer">VIEW REPOSITORY ↗</a>}
        <Link href="/#contact" className="detail-contact">ESTABLISH CONNECTION →</Link>
      </footer>
    </main>
  );
}

function StoryBlock({ number, title, text }: { number: string; title: string; text: string }) {
  return (
    <article className="story-block">
      <span>{number} / {title}</span>
      <div><h2>{title}</h2><p>{text}</p></div>
    </article>
  );
}
