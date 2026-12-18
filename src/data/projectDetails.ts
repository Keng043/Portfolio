export interface ProjectImage {
  src: string;
  label: string;
  caption?: string;
}

export interface ProjectDetail {
  slug: string;
  title: string;
  index: string;
  category: string;
  year: string;
  status: string;
  summary: string;
  problem: string;
  solution: string;
  role: string;
  technologies: string[];
  result: string;
  achievement?: string;
  team?: string;
  institution?: string;
  members?: string[];
  advisor?: string;
  event?: string;
  eventDate?: string;
  location?: string;
  motivation?: string;
  howItWorks?: string;
  images?: ProjectImage[];
  repositoryUrl?: string;
}

export const PROJECT_DETAILS: ProjectDetail[] = [
  {
    slug: "phantom-trace",
    title: "PHANTOM-TRACE",
    index: "SEC 01",
    category: "CYBERSECURITY · RESEARCH PLATFORM",
    year: "2026",
    status: "LOCAL PROTOTYPE",
    summary: "แพลตฟอร์มทดลองด้านความปลอดภัยของอุปกรณ์ที่ให้ผู้เข้าร่วมเลือกและถอนความยินยอมได้ พร้อมแดชบอร์ดสรุปข้อมูลการทดลอง",
    problem: "การศึกษาพฤติกรรมการอนุญาตใช้อุปกรณ์ต้องมีขอบเขตการเก็บข้อมูลและวิธีให้ผู้เข้าร่วมควบคุมความยินยอมอย่างชัดเจน",
    solution: "พัฒนาเว็บด้วย Next.js และ PostgreSQL แยกสิทธิ์ Admin และ Researcher บันทึกความยินยอมรายความสามารถ และแสดงสถิติรวมผ่านแดชบอร์ด",
    role: "System design / Full-stack development",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "WebRTC"],
    result: "ได้ต้นแบบที่ทำงานในเครื่องพร้อมระบบสิทธิ์และการวิเคราะห์ข้อมูล ส่วนการตรวจ Redis และ TURN ภายนอกยังอยู่ระหว่างเตรียมเผยแพร่",
    repositoryUrl: "https://github.com/Keng043/PHANTOM-TRACE",
  },
  {
    slug: "ai-security-agent",
    title: "AI Security Agent",
    index: "SEC 02",
    category: "AI · SECURITY ASSESSMENT",
    year: "2026",
    status: "BUILD LOG",
    summary: "เครื่องมือ Python สำหรับตรวจข้อมูลความปลอดภัยของเว็บในแล็บที่ได้รับอนุญาต สรุปหลักฐานและสร้างรายงานพร้อมแนวทางแก้ไข",
    problem: "ผลตรวจเว็บเบื้องต้นควรมีหลักฐานที่ตรวจย้อนกลับได้ และควรแยกการตัดสินใจออกจากคำอธิบายของโมเดล",
    solution: "แยกส่วนตรวจ HTTP ส่วนตัดสินใจตามกฎ และส่วนอธิบายด้วยโมเดลที่เปิดใช้ได้ตามต้องการ พร้อมรายงาน JSON และ HTML",
    role: "Python / Security assessment design",
    technologies: ["Python", "HTTP", "LLM", "Security Reporting"],
    result: "ได้ CLI และแดชบอร์ดประวัติรายงานในเครื่อง รองรับการตรวจแบบไม่ทำลายระบบในขอบเขตที่ได้รับอนุญาต",
    repositoryUrl: "https://github.com/Keng043/ai-security-agent",
  },
  {
    slug: "rolesense-ai",
    title: "RoleSense AI",
    index: "WEB 01",
    category: "FULL-STACK · TEAM ASSESSMENT",
    year: "2026",
    status: "PROTOTYPE",
    summary: "ต้นแบบเว็บประเมินทักษะและจับคู่บทบาทในทีม มีโครงสร้างข้อมูลสมาชิก บทบาท การสัมภาษณ์ และความยินยอม",
    problem: "การจัดบทบาทในทีมต้องพิจารณาทักษะและข้อกำหนดของแต่ละบทบาทอย่างเป็นระบบ",
    solution: "ออกแบบข้อมูลด้วย Prisma และ PostgreSQL พร้อมระบบเข้าสู่ระบบ การจัดการทีม และ API สำหรับบทบาทและความยินยอม",
    role: "Full-stack / Data modeling",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Auth.js"],
    result: "ได้ต้นแบบส่วนติดต่อและโครงสร้าง API ระยะแรก การจับคู่ในหน้าตัวอย่างยังใช้ข้อมูลจำลองและยังไม่เชื่อม LLM",
    repositoryUrl: "https://github.com/Keng043/RoleSense-AI",
  },
  {
    slug: "ghostwriter",
    title: "Ghostwriter",
    index: "AI 01",
    category: "AI AGENT · WRITING TOOLS",
    year: "2026",
    status: "BUILD LOG",
    summary: "ชุดคำสั่งสำหรับ AI Agent และเครื่องมือ Python เพื่อจัดการโปรไฟล์สไตล์การเขียน ตรวจข้อมูล และเตรียมคำสั่งร่างข้อความ",
    problem: "การใช้ AI ช่วยเขียนต้องรักษาสไตล์ของผู้ใช้และจัดการตัวอย่างงานเขียนส่วนตัวอย่างระมัดระวัง",
    solution: "สร้าง Skill สำหรับวิเคราะห์สไตล์และร่างข้อความ พร้อม CLI จัดเก็บ ตรวจสอบ และนำเข้าออกโปรไฟล์ในเครื่อง",
    role: "Python / Agent workflow development",
    technologies: ["Python", "AI Agent", "JSON", "Skills"],
    result: "ได้เครื่องมือจัดการโปรไฟล์และ Skill ที่ใช้กับผู้ให้บริการโมเดลต่าง ๆ ได้ โดยค่าเริ่มต้นไม่เก็บตัวอย่างงานเขียนดิบ",
    repositoryUrl: "https://github.com/Keng043/Ghostwriter",
  },
  {
    slug: "orgspace",
    title: "OrgSpace",
    index: "LOG 01",
    category: "WEB APPLICATION",
    year: "2026",
    status: "BUILD LOG",
    summary:
      "เว็บแอปพลิเคชันสำหรับบริหารจัดการทรัพยากรบุคคลภายในองค์กร",
    problem: "ข้อมูลและงานด้านบุคลากรมีหลายส่วน การจัดหน้าจอให้ค้นหาและเข้าถึงฟังก์ชันได้ง่ายจึงเป็นโจทย์สำคัญของส่วนหน้า",
    solution: "พัฒนาหน้าบ้านของ OrgSpace โดยจัดโครงสร้างหน้าจอและองค์ประกอบ UI ให้ผู้ใช้เข้าถึงข้อมูลและฟังก์ชันที่เกี่ยวข้องได้เป็นระบบ",
    role: "Frontend / UI development",
    technologies: ["Frontend", "Web App"],
    result: "ได้ส่วนหน้าของเว็บแอปสำหรับงานบริหารบุคลากร พร้อมโครงสร้างหน้าจอที่ใช้ต่อกับส่วนระบบอื่นได้",
    repositoryUrl: "https://github.com/Keng043/orgspace-frontend",
  },
  {
    slug: "sos",
    title: "Smart SOS Hub",
    index: "LOG 02",
    category: "EMERGENCY · AI",
    year: "2026",
    status: "BUILD LOG",
    summary:
      "เว็บแอปพลิเคชันช่วยเหลือฉุกเฉินสำหรับเชียงใหม่ รวมเบอร์ฉุกเฉิน บันทึกข้อมูลสุขภาพ และ AI Chatbot สำหรับให้ข้อมูลเบื้องต้นแก่ผู้ใช้งาน",
    problem: "เมื่อเกิดเหตุฉุกเฉิน ผู้ใช้ต้องเข้าถึงเบอร์ช่วยเหลือและข้อมูลเบื้องต้นได้รวดเร็ว โครงการจึงมุ่งรวมข้อมูลที่จำเป็นไว้ในจุดเดียว",
    solution: "พัฒนาเว็บแอปสำหรับเชียงใหม่ที่รวมเบอร์ฉุกเฉิน การบันทึกข้อมูลสุขภาพ และช่องทางถามข้อมูลเบื้องต้นผ่าน AI Chatbot",
    role: "Development / System integration",
    technologies: ["Web App", "AI", "Emergency System"],
    result: "ได้เว็บแอปต้นแบบที่รวมช่องทางช่วยเหลือและข้อมูลเบื้องต้นไว้ในระบบเดียว",
    images: [
      { src: "/projects/smart-sos-hub/home-preview.png", label: "FRONTEND / HOME", caption: "ภาพหน้าหลัก Smart SOS Hub ส่วนเบอร์ฉุกเฉิน จากการรันเว็บในเครื่อง" },
    ],
  },
  {
    slug: "attendance",
    title: "Smart Attendance",
    index: "LOG 03",
    category: "COMPUTER VISION",
    year: "2026",
    status: "BUILD LOG",
    summary:
      "ระบบเช็กชื่อและติดตามการเข้าเรียนด้วย Face Recognition และ OpenCV พร้อม State Machine สำหรับติดตามสถานะการเข้าเรียนของนักศึกษา",
    problem: "การติดตามการเข้าเรียนต้องแยกสถานะของนักศึกษาในแต่ละช่วงเวลาให้ชัดเจน จึงเกิดแนวคิดใช้ภาพช่วยประกอบการเช็กชื่อ",
    solution: "ใช้ OpenCV และการจดจำใบหน้าร่วมกับ State Machine เพื่อจัดการสถานะการเข้าเรียนของนักศึกษา",
    role: "Computer Vision / Software development",
    technologies: ["Python", "OpenCV", "Face Recognition"],
    result: "ได้ต้นแบบระบบเช็กชื่อที่เชื่อมการประมวลผลภาพเข้ากับการติดตามสถานะการเข้าเรียน",
    repositoryUrl: "https://github.com/Keng043/smart_attendance",
  },
  {
    slug: "docker-dashboard",
    title: "PROJECT GHOST",
    index: "LOG 04",
    category: "COMPUTER VISION · HAND GESTURE",
    year: "2026",
    status: "BUILD LOG",
    summary:
      "ตัวเรียกใช้งานลอยเหนือฝ่ามือที่ตรวจจับท่ามือจากกล้องเว็บแคม รองรับการเลือกและยืนยันด้วยท่าทาง",
    problem: "ทดลองออกแบบวิธีเลือกคำสั่งบนหน้าจอด้วยท่ามือ โดยต้องลดการเลือกผิดจากการขยับมือและภาพที่ไม่นิ่ง",
    solution: "ใช้จุดสำคัญของมือคำนวณตำแหน่งตัวเรียกใช้งาน ทำให้ตำแหน่งนิ่งขึ้น และยืนยันการเลือกด้วยท่ากำมือ รองรับการฝึกท่ามือเพิ่มเติมในเครื่อง",
    role: "Computer Vision / Gesture interface development",
    technologies: ["Python", "Computer Vision", "Hand Gesture"],
    result: "ได้ต้นแบบตัวเรียกใช้งานที่เล่นเสียงจากไฟล์ในเครื่องได้ ส่วนระบบที่สองยังเป็นช่องสำหรับพัฒนาต่อ",
    repositoryUrl: "https://github.com/Keng043/touchless-docker-dashboard",
  }, {
    slug: "security-command-center",
    title: "Smart Security Command Center",
    index: "LOG 05",
    category: "SECURITY · COMPUTER VISION",
    year: "2026",
    status: "BUILD LOG",
    summary:
      "ระบบจดจำใบหน้าและบันทึกการเข้า–ออกห้องของนักศึกษา เพื่อช่วยติดตามการใช้งานห้องและจัดเก็บข้อมูลการเข้าออกอย่างเป็นระบบ",
    problem: "การติดตามการใช้งานห้องเรียนต้องมีบันทึกการเข้าและออกที่ตรวจดูย้อนหลังได้",
    solution: "ออกแบบระบบจดจำใบหน้าเพื่อบันทึกการเข้าและออกห้องของนักศึกษา พร้อมส่วนแสดงข้อมูลสำหรับติดตามการใช้งานห้อง",
    role: "Computer Vision / Security system development",
    technologies: ["Face Recognition", "Security", "Computer Vision"],
    result: "ได้แนวทางระบบบันทึกการเข้าออกห้องด้วย Computer Vision สำหรับติดตามข้อมูลอย่างเป็นระบบ",
  },
  {
    slug: "csmju2030",
    title: "CSMJU2030",
    index: "LEAD 01",
    category: "MIS · PROJECT LEAD",
    year: "2026",
    status: "IN PROGRESS",
    summary:
      "โครงการพัฒนาระบบสารสนเทศขนาดใหญ่สำหรับสาขาวิทยาการคอมพิวเตอร์ มหาวิทยาลัยแม่โจ้ โดยผมได้รับเลือกเป็น Project Lead (PL) และดูแลลูกทีม 4 คน",
    problem:
      "โครงการมีขนาดใหญ่และต้องทำงานร่วมกันหลายส่วน จึงต้องมีการวางแผนและประสานงานให้ทีมพัฒนาระบบไปในทิศทางเดียวกัน",
    solution:
      "วางแนวทางการทำงานของทีม แบ่งงานและติดตามความคืบหน้า ประสานงานกับส่วนที่เกี่ยวข้อง และช่วยกำหนดแนวทางการพัฒนาระบบให้ทีมทำงานต่อได้อย่างเป็นระบบ",
    role: "Project Lead (PL) / Planning / Team Coordination / System Direction",
    technologies: ["AI-Assisted Development", "MIS", "System Planning", "Team Coordination"],
    result:
      "เริ่มวางโครงสร้างการทำงานและแนวทางพัฒนาระบบ พร้อมประสานทีมให้สามารถเดินหน้าพัฒนาแต่ละส่วนได้อย่างต่อเนื่อง",
    team: "4 team members",
    institution: "Maejo University · Computer Science",
  },
  {
    slug: "wireless-helmet-signal-light",
    title: "Wireless Helmet Signal Light",
    index: "AWARD 01",
    category: "IOT · SAFETY INNOVATION",
    year: "2022",
    status: "AWARDED",
    summary:
      "อุปกรณ์เสริมหมวกกันน็อคนิรภัยอัจฉริยะที่รับสัญญาณไฟเลี้ยวและไฟเบรกจากรถจักรยานยนต์ผ่าน Wi-Fi แล้วแสดงผลด้วยไฟ LED บนหมวก เพื่อเพิ่มการมองเห็นและลดความเสี่ยงในการเกิดอุบัติเหตุบนท้องถนน",
    problem:
      "คณะผู้จัดทำเล็งเห็นปัญหาอุบัติเหตุบนท้องถนน และพบว่าสัญญาณไฟเลี้ยวหรือไฟเบรกของรถจักรยานยนต์บางรุ่นอาจมองเห็นได้ไม่ชัด โดยเฉพาะเมื่ออยู่ในระยะประชิดหรือมุมที่มองเห็นสัญญาณจากตัวรถได้ยาก จึงเกิดแนวคิดในการย้ายสัญญาณสำคัญมาแสดงบนหมวกกันน็อกให้เห็นได้ชัดขึ้น",
    solution:
      "พัฒนาระบบ Wireless Helmet Signal Light โดยมีตัวส่งสัญญาณติดตั้งอยู่บนรถจักรยานยนต์ และตัวรับสัญญาณเป็นชุดไฟ LED ที่ติดตั้งบริเวณหมวกกันน็อก ทั้งสองส่วนเชื่อมต่อกันด้วย Wi-Fi เพื่อส่งข้อมูลสถานะไฟเลี้ยวและไฟเบรกแบบไร้สาย",
    role: "สมาชิกทีม FtwoK / IoT and prototype development",
    technologies: ["IoT", "Wi-Fi", "LED", "Wireless Signal", "Embedded System", "Safety Innovation"],
    result:
      "พัฒนาต้นแบบที่สามารถแสดงสัญญาณไฟเลี้ยวซ้ายและขวาด้วยไฟสีเหลืองแบบกระพริบ และแสดงสัญญาณไฟเบรกด้วยไฟสีแดงบนหมวก เพื่อช่วยให้ผู้ใช้ถนนด้านหลังสังเกตสัญญาณได้ง่ายขึ้น",
    achievement: "🏆 1ST PRIZE · Prime Minister’s Award for Health Promotion Innovation 2022 · ประเภทอาชีวศึกษา",
    team: "Team FtwoK",
    institution: "วิทยาลัยเทคโนโลยีพาณิชยการลานนา เชียงใหม่",
    members: [
      "น.ส.ชสนันท์ เปรมประไพพร",
      "นายก้องเกียรติ จิรวัฒนคุณากร",
      "นางสาวนินาริต้า นิเจ",
    ],
    advisor: "อาจารย์สุรชัย เจริญศรี · ครูที่ปรึกษา",
    event: "โครงการประกวดนวัตกรรมสร้างเสริมสุขภาพ Prime Minister’s Award for Health Promotion Innovation 2022 · จัดโดยสำนักงานกองทุนสนับสนุนการสร้างเสริมสุขภาพ (สสส.)",
    eventDate: "10 พฤศจิกายน 2565",
    location: "สามย่านมิตรทาวน์ฮอลล์ สามย่านมิตรทาวน์ กรุงเทพมหานคร",
    motivation:
      "จากการตระหนักถึงปัญหาอุบัติเหตุบนท้องถนน คณะผู้จัดทำจึงเลือกหัวข้อ “ลดอุบัติเหตุทางถนน” และมองหาวิธีทำให้สัญญาณการเลี้ยวและการเบรกของรถจักรยานยนต์สื่อสารกับผู้ใช้รถใช้ถนนด้านหลังได้ชัดเจนขึ้น โดยเฉพาะในกรณีที่ไฟสัญญาณบนตัวรถอยู่ในตำแหน่งที่มองเห็นได้ยาก",
    howItWorks:
      "ตัวส่งสัญญาณติดตั้งอยู่ที่รถจักรยานยนต์ ทำหน้าที่ตรวจจับสถานะไฟเลี้ยวและไฟเบรก แล้วส่งข้อมูลผ่าน Wi-Fi ไปยังตัวรับสัญญาณที่ติดตั้งร่วมกับไฟ LED บนหมวกกันน็อก เมื่อเปิดไฟเลี้ยวซ้ายหรือขวา ไฟสีเหลืองจะกระพริบเพื่อแสดงทิศทาง ส่วนเมื่อเบรก ไฟสีแดงจะทำงาน และเมื่อปล่อยเบรก สัญญาณไฟเบรกจะดับลง",
    images: [
      { src: "/projects/wireless-helmet/award-stage.jpg", label: "IMAGE 01", caption: "รับรางวัลชนะเลิศ Prime Minister’s Award for Health Promotion Innovation 2022" },
      { src: "/projects/wireless-helmet/helmet-prototype.jpg", label: "IMAGE 02", caption: "ต้นแบบ Wireless Helmet Signal Light และชุดไฟ LED บนหมวกกันน็อก" },
      { src: "/projects/wireless-helmet/award-group.jpg", label: "IMAGE 03", caption: "ภาพรวมผู้เข้าร่วมและทีมที่ได้รับรางวัลในงาน PM Award 2022" },
    ],
  },  {
    slug: "helmet-safe-your-life",
    title: "Helmet Safe Your Life",
    index: "AWARD 02",
    category: "IOT · SAFETY SYSTEM",
    year: "2023",
    status: "AWARDED",
    summary:
      "ระบบความปลอดภัยสำหรับรถจักรที่ตรวจสอบการสวมหมวกกันน็อกก่อนอนุญาตให้สตาร์ทรถ โดยใช้เซนเซอร์ภายในหมวก",
    problem:
      "การไม่สวมหมวกกันน็อกเพิ่มความเสี่ยงต่อการบาดเจ็บจากอุบัติเหตุ จึงต้องการสร้างระบบที่ช่วยบังคับใช้พฤติกรรมความปลอดภัยตั้งแต่ก่อนเริ่มขับขี่",
    solution:
      "ติดตั้งเซนเซอร์ในหมวกกันน็อกและเชื่อมต่อกับระบบควบคุมรถ เพื่อให้สามารถตรวจสอบสถานะการสวมหมวกก่อนเริ่มใช้งาน",
    role: "IoT / Prototype development",
    technologies: ["IoT", "Sensor", "Embedded System", "Safety Innovation"],
    result: "พัฒนาเป็นต้นแบบและนำเสนอในเวทีการแข่งขันนวัตกรรมด้านการสร้างเสริมสุขภาพ",
    achievement: "🏆 HONORABLE MENTION · Prime Minister’s Award for Health Promotion Innovation 2023",
    team: "Team Good 4 You · วิทยาลัยเทคโนโลยีพาณิชยการลานนา เชียงใหม่",
  },
];

export function getProjectDetail(slug: string) {
  return PROJECT_DETAILS.find((project) => project.slug === slug);
}
