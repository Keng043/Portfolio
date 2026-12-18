import { AI_SECURITY_DEMO } from "@/data/projectExperiences";

export default function ReportPreview() {
  return (
    <section id="project-preview" className="report-preview" aria-label="Sample security report">
      <div className="section-kicker">PROJECT PREVIEW</div>
      <h2>Sample report</h2>
      <p>ตัวอย่างผลตรวจจากรายงานที่เก็บไว้ในโครงการ</p>
      <details>
        <summary>ดูข้อค้นพบ {AI_SECURITY_DEMO.findings.length} รายการ</summary>
        <div className="report-target">TARGET / {AI_SECURITY_DEMO.target}</div>
        <ul>
          {AI_SECURITY_DEMO.findings.map((finding) => (
            <li key={finding.title}>
              <span className={`report-severity severity-${finding.severity}`}>{finding.severity}</span>
              <div><strong>{finding.title}</strong><p>{finding.remediation}</p></div>
            </li>
          ))}
        </ul>
        <a href={AI_SECURITY_DEMO.source} target="_blank" rel="noopener noreferrer">ดูรายงานต้นฉบับ ↗</a>
      </details>
    </section>
  );
}
