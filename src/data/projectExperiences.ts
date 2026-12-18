export type ArchitectureStep = { title: string; description: string };

export const PROJECT_ARCHITECTURES: Record<string, ArchitectureStep[]> = {
  "phantom-trace": [
    { title: "Participant", description: "ผู้เข้าร่วมอ่านวัตถุประสงค์และเลือกเข้าร่วมการทดลองผ่านหน้าเว็บ" },
    { title: "Consent", description: "ระบบบันทึกความยินยอมรายความสามารถ ผู้เข้าร่วมถอนความยินยอมได้" },
    { title: "Event API", description: "API ตรวจสิทธิ์และรับเฉพาะเหตุการณ์ที่อยู่ในรายการอนุญาต" },
    { title: "PostgreSQL", description: "จัดเก็บข้อมูลเซสชัน เหตุการณ์ และบันทึกความยินยอมแบบใช้นามแฝง" },
    { title: "Analytics", description: "แดชบอร์ดอ่านข้อมูลสรุปตามสิทธิ์ Admin หรือ Researcher" },
  ],
  "ai-security-agent": [
    { title: "HTTP Scanner", description: "ตรวจข้อมูลตอบกลับ HTTP ของระบบที่ได้รับอนุญาตและรวบรวมหลักฐาน" },
    { title: "Findings", description: "จัดรูปแบบข้อค้นพบ ระดับความสำคัญ และหลักฐานให้ตรวจสอบได้" },
    { title: "Decision Layer", description: "กฎหรือผู้ให้บริการที่เลือกช่วยตัดสินใจระหว่างรายงานและตรวจสอบเพิ่มเติม" },
    { title: "Analysis", description: "สร้างคำอธิบายและแนวทางแก้ไข โดยเลือกใช้โมเดลได้ตามการตั้งค่า" },
    { title: "Report", description: "ส่งออกรายงาน JSON และ HTML พร้อมประวัติการตรวจในเครื่อง" },
  ],
  attendance: [
    { title: "Camera", description: "รับภาพจากกล้องหน้าห้องเรียนเพื่อส่งต่อให้ส่วนประมวลผลภาพ" },
    { title: "Recognition", description: "ประมวลผลภาพและระบุนักศึกษาที่ระบบรู้จัก" },
    { title: "State Logic", description: "ใช้สถานะเดิมและตารางเรียนประกอบการบันทึกเข้า ออก หรือกลับเข้าห้อง" },
    { title: "Attendance Log", description: "บันทึกสถานะและประวัติการเข้าเรียนเพื่อใช้ติดตามผล" },
  ],
  "rolesense-ai": [
    { title: "Sign in", description: "Auth.js จัดการการเข้าสู่ระบบและเซสชันของผู้ใช้" },
    { title: "Team API", description: "ตรวจสมาชิกและสิทธิ์ก่อนเข้าถึงข้อมูลทีมและบทบาท" },
    { title: "Prisma", description: "จัดการข้อมูลทีม บทบาท และความยินยอมผ่านแบบจำลองข้อมูล" },
    { title: "PostgreSQL", description: "ฐานข้อมูลสำหรับโครงสร้างระบบ ต้องตั้งค่าก่อนใช้งานจริง" },
  ],
  ghostwriter: [
    { title: "Writing brief", description: "ผู้ใช้ส่งโจทย์และตัวอย่างที่ยินยอมให้ใช้วิเคราะห์สไตล์" },
    { title: "Agent / Skill", description: "โมเดลใช้แนวทางใน Skill เพื่อวิเคราะห์สไตล์และร่างข้อความ" },
    { title: "Profile CLI", description: "เครื่องมือ Python ตรวจสอบและจัดเก็บโปรไฟล์สไตล์ในเครื่อง" },
    { title: "Local JSON", description: "โปรไฟล์ส่งออกหรือนำเข้าได้ โดยค่าเริ่มต้นไม่เก็บตัวอย่างงานเขียนดิบ" },
  ],
};

// Selected fields from the repository's checked-in demo-report.json.
export const AI_SECURITY_DEMO = {
  source: "https://github.com/Keng043/ai-security-agent/blob/main/demo-report.json",
  target: "http://127.0.0.1:8000",
  findings: [
    { title: "Missing Content-Security-Policy", severity: "medium", remediation: "Add a restrictive Content-Security-Policy." },
    { title: "Missing X-Content-Type-Options", severity: "low", remediation: "Set X-Content-Type-Options: nosniff." },
    { title: "Missing X-Frame-Options", severity: "low", remediation: "Set X-Frame-Options or use frame-ancestors in CSP." },
  ],
};
